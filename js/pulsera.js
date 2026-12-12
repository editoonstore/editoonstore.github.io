(function () {
  var page = document.querySelector("#siteMain.pn-bracelet");
  if (!page) {
    return;
  }

  var braceletProduct = Array.isArray(window.EDITOON_PRODUCTS)
    ? window.EDITOON_PRODUCTS.find(function (product) {
      return product && product.slug === "pulsera-de-cuentas-con-cruz";
    })
    : null;

  var variants = {
    "1": {
      name: "Natural jaspeada",
      image: "assets/2026/11/0001-1.webp",
      background: "#f2d5b3",
      cloud: "#faecda",
      accent: "#d7a773"
    },
    "2": {
      name: "Negra mate",
      image: "assets/2026/11/0001-2.webp",
      background: "#d8d6e5",
      cloud: "#efedf5",
      accent: "#aaa6c1"
    },
    "3": {
      name: "Ojo de tigre",
      image: "assets/2026/11/0001-3.webp",
      background: "#c5d1e6",
      cloud: "#e9eff8",
      accent: "#9dadcc"
    },
    "4": {
      name: "Piedra volcánica",
      image: "assets/2026/11/0001-4.webp",
      background: "#ecc8bd",
      cloud: "#f8e9e3",
      accent: "#d99f91"
    },
    "5": {
      name: "Azul",
      image: "assets/2026/11/0001-5.webp",
      background: "#a9e3ed",
      cloud: "#ddf5f8",
      accent: "#62c7d7"
    },
    "6": {
      name: "Verde turquesa",
      image: "assets/2026/11/0001-6.webp",
      background: "#ace5d7",
      cloud: "#dcf4eb",
      accent: "#62c9ae"
    },
    "7": {
      name: "Celeste",
      image: "assets/2026/11/0001-7.webp",
      background: "#8dd9ef",
      cloud: "#e0f6fb",
      accent: "#54bfd9"
    }
  };

  var image = page.querySelector("#pn-bracelet-main-image");
  var colorName = page.querySelector("#pn-bracelet-color-name");
  var stickyImage = page.querySelector(".pbfp-icon-cont");
  var colorOptions = page.querySelectorAll(".pn-bracelet-color-option");
  var cartButtons = page.querySelectorAll(".btnDetailProduct, .pbfp-addToCart");
  var recommendationWaves = document.querySelector(
    "#pn-bracelet-recommendations .specialWaves"
  );

  function selectVariant(id, updateUrl) {
    var variant = variants[id];
    if (!variant) {
      return;
    }
    var pricedVariant = braceletProduct && braceletProduct.variants.find(function (item) {
      return item.id === id;
    });
    if (!pricedVariant || typeof pricedVariant.price !== "number" ||
        !Number.isFinite(pricedVariant.price)) {
      console.error("No se pudo cargar el precio de la variante " + id + ".");
      return;
    }
    var formattedPrice = "USD $" + pricedVariant.price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    var priceLabel = page.querySelector(".priceSingleBannerProductSingle .priceInner");
    if (!priceLabel) {
      console.error("No se encontró el precio de la ficha del producto.");
      return;
    }

    image.src = variant.image;
    image.alt = "Pulsera de cuentas con cruz, color " + variant.name.toLowerCase();
    if (stickyImage) {
      stickyImage.src = variant.image;
      stickyImage.alt = "Pulsera de cuentas con cruz, color " + variant.name.toLowerCase();
    }
    colorName.textContent = variant.name;
    priceLabel.setAttribute("data-cart-price", pricedVariant.price.toFixed(2));
    priceLabel.textContent = formattedPrice;
    var stickyPriceLabel = page.querySelector(".pbfp-price .act");
    if (stickyPriceLabel) {
      stickyPriceLabel.textContent = formattedPrice;
    }
    page.style.setProperty("--bracelet-background", variant.background);
    page.style.setProperty("--bracelet-cloud", variant.cloud);
    page.style.backgroundColor = variant.background;
    if (recommendationWaves) {
      recommendationWaves.style.setProperty("--data-color", variant.background);
      recommendationWaves.style.setProperty("--data-color-hover", variant.background);
    }

    var root = document.documentElement;
    root.style.setProperty("--headerBgColor", variant.background);
    root.style.setProperty("--headerBannerColor", variant.cloud);
    root.style.setProperty("--headerBarcolor", variant.cloud);
    root.style.setProperty("--headerButtonHoverColor", variant.background);
    root.style.setProperty("--slickDetailProductColor", variant.accent);
    root.style.setProperty("--slickDetailDotsBgColor", variant.accent);

    var gallery = page.querySelector(".detailSlickCont");
    if (gallery) {
      gallery.setAttribute("data-color", variant.background);
    }

    colorOptions.forEach(function (option) {
      var optionId = option.getAttribute("data-variant");
      var optionVariant = variants[optionId];
      var selected = optionId === id;
      if (optionVariant) {
        option.style.setProperty("--swatch-background", optionVariant.background);
      }
      if (selected) {
        option.setAttribute("aria-pressed", "true");
      } else {
        option.setAttribute("aria-pressed", "false");
      }
    });

    cartButtons.forEach(function (button) {
      button.setAttribute("data-customdata", variant.name);
    });
    if (
      window.EDITOON_INVENTORY &&
      typeof window.EDITOON_INVENTORY.updateCurrentStock === "function"
    ) {
      window.EDITOON_INVENTORY.updateCurrentStock(variant.name);
    }

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set("color", id);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  colorOptions.forEach(function (option) {
    option.addEventListener("click", function (event) {
      event.preventDefault();
      selectVariant(option.getAttribute("data-variant"), true);
    });
  });

  var initialColor = new URLSearchParams(window.location.search).get("color") || "1";
  selectVariant(initialColor, false);

  var favoriteButton = page.querySelector(".pn-bracelet-favorite");
  var favoriteStatus = page.querySelector(".pn-bracelet-action-status");
  var whatsappLink = page.querySelector(".pn-bracelet-whatsapp");
  var favoriteStorageKey = "editoon-bracelet-favorites";

  function getFavoriteIds() {
    try {
      var value = JSON.parse(localStorage.getItem(favoriteStorageKey) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      return [];
    }
  }

  function saveFavoriteIds(ids) {
    try {
      localStorage.setItem(favoriteStorageKey, JSON.stringify(ids));
    } catch (error) {}
  }

  function currentFavoriteId() {
    return "pulsera-de-cuentas-con-cruz:" + (new URLSearchParams(window.location.search).get("color") || "1");
  }

  function updateFavoriteState() {
    var ids = getFavoriteIds();
    var active = ids.indexOf(currentFavoriteId()) !== -1;
    favoriteButton.setAttribute("aria-pressed", active ? "true" : "false");
    favoriteButton.setAttribute(
      "aria-label",
      active ? "Quitar pulsera de favoritos" : "Agregar pulsera a favoritos"
    );
    favoriteButton.querySelector("span").textContent = active ? "Favorito guardado" : "Favorito";
  }

  function updateShareLinks() {
    var url = new URL(window.location.href);
    url.searchParams.set("color", new URLSearchParams(window.location.search).get("color") || "1");
    var variantName = colorName.textContent;
    var text = "Pulsera de cuentas con cruz - " + variantName + " | Editoon";
    whatsappLink.href =
      "https://wa.me/584125635413?text=" +
      encodeURIComponent(text + " " + url.toString());
  }

  favoriteButton.addEventListener("click", function () {
    var ids = getFavoriteIds();
    var id = currentFavoriteId();
    var index = ids.indexOf(id);
    if (index === -1) {
      ids.push(id);
      favoriteStatus.textContent = "Pulsera agregada a favoritos.";
    } else {
      ids.splice(index, 1);
      favoriteStatus.textContent = "Pulsera eliminada de favoritos.";
    }
    saveFavoriteIds(ids);
    updateFavoriteState();
    window.dispatchEvent(new CustomEvent("editoon:favorites-changed"));
  });

  colorOptions.forEach(function (option) {
    option.addEventListener("click", function () {
      window.setTimeout(function () {
        updateFavoriteState();
        updateShareLinks();
      }, 0);
    });
  });

  window.addEventListener("editoon:favorites-changed", updateFavoriteState);
  window.addEventListener("storage", function (event) {
    if (event.key === favoriteStorageKey) {
      updateFavoriteState();
    }
  });

  updateFavoriteState();
  updateShareLinks();

  var recommendationSlider = document.querySelector(
    "#pn-bracelet-recommendations .slickSliderRelatedProd"
  );
  var products = window.EDITOON_PRODUCTS;

  if (!recommendationSlider || !Array.isArray(products)) {
    console.error("No se pudo preparar el carrusel de productos recomendados.");
    return;
  }

  var candidates = [];
  products.forEach(function (catalogProduct) {
    if (!catalogProduct || !catalogProduct.slug ||
        !Array.isArray(catalogProduct.variants)) {
      return;
    }
    var validVariants = catalogProduct.variants.filter(function (variant) {
      return variant && typeof variant.price === "number" &&
        Number.isFinite(variant.price);
    });
    validVariants.forEach(function (variant) {
      candidates.push({
        slug: catalogProduct.slug,
        variantQuery: catalogProduct.variantQuery || "variant",
        variantId: variant.id,
        name: catalogProduct.name,
        displayName: catalogProduct.cardName || catalogProduct.name,
        subtitle: variant.name,
        image: variant.image || catalogProduct.image,
        background: variant.background || "#f2d5b3",
        cloud: variant.cloud || "#faecda",
        price: variant.price,
        stock: variant.stock
      });
    });
  });

  for (var index = candidates.length - 1; index > 0; index--) {
    var randomIndex = Math.floor(Math.random() * (index + 1));
    var temporaryProduct = candidates[index];
    candidates[index] = candidates[randomIndex];
    candidates[randomIndex] = temporaryProduct;
  }

  if (!candidates.length) {
    console.error("No hay productos válidos para mostrar en el carrusel.");
    return;
  }

  var siteRoot = window.EDITOON_SITE_ROOT || new URL(".", window.location.href).href;
  candidates.forEach(function (product) {
    var productUrl = new URL(product.slug + ".html", siteRoot);
    productUrl.searchParams.set(product.variantQuery, product.variantId);
    var href = productUrl.href;
    var colors = product;
    var card = document.createElement("div");
    card.className = "productBox pn-bracelet-suggested square dib bg-ct haveStock";
    card.style.setProperty("--pn-recommendation-background", colors.background);

    var homeCard = document.createElement("div");
    homeCard.className = "catHomeCards bestSeller";
    var cardContent = document.createElement("div");
    cardContent.className = "catHomeCardsBgCont";

    var imageContainer = document.createElement("div");
    imageContainer.className = "contImageProductMundial";
    var productImage = document.createElement("div");
    productImage.className = "imgProductItemBoxInner";
    productImage.setAttribute("role", "img");
    productImage.setAttribute("aria-label", product.name + ", " + product.subtitle);
    productImage.style.backgroundImage =
      'url("' + new URL(product.image, siteRoot).href + '")';
    imageContainer.appendChild(productImage);
    cardContent.appendChild(imageContainer);

    var title = document.createElement("p");
    title.className = "productName1Card mostarDesing-Black";
    title.textContent = product.displayName || product.name;
    cardContent.appendChild(title);

    var priceContainer = document.createElement("div");
    priceContainer.className = "descProduct descProductOuter pn-recommendation-price";
    var priceText = document.createElement("p");
    priceText.className = "contPrices";
    var priceLabel = document.createElement("span");
    priceLabel.className = "priceActProducts";
    priceLabel.textContent = "USD $" + product.price.toFixed(2);
    priceText.appendChild(priceLabel);
    priceContainer.appendChild(priceText);
    cardContent.appendChild(priceContainer);

    var banner = document.createElement("div");
    banner.className = "banner";
    banner.style.backgroundColor = colors.background;
    var bannerText = document.createElement("p");
    bannerText.className = "pn-bracelet-recommendation-label";
    bannerText.textContent =
      product.subtitle || (product.displayName ? product.name : "Descúbrelo");
    banner.appendChild(bannerText);
    cardContent.appendChild(banner);

    var stockBadge = document.createElement("span");
    stockBadge.className = "pn-recommendation-stock";
    stockBadge.textContent = product.stock === 1
      ? "Última unidad"
      : product.stock > 1 ? "Disponibles: " + product.stock : "Agotado";
    cardContent.appendChild(stockBadge);

    var colorShape = document.createElement("div");
    colorShape.className = "bgCardProductItemColor";
    colorShape.style.backgroundColor = colors.background;
    var cloudShape = document.createElement("div");
    cloudShape.className = "bgImgCardProductItemBox";
    cloudShape.style.backgroundColor = colors.cloud;
    colorShape.appendChild(cloudShape);
    cardContent.appendChild(colorShape);

    var imageLink = document.createElement("a");
    imageLink.className = "bgCardProductItemColor";
    imageLink.href = href;
    imageLink.setAttribute(
      "aria-label",
      "Ver " + product.name + " " + product.subtitle
    );
    imageLink.style.backgroundColor = "transparent";
    imageLink.style.zIndex = "3";
    cardContent.appendChild(imageLink);

    homeCard.appendChild(cardContent);
    card.appendChild(homeCard);

    var actionContainer = document.createElement("div");
    actionContainer.className = "contAddProductPage";
    var action = document.createElement("a");
    action.className = "btn primary bg-ct bold dib";
    action.href = href;
    action.textContent = "Ver producto";
    actionContainer.appendChild(action);
    card.appendChild(actionContainer);
    recommendationSlider.appendChild(card);
  });

  function setRecommendationBreakpoints(attempt) {
    var $ = window.jQuery;
    if (!$ || !$.fn || !$.fn.slick) {
      if (attempt < 30) {
        window.setTimeout(function () {
          setRecommendationBreakpoints(attempt + 1);
        }, 100);
      } else {
        console.error("No se pudo configurar el carrusel recomendado.");
      }
      return;
    }

    var $slider = $(recommendationSlider);
    if (!$slider.hasClass("slick-initialized")) {
      if (attempt < 30) {
        window.setTimeout(function () {
          setRecommendationBreakpoints(attempt + 1);
        }, 100);
      } else {
        console.error("No se pudo inicializar el carrusel recomendado.");
      }
      return;
    }

    $slider.slick(
      "slickSetOption",
      {
        slidesToShow: Math.min(4, candidates.length),
        slidesToScroll: 1,
        responsive: [
          {
            breakpoint: 1201,
            settings: {
              slidesToShow: Math.min(3, candidates.length),
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 769,
            settings: {
              slidesToShow: Math.min(2, candidates.length),
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 512,
            settings: {
              slidesToShow: Math.min(2, candidates.length),
              slidesToScroll: 1
            }
          }
        ]
      },
      true
    );
  }

  window.addEventListener("load", function () {
    setRecommendationBreakpoints(0);
  });
})();
