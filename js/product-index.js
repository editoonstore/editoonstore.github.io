var productIndexScript = document.currentScript;
window.EDITOON_SITE_ROOT = productIndexScript
  ? new URL("../", productIndexScript.src).href
  : new URL(".", window.location.href).href;

window.EDITOON_PRODUCTS = [
  {
    slug: "pulsera-de-cuentas-con-cruz",
    productId: "0001",
    name: "Pulsera de cuentas con cruz",
    cardName: "Pulsera con cruz",
    variantQuery: "color",
    variantLabel: "color",
    actionName: "pulsera",
    image: "assets/2026/11/0001-1.webp",
    stock: null,
    category: "religious",
    isNew: true,
    variants: [
      {
        id: "1",
        name: "Natural jaspeada",
        price: 2.99,
        image: "assets/2026/11/0001-1.webp",
        stock: 5,
        background: "#f2d5b3",
        cloud: "#faecda",
        accent: "#d7a773"
      },
      {
        id: "2",
        name: "Negra mate",
        price: 2.99,
        image: "assets/2026/11/0001-2.webp",
        stock: 5,
        background: "#d8d6e5",
        cloud: "#efedf5",
        accent: "#aaa6c1"
      },
      {
        id: "3",
        name: "Ojo de tigre",
        price: 3.5,
        image: "assets/2026/11/0001-3.webp",
        stock: 5,
        background: "#c5d1e6",
        cloud: "#e9eff8",
        accent: "#9dadcc"
      },
      {
        id: "4",
        name: "Piedra volcánica",
        price: 3.2,
        image: "assets/2026/11/0001-4.webp",
        stock: 5,
        background: "#ecc8bd",
        cloud: "#f8e9e3",
        accent: "#d99f91"
      },
      {
        id: "5",
        name: "Azul",
        price: 3.2,
        image: "assets/2026/11/0001-5.webp",
        stock: 5,
        background: "#a9e3ed",
        cloud: "#ddf5f8",
        accent: "#62c7d7"
      },
      {
        id: "6",
        name: "Verde turquesa",
        price: 3.2,
        image: "assets/2026/11/0001-6.webp",
        stock: 5,
        background: "#ace5d7",
        cloud: "#dcf4eb",
        accent: "#62c9ae"
      },
      {
        id: "7",
        name: "Celeste",
        price: 2.99,
        image: "assets/2026/11/0001-7.webp",
        stock: 5,
        background: "#8dd9ef",
        cloud: "#e0f6fb",
        accent: "#54bfd9"
      }
    ]
  },
  {
    slug: "anillo-del-padre-nuestro",
    productId: "0002",
    name: "Anillo del padre nuestro",
    cardName: "Anillo del padre nuestro",
    variantQuery: "variant",
    variantLabel: "acabado",
    actionName: "anillo",
    sizes: ["6", "7", "8", "9", "10"],
    image: "assets/2026/11/0002-1.webp",
    stock: null,
    category: "religious",
    isNew: true,
    variants: [
      {
        id: "1",
        name: "Plateado",
        price: 4.99,
        image: "assets/2026/11/0002-1.webp",
        stock: 4,
        stockBySize: { "6": 0, "7": 1, "8": 1, "9": 1, "10": 1 },
        background: "#cfd2da",
        cloud: "#eceef2",
        accent: "#aeb3c0"
      },
      {
        id: "2",
        name: "Dorado",
        price: 4.99,
        image: "assets/2026/11/0002-2.webp",
        stock: 4,
        stockBySize: { "6": 0, "7": 1, "8": 1, "9": 1, "10": 1 },
        background: "#e5c777",
        cloud: "#f7edd1",
        accent: "#c39a3c"
      }
    ]
  }
];

function normalizeProductText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function findProductBySlug(slug) {
  return window.EDITOON_PRODUCTS.find(function (product) {
    return product.slug === slug;
  }) || null;
}

