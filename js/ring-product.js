(function () {
  var page = document.getElementById("siteMain");
  if (!page || !page.classList.contains("pn-ring")) {
    return;
  }

  var product = Array.isArray(window.EDITOON_PRODUCTS)
    ? window.EDITOON_PRODUCTS.find(function (item) {
      return item && item.slug === "anillo-del-padre-nuestro";
    })
    : null;
  if (!product || !Array.isArray(product.variants)) {
    console.error("No se pudieron cargar las variantes del anillo.");
    return;
  }

  var image = page.querySelector("#pn-ring-image");
  var variantName = page.querySelector("#pn-product-variant-name");
  var sizeLabel = page.querySelector("#pn-product-size-label");
  var sizeOptionsContainer = page.querySelector("#pn-ring-size-options");
  var sizeStatus = page.querySelector(".pn-ring-size-status");
  var priceLabel = page.querySelector(".priceSingleBannerProductSingle .priceInner");
  var stickyImage = page.querySelector(".pbfp-icon-cont");
  var options = page.querySelectorAll(".pn-ring-option");
  var cartButtons = page.querySelectorAll("#addToCartElement, .pbfp-addToCart");
  var favoriteButton = page.querySelector(".pn-ring-favorite");
  var favoriteStatus = page.querySelector(".pn-ring-action-status");
  var whatsappLink = page.querySelector(".pn-ring-whatsapp");
  var recommendationWaves = document.querySelector(
    "#pn-bracelet-recommendations .specialWaves"
  );
  var favoriteStorageKey = "editoon-bracelet-favorites";
  var selectedSize = "";
  var selectedVariant = product.variants[0];
  if (!Array.isArray(product.sizes) || !product.sizes.length || !image || !variantName ||
      !sizeLabel || !sizeOptionsContainer || !sizeStatus || !priceLabel || !stickyImage ||
      !cartButtons.length || !favoriteButton || !favoriteStatus || !whatsappLink ||
      !options.length) {
    console.error("Faltan elementos para mostrar el producto Anillo del padre nuestro.");
    return;
  }

  function getFavoriteIds() {
    try {
      var value = JSON.parse(localStorage.getItem(favoriteStorageKey) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.error("No se pudieron leer los productos favoritos.", error);
      return [];
    }
  }

  function currentFavoriteId(id) {
    return product.slug + ":" + id;
  }

  function updateFavoriteState(id) {
    var active = getFavoriteIds().indexOf(currentFavoriteId(id)) !== -1;
    favoriteButton.setAttribute("aria-pressed", active ? "true" : "false");
    favoriteButton.setAttribute(
      "aria-label",
      active ? "Quitar anillo de favoritos" : "Agregar anillo a favoritos"
    );
    favoriteButton.querySelector("span").textContent = active ? "Favorito guardado" : "Favorito";
  }

  function updateShareLink(variant) {
    var url = new URL(window.location.href);
    url.searchParams.set(product.variantQuery || "variant", variant.id);
    whatsappLink.href = "https://wa.me/584125635413?text=" + encodeURIComponent(
      product.name + " - " + variant.name + " | Editoon " + url.toString()
    );
  }

  function updateCartButtons() {
    var details = selectedVariant.name +
      (selectedSize ? "; Talla: " + selectedSize : "");
    cartButtons.forEach(function (button) {
      button.setAttribute("data-customdata", details);
      button.setAttribute(
        "aria-label",
        "Agregar anillo del padre nuestro" +
          (selectedSize ? " talla " + selectedSize : "") +
          " al carrito"
      );
    });

    if (
      window.EDITOON_INVENTORY &&
      typeof window.EDITOON_INVENTORY.updateCurrentStock === "function"
    ) {
      window.EDITOON_INVENTORY.updateCurrentStock(details);
    }
    var sizeStock = selectedVariant.stockBySize &&
      typeof selectedVariant.stockBySize[selectedSize] === "number"
      ? selectedVariant.stockBySize[selectedSize]
      : null;
    if (!selectedSize || sizeStock === 0) {
      cartButtons.forEach(function (button) {
        button.disabled = true;
        button.setAttribute("aria-disabled", "true");
      });
    } else {
      cartButtons.forEach(function (button) {
        button.disabled = false;
        button.setAttribute("aria-disabled", "false");
      });
    }
  }

  function updateSizeAvailability() {
    sizeOptionsContainer.querySelectorAll(".pn-ring-size-option").forEach(function (option) {
      var size = option.getAttribute("data-size");
      var stock = selectedVariant.stockBySize &&
        typeof selectedVariant.stockBySize[size] === "number"
        ? selectedVariant.stockBySize[size]
        : null;
      var unavailable = stock === 0;
      option.disabled = unavailable;
      option.title = unavailable ? "Talla no disponible" : "";
      option.setAttribute("aria-disabled", unavailable ? "true" : "false");
      option.setAttribute(
        "aria-label",
        unavailable ? "Talla " + size + ", no disponible" : "Talla " + size
      );
    });
  }

  function selectVariant(id, updateUrl) {
    var variant = product.variants.find(function (item) {
      return item.id === id;
    });
    if (!variant || typeof variant.price !== "number" || !Number.isFinite(variant.price)) {
      console.error("No se pudo cargar el acabado " + id + " del anillo.");
      return;
    }

    var imageUrl = new URL(
      variant.image,
      window.EDITOON_SITE_ROOT || new URL(".", window.location.href)
    ).href;
    image.src = imageUrl;
    stickyImage.src = imageUrl;
    image.alt = product.name + ", acabado " + variant.name.toLowerCase();
    stickyImage.alt = image.alt;
    variantName.textContent = variant.name;
    priceLabel.setAttribute("data-cart-price", variant.price.toFixed(2));
    var formattedPrice = "USD $" + variant.price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    priceLabel.textContent = formattedPrice;
    selectedVariant = variant;
    updateSizeAvailability();
    if (selectedSize && selectedVariant.stockBySize &&
        selectedVariant.stockBySize[selectedSize] === 0) {
      selectedSize = "";
      sizeLabel.textContent = "Selecciona una talla";
      sizeStatus.textContent = "Selecciona una talla disponible.";
    }
    var stickyPrice = page.querySelector(".pbfp-price .act");
    if (stickyPrice) {
      stickyPrice.textContent = formattedPrice;
    }

    page.style.setProperty("--bracelet-background", variant.background);
    page.style.setProperty("--bracelet-cloud", variant.cloud);
    page.style.backgroundColor = variant.background;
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
    if (recommendationWaves) {
      recommendationWaves.style.setProperty("--data-color", variant.background);
      recommendationWaves.style.setProperty("--data-color-hover", variant.cloud);
    }

    options.forEach(function (option) {
      var selected = option.getAttribute("data-variant") === id;
      option.setAttribute("aria-pressed", selected ? "true" : "false");
    });

    updateCartButtons();
    updateFavoriteState(id);
    updateShareLink(variant);

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set(product.variantQuery || "variant", id);
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
  }

  options.forEach(function (option) {
    option.addEventListener("click", function () {
      selectVariant(option.getAttribute("data-variant"), true);
    });
  });

  product.sizes.forEach(function (size) {
    var option = document.createElement("button");
    option.type = "button";
    option.className = "pn-ring-size-option";
    option.textContent = size;
    option.setAttribute("data-size", size);
    option.setAttribute("aria-pressed", "false");
    option.setAttribute("aria-label", "Talla " + size);
    option.addEventListener("click", function () {
      var stock = selectedVariant.stockBySize &&
        typeof selectedVariant.stockBySize[size] === "number"
        ? selectedVariant.stockBySize[size]
        : null;
      if (stock === 0) {
        sizeStatus.textContent = "Talla " + size + " no disponible.";
        return;
      }
      selectedSize = size;
      sizeLabel.textContent = size;
      sizeStatus.textContent = "Talla " + size + " seleccionada.";
      sizeOptionsContainer.querySelectorAll(".pn-ring-size-option").forEach(function (item) {
        item.setAttribute(
          "aria-pressed",
          item.getAttribute("data-size") === selectedSize ? "true" : "false"
        );
      });
      updateCartButtons();
    });
    sizeOptionsContainer.appendChild(option);
  });
  updateSizeAvailability();

  favoriteButton.addEventListener("click", function () {
    var id = new URLSearchParams(window.location.search).get(product.variantQuery || "variant") ||
      product.variants[0].id;
    var favorites = getFavoriteIds();
    var favoriteId = currentFavoriteId(id);
    var index = favorites.indexOf(favoriteId);
    if (index === -1) {
      favorites.push(favoriteId);
      favoriteStatus.textContent = "Anillo agregado a favoritos.";
    } else {
      favorites.splice(index, 1);
      favoriteStatus.textContent = "Anillo eliminado de favoritos.";
    }
    try {
      localStorage.setItem(favoriteStorageKey, JSON.stringify(favorites));
    } catch (error) {
      console.error("No se pudo guardar el anillo en favoritos.", error);
    }
    updateFavoriteState(id);
    window.dispatchEvent(new CustomEvent("editoon:favorites-changed"));
  });

  window.addEventListener("editoon:favorites-changed", function () {
    var id = new URLSearchParams(window.location.search).get(product.variantQuery || "variant") ||
      product.variants[0].id;
    updateFavoriteState(id);
  });
  window.addEventListener("storage", function (event) {
    if (event.key === favoriteStorageKey) {
      var id = new URLSearchParams(window.location.search).get(product.variantQuery || "variant") ||
        product.variants[0].id;
      updateFavoriteState(id);
    }
  });

  var initialVariant = new URLSearchParams(window.location.search).get(
    product.variantQuery || "variant"
  );
  selectVariant(initialVariant || product.variants[0].id, false);

  var recommendationSlider = document.querySelector(
    "#pn-bracelet-recommendations .slickSliderRelatedProd"
  );
  var products = window.EDITOON_PRODUCTS;
  if (!recommendationSlider || !Array.isArray(products)) {
    console.error("No se pudieron cargar los productos recomendados del anillo.");
    return;
  }

  var recommendedProducts = [];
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
      recommendedProducts.push({
        product: catalogProduct,
        variant: variant
      });
    });
  });

  var siteRoot = window.EDITOON_SITE_ROOT || new URL(".", window.location.href).href;
  for (var index = recommendedProducts.length - 1; index > 0; index--) {
    var randomIndex = Math.floor(Math.random() * (index + 1));
    var temporaryProduct = recommendedProducts[index];
    recommendedProducts[index] = recommendedProducts[randomIndex];
    recommendedProducts[randomIndex] = temporaryProduct;
  }

  if (!recommendedProducts.length) {
    console.error("No hay productos válidos para mostrar en el carrusel.");
    return;
  }

  recommendedProducts.forEach(function (recommendation) {
    var recommendedProduct = recommendation.product;
    var variant = recommendation.variant;
    var productUrl = new URL(recommendedProduct.slug + ".html", siteRoot);
    productUrl.searchParams.set(
      recommendedProduct.variantQuery || "variant",
      variant.id
    );
    var href = productUrl.href;
    var colors = variant;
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
    productImage.setAttribute(
      "aria-label",
      recommendedProduct.name + ", " + variant.name
    );
    productImage.style.backgroundImage =
      'url("' + new URL(variant.image, siteRoot).href + '")';
    imageContainer.appendChild(productImage);
    cardContent.appendChild(imageContainer);

    var title = document.createElement("p");
    title.className = "productName1Card mostarDesing-Black";
    title.textContent = recommendedProduct.cardName || recommendedProduct.name;
    cardContent.appendChild(title);

    var priceContainer = document.createElement("div");
    priceContainer.className = "descProduct descProductOuter pn-recommendation-price";
    var priceText = document.createElement("p");
    priceText.className = "contPrices";
    var priceLabel = document.createElement("span");
    priceLabel.className = "priceActProducts";
    priceLabel.textContent = "USD $" + variant.price.toFixed(2);
    priceText.appendChild(priceLabel);
    priceContainer.appendChild(priceText);
    cardContent.appendChild(priceContainer);

    var banner = document.createElement("div");
    banner.className = "banner";
    banner.style.backgroundColor = colors.background;
    var bannerText = document.createElement("p");
    bannerText.className = "pn-bracelet-recommendation-label";
    bannerText.textContent = variant.name;
    banner.appendChild(bannerText);
    cardContent.appendChild(banner);

    var stockBadge = document.createElement("span");
    stockBadge.className = "pn-recommendation-stock";
    stockBadge.textContent = variant.stock === 1
      ? "Última unidad"
      : variant.stock > 1 ? "Disponibles: " + variant.stock : "Agotado";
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
      "Ver " + recommendedProduct.name + " " + variant.name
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
        console.error("No se pudo inicializar el carrusel de productos recomendados.");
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
        console.error("El carrusel de productos recomendados no quedó inicializado.");
      }
      return;
    }

    $slider.slick(
      "slickSetOption",
      {
        slidesToShow: Math.min(4, recommendedProducts.length),
        slidesToScroll: 1,
        responsive: [
          {
            breakpoint: 1201,
            settings: {
              slidesToShow: Math.min(3, recommendedProducts.length),
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 769,
            settings: {
              slidesToShow: Math.min(2, recommendedProducts.length),
              slidesToScroll: 1
            }
          },
          {
            breakpoint: 512,
            settings: {
              slidesToShow: Math.min(2, recommendedProducts.length),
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
