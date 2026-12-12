from pathlib import Path
import os
import re
import shutil
import sys
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
ASSET_EXTENSIONS = {
    ".css",
    ".gif",
    ".ico",
    ".jpeg",
    ".jpg",
    ".js",
    ".json",
    ".otf",
    ".png",
    ".svg",
    ".ttf",
    ".webp",
    ".woff",
    ".woff2",
}

QUOTED_RESOURCE = re.compile(r"""(?P<quote>["'])(?P<url>[^"'\s<>]+)(?P=quote)""")
CSS_URL = re.compile(
    r"""url\(\s*(?P<quote>["']?)(?P<url>[^)'"\s]+)(?P=quote)\s*\)""",
    re.IGNORECASE,
)
SRCSET_ATTRIBUTE = re.compile(
    r"""(?P<prefix>\bsrcset\s*=\s*)(?P<quote>["'])(?P<value>[^"']+)(?P=quote)""",
    re.IGNORECASE,
)
HTML_TAG = re.compile(r"<(?:link|meta)\b[^>]*>", re.IGNORECASE)
HTML_URL_ATTRIBUTE = re.compile(
    r"""(?P<prefix>\b(?:href|content)\s*=\s*)(?P<quote>["'])(?P<url>[^"']*)(?P=quote)""",
    re.IGNORECASE,
)


def version_url(url, build_version):
    parts = urlsplit(url)
    if (
        parts.scheme
        or parts.netloc
        or not parts.path
        or parts.path.startswith("/")
        or Path(parts.path).suffix.lower() not in ASSET_EXTENSIONS
    ):
        return url

    query = [
        (key, value)
        for key, value in parse_qsl(parts.query, keep_blank_values=True)
        if key.lower() != "v"
    ]
    query.append(("v", build_version))
    return urlunsplit(
        (parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment)
    )


def add_versions(text, build_version):
    def replace_quoted(match):
        return (
            match.group("quote")
            + version_url(match.group("url"), build_version)
            + match.group("quote")
        )

    def replace_srcset(match):
        value = match.group("value")
        if value.lstrip().lower().startswith("data:"):
            return match.group(0)

        entries = []
        for entry in value.split(","):
            parts = entry.strip().split()
            if parts:
                parts[0] = version_url(parts[0], build_version)
            entries.append(" ".join(parts))

        quote = match.group("quote")
        return match.group("prefix") + quote + ", ".join(entries) + quote

    def replace_css_url(match):
        quote = match.group("quote")
        url = version_url(match.group("url"), build_version)
        return "url(" + quote + url + quote + ")"

    text = SRCSET_ATTRIBUTE.sub(replace_srcset, text)
    text = QUOTED_RESOURCE.sub(replace_quoted, text)
    return CSS_URL.sub(replace_css_url, text)


def ignored_names(directory, names):
    return {
        ".git",
        ".github",
        "__pycache__",
        "dist",
        "layout_backups.json",
        "tools",
    } & set(names)


def site_base_url():
    cname = ROOT / "CNAME"
    if cname.is_file():
        domain = cname.read_text(encoding="utf-8").strip()
        if domain:
            domain = re.sub(r"^https?://", "", domain, flags=re.IGNORECASE)
            return "https://" + domain.rstrip("/")

    repository = os.environ.get("GITHUB_REPOSITORY", "")
    if "/" not in repository:
        return None

    owner, name = repository.split("/", 1)
    if name.lower() == (owner + ".github.io").lower():
        return "https://" + owner + ".github.io"
    return "https://" + owner + ".github.io/" + name


def update_site_metadata(text, page_url):
    def replace_tag(match):
        tag = match.group(0)
        is_canonical = re.search(
            r"""\brel\s*=\s*["']canonical["']""", tag, re.IGNORECASE
        )
        is_open_graph_url = re.search(
            r"""\bproperty\s*=\s*["']og:url["']""", tag, re.IGNORECASE
        )
        if not is_canonical and not is_open_graph_url:
            return tag

        attribute = "href" if is_canonical else "content"
        return HTML_URL_ATTRIBUTE.sub(
            lambda attr: (
                attr.group("prefix")
                + attr.group("quote")
                + page_url
                + attr.group("quote")
            )
            if attr.group("prefix").strip().lower().startswith(attribute)
            else attr.group(0),
            tag,
            count=1,
        )

    return HTML_TAG.sub(replace_tag, text)


def main():
    if len(sys.argv) != 2 or not sys.argv[1].strip():
        raise SystemExit("Usage: python3 tools/build_pages.py <build-version>")

    build_version = sys.argv[1].strip()[:16]
    base_url = site_base_url()
    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(ROOT, DIST, ignore=ignored_names)

    for path in DIST.rglob("*"):
        if path.is_file() and path.suffix.lower() in {".css", ".html", ".js"}:
            text = path.read_text(encoding="utf-8")
            text = add_versions(text, build_version)
            if base_url and path.suffix.lower() == ".html":
                relative_path = path.relative_to(DIST).as_posix()
                page_path = "" if relative_path.lower() == "index.html" else "/" + relative_path
                page_url = base_url.rstrip("/") + page_path + (
                    "/" if not page_path else ""
                )
                text = update_site_metadata(text, page_url)
            path.write_text(text, encoding="utf-8")

    print("Built GitHub Pages site in dist with asset version " + build_version)


if __name__ == "__main__":
    main()
