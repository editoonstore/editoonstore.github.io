from __future__ import annotations

import argparse
import html
import json
import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent
PARTIALS = ROOT / "partials"
HEADER_PARTIAL = PARTIALS / "header.html"
FOOTER_PARTIAL = PARTIALS / "footer.html"
BACKUP_FILE = PARTIALS / "layout_backups.json"
EXCLUDED_DIRS = {
    ".git",
    "__pycache__",
    "partials",
    "wp-admin",
    "wp-content",
    "wp-includes",
}

HEADER_RE = re.compile(
    r"<header\b(?=[^>]*\bid\s*=\s*(['\"])siteHeader\1)[^>]*>.*?</header\s*>",
    re.IGNORECASE | re.DOTALL,
)
FOOTER_RE = re.compile(
    r"<footer\b(?=[^>]*\bid\s*=\s*(['\"])siteFooter\1)[^>]*>.*?</footer\s*>",
    re.IGNORECASE | re.DOTALL,
)
BANNER_RE = re.compile(
    r"<div\b(?=[^>]*\bid\s*=\s*(['\"])franjaWorld\1)[^>]*>"
    r".*?</div\s*>\s*</div\s*>\s*</div\s*>",
    re.IGNORECASE | re.DOTALL,
)
HEADER_BLOCK_RE = re.compile(
    r"<!-- EDITOON_SHARED_HEADER (?P<meta>\{[^\r\n]*\}) -->"
    r"(?P<eol>\r?\n).*?<!-- /EDITOON_SHARED_HEADER -->",
    re.DOTALL,
)
FOOTER_BLOCK_RE = re.compile(
    r"<!-- EDITOON_SHARED_FOOTER -->"
    r"(?P<eol>\r?\n).*?<!-- /EDITOON_SHARED_FOOTER -->",
    re.DOTALL,
)
URL_ATTR_RE = re.compile(
    r"(?P<prefix>\b(?:href|src|action)\s*=\s*)"
    r"(?P<quote>['\"])(?P<url>.*?)(?P=quote)",
    re.IGNORECASE | re.DOTALL,
)
CSS_URL_RE = re.compile(
    r"url\((?P<space>\s*)(?P<quote>['\"]?)(?P<url>[^'\"\)]+)"
    r"(?P=quote)(?P<trailing>\s*)\)",
    re.IGNORECASE,
)


class LayoutError(Exception):
    pass


def read_utf8(path: Path) -> str:
    return path.read_bytes().decode("utf-8")


def write_utf8(path: Path, text: str) -> None:
    path.write_bytes(text.encode("utf-8"))


def relative_page_files() -> list[Path]:
    pages = []
    for path in ROOT.rglob("*.html"):
        relative = path.relative_to(ROOT)
        if any(part.lower() in EXCLUDED_DIRS for part in relative.parts):
            continue
        pages.append(path)
    return sorted(pages)


def rewrite_template_url(url: str) -> str:
    if not url or url.startswith(("#", "{{")):
        return url
    if re.match(r"^(?:[a-z][a-z0-9+.-]*:|//)", url, re.IGNORECASE):
        return url
    if url.startswith("../assets/"):
        return "{{ASSET_PREFIX}}" + url[len("../") :]
    return "{{SITE_PREFIX}}" + url


def make_url_templates(fragment: str) -> str:
    fragment = URL_ATTR_RE.sub(
        lambda match: (
            match.group("prefix")
            + match.group("quote")
            + rewrite_template_url(match.group("url"))
            + match.group("quote")
        ),
        fragment,
    )
    return CSS_URL_RE.sub(
        lambda match: (
            "url("
            + match.group("space")
            + match.group("quote")
            + rewrite_template_url(match.group("url"))
            + match.group("quote")
            + match.group("trailing")
            + ")"
        ),
        fragment,
    )


def replace_attribute(tag: str, attribute: str, value: str) -> str:
    pattern = re.compile(
        rf"(?P<prefix>\b{re.escape(attribute)}\s*=\s*)"
        rf"(?P<quote>['\"])(?P<value>.*?)(?P=quote)",
        re.IGNORECASE | re.DOTALL,
    )
    if not pattern.search(tag):
        raise LayoutError(f"Falta el atributo {attribute} en: {tag[:100]}")
    return pattern.sub(
        lambda match: (
            match.group("prefix")
            + match.group("quote")
            + value
            + match.group("quote")
        ),
        tag,
        count=1,
    )


