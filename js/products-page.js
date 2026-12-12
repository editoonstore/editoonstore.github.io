(function () {
  var catalog = document.getElementById("pn-products-catalog");
  var products = window.EDITOON_PRODUCTS;
  var filters = Array.prototype.slice.call(
    document.querySelectorAll(".pn-products-filter")
  );

  if (!catalog || !Array.isArray(products) || !products.length) {
    console.error("No se pudo preparar el catálogo de productos.");
    return;
  }

  var siteRoot = window.EDITOON_SITE_ROOT || new URL(".", window.location.href).href;
  var cards = [];

  function formatUsdPrice(price) {
    return "USD $" + price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  products.forEach(function (product, productIndex) {
    if (!Array.isArray(product.variants)) return;

    product.variants.forEach(function (variant) {
      if (typeof variant.price !== "number" || !Number.isFinite(variant.price)) {
        console.error("La variante " + variant.name + " no tiene un precio válido.");
        return;
      }
      var card = document.createElement("div");
      var cardName = product.cardName || product.name;
      var variantLabel = product.variantLabel || "variante";
      card.className =
        "productBox productBox-" + product.productId +
        " productBox-variant-" + variant.id + " square dib bg-ct haveStock";
      card.setAttribute("data-pid", product.productId);
      card.setAttribute("data-product-name", product.cardName || product.name);
      card.dataset.category = product.category || "";
      card.dataset.new = product.isNew === true ? "true" : "false";
      card.dataset.newOrder = String(productIndex + 1);
      card.dataset.catalogOrder = String(cards.length);
      card.setAttribute("data-price", variant.price.toFixed(2));
      card.setAttribute("data-price-currency", "USD");

      var homeCard = document.createElement("div");
      homeCard.className = "catHomeCards bestSeller";
      var content = document.createElement("div");
      content.className = "catHomeCardsBgCont";

      var imageContainer = document.createElement("div");
      imageContainer.className = "contImageProductMundial";
      var image = document.createElement("div");
      image.className = "imgProductItemBoxInner";
      image.setAttribute("role", "img");
      image.setAttribute("aria-label", product.name + ", " + variant.name);
      image.style.backgroundImage = 'url("' + new URL(variant.image, siteRoot).href + '")';
      imageContainer.appendChild(image);
      content.appendChild(imageContainer);

      var priceContainer = document.createElement("div");
      priceContainer.className = "descProduct descProductOuter";
      var prices = document.createElement("p");
      prices.className = "contPrices";
      var price = document.createElement("span");
      price.className = "priceActProducts";
      price.textContent = formatUsdPrice(variant.price);
      prices.appendChild(price);
      priceContainer.appendChild(prices);
      content.appendChild(priceContainer);

      var name = document.createElement("p");
      name.className = "productName1Card mostarDesing-Black";
      name.textContent = cardName;
      content.appendChild(name);

      var banner = document.createElement("div");
      banner.className = "banner";
      banner.style.backgroundColor = variant.background;
      var variantName = document.createElement("p");
      variantName.className = "mostarDesing-Black";
      variantName.textContent = variant.name;
      banner.appendChild(variantName);
      content.appendChild(banner);

      var colorShape = document.createElement("div");
      colorShape.className = "bgCardProductItemColor";
      colorShape.style.backgroundColor = variant.background;
      var cloudShape = document.createElement("div");
      cloudShape.className = "bgImgCardProductItemBox";
      cloudShape.style.backgroundColor = variant.cloud;
      colorShape.appendChild(cloudShape);
      content.appendChild(colorShape);

      var link = document.createElement("a");
      link.className = "bgCardProductItemColor";
      link.href = new URL(
        product.slug + ".html?" + (product.variantQuery || "variant") + "=" + variant.id,
        siteRoot
      ).href;
      link.setAttribute(
        "aria-label",
        "Ver " + cardName + " " + variantLabel + " " + variant.name
      );
      link.style.backgroundColor = "transparent";
      link.style.zIndex = "20";
      content.appendChild(link);

      homeCard.appendChild(content);
      card.appendChild(homeCard);

      var actions = document.createElement("div");
      actions.className = "contAddProductPage";
      if (Array.isArray(product.sizes) && product.sizes.length) {
        var chooseSizeLink = document.createElement("a");
        chooseSizeLink.className = "pn-products-choose-size";
        chooseSizeLink.href = link.href;
        chooseSizeLink.textContent = "Elegir talla";
        chooseSizeLink.setAttribute(
          "aria-label",
          "Elegir talla del " + product.actionName + " " + variant.name
        );
        actions.appendChild(chooseSizeLink);
      } else {
        var addButton = document.createElement("button");
        addButton.type = "button";
        addButton.className = "btn primary bg-ct bold dib pn-bracelet-card-toggle";
        addButton.setAttribute("data-pid", product.productId);
        addButton.setAttribute("data-qtty", "1");
        addButton.setAttribute("data-customdata", variant.name);
        addButton.setAttribute(
          "aria-label",
          "Agregar " + product.actionName + " " + variant.name + " al carrito"
        );
        var label = document.createElement("span");
        label.className = "pn-bracelet-card-label";
        label.textContent = "Agregar";
        addButton.appendChild(label);
        actions.appendChild(addButton);
      }
      card.appendChild(actions);

      catalog.appendChild(card);
      cards.push(card);
    });
  });

  var emptyMessage = document.createElement("p");
  emptyMessage.className = "pn-products-empty";
  emptyMessage.textContent = "No hay productos en esta categoría por ahora.";
  emptyMessage.hidden = true;
  catalog.appendChild(emptyMessage);
  var upcomingSection = document.getElementById("pn-upcoming-section");

  function applyFilter(filter) {
    var visibleCount = 0;
    var isUpcoming = filter === "upcoming" || filter.indexOf("upcoming-") === 0;
    var upcomingCategory = isUpcoming && filter !== "upcoming"
      ? filter.substring("upcoming-".length)
      : "";

    var orderedCards = filter === "new"
      ? cards.slice().sort(function (a, b) {
        var newOrder = Number(b.dataset.newOrder || 0) - Number(a.dataset.newOrder || 0);
        return newOrder || Number(a.dataset.catalogOrder) - Number(b.dataset.catalogOrder);
      })
      : cards;
    orderedCards.forEach(function (card) {
      catalog.insertBefore(card, emptyMessage);
    });

    cards.forEach(function (card) {
      var visible =
        !isUpcoming && (
          filter === "all" ||
          (filter === "new" && card.dataset.new === "true") ||
          (filter === "religious" && card.dataset.category === "religious")
        );
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    emptyMessage.hidden = isUpcoming || visibleCount > 0;
    if (upcomingSection) {
      upcomingSection.hidden = !isUpcoming;
      upcomingSection.querySelectorAll(".pn-upcoming-card").forEach(function (card) {
        var heading = card.querySelector("[data-upcoming-category]");
        card.hidden = Boolean(
          upcomingCategory &&
          (!heading || heading.getAttribute("data-upcoming-category") !== upcomingCategory)
        );
      });
    }
    filters.forEach(function (button) {
      var selected = button.dataset.filter === filter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  function applyHashFilter() {
    var hashId = window.location.hash.slice(1);
    var filterButton = hashId ? document.getElementById(hashId) : null;
    applyFilter(filterButton && filterButton.dataset.filter || "all");
  }

  window.addEventListener("hashchange", applyHashFilter);
  applyHashFilter();
})();