function findProductById(id) {
  return window.EDITOON_PRODUCTS.find(function (product) {
    return product.productId === String(id || "");
  }) || null;
}

function variantForProduct(product, variantName) {
  if (!product || !Array.isArray(product.variants) || !variantName) {
    return null;
  }
  var normalizedName = normalizeProductText(variantName);
  return product.variants.find(function (item) {
    return normalizedName.indexOf(normalizeProductText(item.name)) !== -1;
  }) || null;
}

function stockForProduct(product, variantName) {
  var variant = variantForProduct(product, variantName);
  if (variant && variant.stockBySize) {
    var sizeMatch = String(variantName || "").match(/(?:^|;)\s*Talla:\s*([0-9]+)(?:\s*(?:;|$))/i);
    if (sizeMatch) {
      var sizeStock = variant.stockBySize[sizeMatch[1]];
      return typeof sizeStock === "number" ? sizeStock : 0;
    }
  }
  return variant ? variant.stock : (product ? product.stock : null);
}

function hasRequiredProductOptions(product, details) {
  if (!product || !Array.isArray(product.sizes) || !product.sizes.length) {
    return true;
  }
  var match = String(details || "").match(/(?:^|;)\s*Talla:\s*([0-9]+)(?:\s*(?:;|$))/i);
  return Boolean(match && product.sizes.some(function (size) {
    return String(size) === match[1];
  }));
}