def create_partials() -> tuple[str, str]:
    home = ROOT / "index.html"
    text = read_utf8(home)
    header_match = HEADER_RE.search(text)
    footer_match = FOOTER_RE.search(text)
    if not header_match or not footer_match:
        raise LayoutError("No se encontró el encabezado o pie en index.html.")

    header = header_match.group(0)
    opening = re.match(r"<header\b[^>]*>", header, re.IGNORECASE)
    if not opening:
        raise LayoutError("No se pudo leer la etiqueta de apertura del encabezado.")
    header_tag = replace_attribute(opening.group(0), "class", "{{HEADER_CLASS}}")
    header = header_tag + header[opening.end() :]

    menu_tag_match = re.search(
        r"<div\b(?=[^>]*\bclass\s*=\s*['\"][^'\"]*\bcontNewMenuPage\b[^'\"]*['\"])[^>]*>",
        header,
        re.IGNORECASE,
    )
    if not menu_tag_match:
        raise LayoutError("No se encontró contNewMenuPage en el encabezado.")
    menu_tag = replace_attribute(
        menu_tag_match.group(0), "style", "{{HEADER_BAR_STYLE}}"
    )
    header = (
        header[: menu_tag_match.start()]
        + menu_tag
        + header[menu_tag_match.end() :]
    )

    footer = footer_match.group(0)
    footer = footer.replace(
        'href="indexdec6.html?rt=m"', 'href="index.html?rt=m"'
    )
    return make_url_templates(header), make_url_templates(footer)


def read_templates(dry_run: bool) -> tuple[str, str, bool]:
    header_exists = HEADER_PARTIAL.exists()
    footer_exists = FOOTER_PARTIAL.exists()
    if header_exists != footer_exists:
        raise LayoutError("Falta header.html o footer.html dentro de partials.")
    if header_exists:
        return read_utf8(HEADER_PARTIAL), read_utf8(FOOTER_PARTIAL), False

    header, footer = create_partials()
    if not dry_run:
        PARTIALS.mkdir(parents=True, exist_ok=True)
        write_utf8(HEADER_PARTIAL, header)
        write_utf8(FOOTER_PARTIAL, footer)
    return header, footer, True


def page_metadata(header: str) -> dict[str, str]:
    opening = re.match(r"<header\b[^>]*>", header, re.IGNORECASE)
    if not opening:
        raise LayoutError("No se pudo leer la etiqueta de apertura del encabezado.")
    class_match = re.search(
        r"\bclass\s*=\s*(['\"])(.*?)\1",
        opening.group(0),
        re.IGNORECASE | re.DOTALL,
    )
    return {"class": class_match.group(2) if class_match else ""}


def render_partial(template: str, page: Path, metadata: dict[str, str]) -> str:
    depth = len(page.relative_to(ROOT).parts) - 1
    site_prefix = "../" * depth
    asset_prefix = site_prefix

    rendered = template.replace("{{SITE_PREFIX}}", site_prefix)
    rendered = rendered.replace("{{ASSET_PREFIX}}", asset_prefix)
    rendered = rendered.replace(
        "{{HEADER_CLASS}}", html.escape(metadata.get("class", ""), quote=True)
    )
    rendered = rendered.replace(
        "{{HEADER_BAR_STYLE}}", "background-color:#FFFFFF"
    )
    if re.search(r"\{\{[A-Z_]+\}\}", rendered):
        raise LayoutError(f"Quedó un marcador sin resolver para {page}.")
    return rendered


def wrap_header(fragment: str, metadata: dict[str, str], eol: str) -> str:
    marker = json.dumps(metadata, ensure_ascii=False, separators=(",", ":"))
    return (
        f"<!-- EDITOON_SHARED_HEADER {marker} -->{eol}"
        f"{fragment}{eol}"
        "<!-- /EDITOON_SHARED_HEADER -->"
    )


def wrap_footer(fragment: str, eol: str) -> str:
    return (
        f"<!-- EDITOON_SHARED_FOOTER -->{eol}"
        f"{fragment}{eol}"
        "<!-- /EDITOON_SHARED_FOOTER -->"
    )


def load_backups() -> dict[str, dict[str, str]]:
    if not BACKUP_FILE.exists():
        return {}
    return json.loads(read_utf8(BACKUP_FILE))


def standalone_banner_match(text: str, header_block: re.Match[str] | None):
    for match in BANNER_RE.finditer(text):
        if header_block and header_block.start() <= match.start() < header_block.end():
            continue
        return match
    return None