function formatUsdPrice(price) {
  return "USD $" + price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function currentProductSlug() {
  var fileName = window.location.pathname.split("/").pop() || "";
  return fileName.replace(/\.html?$/i, "");
}

function stockLabel(stock) {
  if (stock === null || typeof stock !== "number") {
    return "Disponibilidad por confirmar";
  }
  if (stock <= 0) return "Agotado";
  if (stock === 1) return "Última unidad";
  return "Disponibles: " + stock;
}

function updateInventoryElement(element, stock) {
  element.textContent = stockLabel(stock);
  element.classList.toggle("is-out-of-stock", typeof stock === "number" && stock <= 0);
  element.classList.toggle("is-stock-unconfirmed", stock === null);
}

function updateBraceletCardStock() {
  document.querySelectorAll(".pn-bracelet-card-toggle").forEach(function (button) {
    var product = findProductById(button.getAttribute("data-pid"));
    if (!product) {
      button.disabled = true;
      button.setAttribute("aria-disabled", "true");
      return;
    }
    var card = button.closest(".productBox");
    var variant = variantForProduct(product, button.getAttribute("data-customdata"));
    var stock = variant ? variant.stock : product.stock;
    if (card && variant) {
      if (typeof variant.price !== "number" || !Number.isFinite(variant.price)) {
        console.error("La variante " + variant.name + " no tiene un precio válido.");
      } else {
        card.setAttribute("data-price", variant.price.toFixed(2));
        var priceLabel = card.querySelector(".priceActProducts");
        if (priceLabel) {
          priceLabel.textContent = formatUsdPrice(variant.price);
        }
      }
    }
    var cardContent = card && card.querySelector(".catHomeCardsBgCont");
    if (cardContent) {
      var badge = cardContent.querySelector(".pn-inventory-badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "pn-inventory-badge";
        badge.setAttribute("aria-live", "polite");
        cardContent.appendChild(badge);
      }
      updateInventoryElement(badge, stock);
    }
    button.disabled = stock === null || typeof stock !== "number" || stock <= 0;
    button.setAttribute("aria-disabled", button.disabled ? "true" : "false");
  });
}

function updateCurrentProductStock(variantName) {
  var product = findProductBySlug(currentProductSlug());
  if (product) {
    var selectedVariant = variantName;
    var variantName = document.getElementById("pn-product-variant-name") ||
      document.getElementById("pn-bracelet-color-name");
    if (!selectedVariant && variantName) {
      selectedVariant = variantName.textContent;
    }
    var stock = stockForProduct(product, selectedVariant);
    var status = document.querySelector(".pn-product-stock-status");
    var buttons = Array.prototype.filter.call(
      document.querySelectorAll("#siteMain [data-pid], .pbfp-addToCart[data-pid]"),
      function (button) {
        return button.getAttribute("data-pid") === product.productId;
      }
    );
    var cart = window.editoonWhatsAppCart;
    var remaining = cart && typeof cart.getRemainingStock === "function"
      ? cart.getRemainingStock(product.productId, selectedVariant)
      : stock;
    if (remaining === null) {
      remaining = stock;
    }
    if (buttons.length) {
      if (!status) {
        status = document.createElement("p");
        status.className = "pn-product-stock-status";
        status.setAttribute("aria-live", "polite");
        buttons[0].parentNode.insertBefore(status, buttons[0]);
      }
      var details = buttons[0].getAttribute("data-customdata");
      if (Array.isArray(product.sizes) && !hasRequiredProductOptions(product, details)) {
        status.textContent = "Elige talla para consultar disponibilidad.";
        status.classList.remove("is-out-of-stock", "is-stock-unconfirmed");
      } else {
        updateInventoryElement(status, stock);
      }
    }
    buttons.forEach(function (button) {
      var requested = parseInt(button.getAttribute("data-qtty") || "1", 10) || 1;
      var quantityLimit = button.getAttribute("data-cart-quantity-mode") === "total"
        ? stock
        : remaining;
      button.disabled = stock === null || typeof stock !== "number" ||
        stock <= 0 || quantityLimit <= 0 || requested > quantityLimit ||
        !hasRequiredProductOptions(product, button.getAttribute("data-customdata"));
      button.setAttribute("aria-disabled", button.disabled ? "true" : "false");
    });
  }
  updateBraceletCardStock();
}

window.EDITOON_INVENTORY = {
  getStock: function (id, details, slug) {
    var product = slug ? findProductBySlug(slug) : findProductById(id);
    if (!product) {
      product = findProductById(id);
    }
    return product ? stockForProduct(product, details) : 0;
  },
  hasValidOptions: function (id, details) {
    return hasRequiredProductOptions(findProductById(id), details);
  },
  getProductStock: function (product) {
    if (product && Array.isArray(product.variants)) {
      var total = 0;
      for (var index = 0; index < product.variants.length; index++) {
        var variantStock = product.variants[index].stock;
        if (typeof variantStock !== "number") return null;
        total += variantStock;
      }
      return total;
    }
    return product ? product.stock : null;
  },
  getCurrentProduct: function () {
    return findProductBySlug(currentProductSlug());
  },
  stockLabel: stockLabel,
  updateCurrentStock: updateCurrentProductStock
};

(function addInventoryStyles() {
  if (document.getElementById("editoon-inventory-styles")) return;
  var style = document.createElement("style");
  style.id = "editoon-inventory-styles";
  style.textContent =
    ".pn-product-stock-status{margin:12px 0;padding:9px 14px;border-radius:20px;background:#fff;color:#21145f;font-size:14px;font-weight:600;width:fit-content}" +
    ".pn-product-stock-status.is-out-of-stock,.pn-inventory-badge.is-out-of-stock{background:#fff0f0;color:#982f3f}" +
    ".pn-product-stock-status.is-stock-unconfirmed,.pn-inventory-badge.is-stock-unconfirmed{background:#f4f0e9;color:#5a5264}" +
    ".pn-inventory-badge{position:absolute;z-index:45;top:12px;right:12px;padding:7px 11px;border-radius:20px;background:#fff;color:#21145f;font-size:11px;font-weight:700;box-shadow:0 3px 12px rgba(33,20,95,.12)}" +
    ".pn-bracelet-card-toggle:disabled,.pn-product-stock-status~button:disabled{opacity:.55;cursor:not-allowed}";
  document.head.appendChild(style);
})();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () {
    updateCurrentProductStock();
  });
} else {
  updateCurrentProductStock();
}