def build(dry_run: bool) -> int:
    header_template, footer_template, partials_created = read_templates(dry_run)
    backups = load_backups()
    changes: list[tuple[Path, str]] = []
    skipped = 0
    original_count = 0

    for page in relative_page_files():
        raw = page.read_bytes()
        if (
            b"siteHeader" not in raw
            and b"EDITOON_SHARED_HEADER" not in raw
        ):
            skipped += 1
            continue
        text = raw.decode("utf-8")
        header_block = HEADER_BLOCK_RE.search(text)
        footer_block = FOOTER_BLOCK_RE.search(text)
        banner_match = standalone_banner_match(text, header_block)
        original_header = None
        original_footer = None
        original_banner = banner_match.group(0) if banner_match else None

        if header_block:
            metadata = json.loads(header_block.group("meta"))
            eol = header_block.group("eol")
        else:
            header_match = HEADER_RE.search(text)
            if not header_match:
                skipped += 1
                continue
            original_header = header_match.group(0)
            metadata = page_metadata(original_header)
            eol = "\r\n" if "\r\n" in text else "\n"

        if footer_block:
            pass
        else:
            footer_match = FOOTER_RE.search(text)
            if not footer_match:
                skipped += 1
                continue
            original_footer = footer_match.group(0)

        key = page.relative_to(ROOT).as_posix()
        if key not in backups and original_header is not None and original_footer is not None:
            backups[key] = {
                "header": original_header,
                "footer": original_footer,
            }
        if key in backups and original_banner is not None:
            backups[key].setdefault("banner", original_banner)
        if original_header is not None:
            original_count += 1

        rendered_header = render_partial(header_template, page, metadata)
        rendered_footer = render_partial(footer_template, page, {})

        if banner_match:
            start, end = banner_match.span()
            text = text[:start] + "<!-- EDITOON_SHARED_BANNER -->" + text[end:]

        if header_block:
            text = HEADER_BLOCK_RE.sub(
                lambda _: wrap_header(rendered_header, metadata, eol),
                text,
                count=1,
            )
        else:
            text = HEADER_RE.sub(
                lambda _: wrap_header(rendered_header, metadata, eol),
                text,
                count=1,
            )

        if footer_block:
            text = FOOTER_BLOCK_RE.sub(
                lambda _: wrap_footer(rendered_footer, eol),
                text,
                count=1,
            )
        else:
            text = FOOTER_RE.sub(
                lambda _: wrap_footer(rendered_footer, eol),
                text,
                count=1,
            )

        if text != raw.decode("utf-8"):
            changes.append((page, text))

    if dry_run:
        print(
            f"Vista previa: {len(changes)} páginas se actualizarían; "
            f"{skipped} archivos se omitirían."
        )
        if partials_created:
            print("Las plantillas se crearían a partir de index.html.")
        return 0

    for page, text in changes:
        write_utf8(page, text)
    PARTIALS.mkdir(parents=True, exist_ok=True)
    write_utf8(
        BACKUP_FILE,
        json.dumps(backups, ensure_ascii=False, indent=2) + "\n",
    )
    print(
        f"Listo: {len(changes)} páginas actualizadas "
        f"({original_count} migradas; {skipped} archivos omitidos)."
    )
    print(f"Plantillas: {HEADER_PARTIAL} y {FOOTER_PARTIAL}")
    print(f"Respaldo de los diseños anteriores: {BACKUP_FILE}")
    return 0


def restore() -> int:
    if not BACKUP_FILE.exists():
        raise LayoutError("No hay respaldo para restaurar.")
    backups = load_backups()
    restored = 0
    for page in relative_page_files():
        key = page.relative_to(ROOT).as_posix()
        original = backups.get(key)
        if not original:
            continue
        text = read_utf8(page)
        if not HEADER_BLOCK_RE.search(text) or not FOOTER_BLOCK_RE.search(text):
            continue
        text = HEADER_BLOCK_RE.sub(
            lambda _: original["header"], text, count=1
        )
        text = FOOTER_BLOCK_RE.sub(
            lambda _: original["footer"], text, count=1
        )
        if "<!-- EDITOON_SHARED_BANNER -->" in text:
            text = text.replace(
                "<!-- EDITOON_SHARED_BANNER -->",
                original.get("banner", ""),
                1,
            )
        write_utf8(page, text)
        restored += 1
    print(f"Restaurados los encabezados y pies originales de {restored} páginas.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Sincroniza encabezado y pie compartidos en páginas HTML."
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Muestra cuántas páginas se actualizarían sin modificarlas.",
    )
    parser.add_argument(
        "--restore",
        action="store_true",
        help="Restaura los encabezados y pies guardados antes de la migración.",
    )
    args = parser.parse_args()

    if args.restore and args.dry_run:
        parser.error("--restore y --dry-run no se pueden usar juntos.")
    try:
        return restore() if args.restore else build(args.dry_run)
    except (LayoutError, OSError, UnicodeDecodeError, json.JSONDecodeError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
