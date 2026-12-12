var screenWidth, screenHeight;
let searchRequestDesk = 0;
let searchRequestMobile = 0;

var sectionPage,
    welcome,
    coconutPalm,
    bananaCloude,
    monkey,
    palmCinamon,
    alonePalm,
    pancake,
    lovePancake,
    escena2,
    vainilla,
    square,
    square1,
    imgWhyNotWorld,
    wingedProduct,
    secondSection,
    featuresProduct,
    itemNav,
    cartBox,
    backgroundBack,
    closeCart,
    heightDepend,
    galleryProduct,
    closePopUpProduct,
    cloudSec,
    presentation,
    innerGrammageCont,
    closeContactPopUp,
    popUpContact,
    btnContact,
    grid,
    gridEditoon,
    productBox,
    itemFilter,
    itemFilterEditoon,
    containerFilters,
    containerFiltersEditoon,
    curveFlavorText,
    sectionThanks,
    bananoBoxes,
    alonePalmThanks,
    palmCloudThanks,
    flourThanks,
    siteHeader,
    burger,
    popUpProduct,
    newPopUp,
    curSection,
    cloudsContainer,
    siteFooter,
    socialFixed,
    featureAdd,
    siteMain;

var element, iframe, typeElement;

let outerContResult = document.querySelector(".outerContResult:not(.mobile)");
let outerContResultMobile = document.querySelector(".outerContResult.mobile");
let tabSearch = document.querySelectorAll(".tabSearch");

let curBoxActive = "" , detailSlickCont = '';

let iframeIsReady = false;
let dataModel = "";
let flavorsCont = "";
let subMenuBtn;
let menuButton;
let homeSlickTextA , homeSlickTextB , homeSlickPricePrev , homeSlickPriceAct , homeSlickBtnBuy;

let bodyJq , headerProductTop , productsBuyFloatingPanel ,finishProductPanel , headerProductPosition , finishProductPanelPosition;
let whatsAppBtn;
/**
 * @typedef {Object} productConfig
 * @property {string} name
 * @property {number} prodId
 */
/** @type {productConfig} */
let productSelectedObj = {};
let contDropsProductPage;

let itemMenuAccordionSelected = null , actualContInnerProductAccordion = null;

let AVAILABLE_BUY = false , arrowFlavorCont;

const formatter = new Intl.NumberFormat("es-CO", {
    currency: "COP",
    decimal: ",",
    style: "currency",
    value: "$",
    maximumFractionDigits: 0,
});

window.addEventListener("message", function (event) {
    let eventJson = event.data;
    //console.log(eventJson);
    if (eventJson.originParent == "child") {
        //    console.log(eventJson);
        switch (eventJson.request) {
            case "onloadProduct":
                onloadProduct();
                break;
            case "hotspotGallery":
                openGallery(eventJson.params.galleryID);
                break;
            case "sendId":
                curBoxActive = eventJson.params.id;
                goToGalleryItem(curBoxActive);
                break;
            case "sendImg":
                let params = eventJson.params;
                let b64Img = params.b64;
                let ids = params.filename.ids;
                //let filename = params.filename.filename; no se usa aun
                procesarCombo(ids.split(","), b64Img, ids);
                break;
        }
    }
});

$(document).ready(function () {
    initIframeModels();
    createVars();
    resize();

    setTimeout(() => {
        resize();
    }, 3000);

    setListeners();

    loadSlicks();

    if (grid.length > 0) {
        loadImages();
    }

    if (gridEditoon.length > 0) {
        loadImagesEditoon();
    }

    setTimeout(resize, 3000);

    //console.log("curSection " + curSection);
    if (curSection == "home") {
        setTimeout(launchPopUp, 5000);
    }

    opacityClouds();
    updateFlavors();
    listenerFlavorsLogos();
    if (curSection === "products") {
        createCloudsProducts();
        validateHash();
    }

    if (curSection === "singleBlog") {
        //console.log('blogCloud3');
        createCloudsProductsBlog();
        validateHash();
    }

    if (curSection === "productsEditoon") {
        createCloudsProducts();
        validateHash();
    }

    if (curSection === "distProducts") {
        createCloudsProducts();
    }

    reviewImagesFlavorsCart();
    resizeDetails();

    //  setTimeout(function () {
    //    if ($("#newSign").length > 0) {
    //      $("#newSign").animate({ opacity: 0, bottom: 0 }, 2000, function () {
    //        $("#newSign").css("display", "none");
    //      });
    //    }
    //  }, 6000);

    validateLocation();

    init_tooltips_products();

    if ($('.oatsSlickFade').length) {
      $('.oatsSlickFade').slick({
          dots: false,
          arrows: false,
          infinite: true,
          speed: 600,
          fade: true,
          cssEase: 'linear',
          autoplay: true,
          autoplaySpeed: 4000,
          pauseOnHover: true,
          adaptiveHeight: false
      });
    }

    const hero = document.querySelector(".sectionHeroOats");
      if (!hero) return;

      const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isTouch = matchMedia("(pointer: coarse)").matches;
      const rnd = (a, b) => a + Math.random() * (b - a);

      /* ---------- Visibilidad: pausa todo cuando el hero no se ve ---------- */
      let visible = true;
      new IntersectionObserver(
        ([e]) => {
          visible = e.isIntersecting;
          hero.classList.toggle("isVisible", visible);
        },
        { threshold: 0 },
      ).observe(hero);
    //
      // Loop común: corre solo si el hero está visible
      function tick(fn) {
        let last = performance.now();
        (function frame(now) {
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          if (visible) fn(now, dt);
          requestAnimationFrame(frame);
        })(last);
      }

      /* ---------- Capa compartida para partículas (z, polvo) ---------- */
      // if (getComputedStyle(hero).position === "static")
      //   hero.style.position = "relative";
      // const fxLayer = document.createElement("div");
      // Object.assign(fxLayer.style, {
      //   position: "absolute",
      //   inset: 0,
      //   pointerEvents: "none",
      //   overflow: "hidden",
      //   zIndex: 4,
      // });
      // hero.appendChild(fxLayer);

      /* =====================================================================
           1) PARALLAX con el mouse (sin el oso, que se mueve solo)
        ===================================================================== */
    //   if (!isTouch) {
    //     const INTENSITY = 0.5; // 1 = como estaba, 0.35 = sutil, 0 = apagado
    //     const CLOUD = 30;
    //     const FLOOR_NET = 8;
    //
    //     const config = [
    //       [".oatsTitleArt", 14],
    //       [".decorLeftCloudBubble", 28],
    //       [".decorMiddleRightCloud", 34],
    //       [".decorRightCloud", 26],
    //       [".decorTobogan", 20],
    //       [".decorInstructionsCloud", CLOUD],
    //       [".decorKidFloor", FLOOR_NET - CLOUD],
    //       [".potSingleCard:nth-child(1)", 16],
    //       [".potSingleCard:nth-child(2)", 24],
    //       [".potSingleCard:nth-child(3)", 18],
    //       [".comboWrapperCard", 20],
    //     ];
    //
    //     let layers = [];
    //     const build = () => {
    //       layers = config
    //         .map(([sel, depth]) => ({ el: hero.querySelector(sel), depth }))
    //         .filter((l) => l.el);
    //     };
    //     build();
    //     window.addEventListener("load", build);
    //
    //     let tx = 0,
    //       ty = 0,
    //       cx = 0,
    //       cy = 0;
    //
    //     hero.addEventListener("mousemove", (e) => {
    //       const r = hero.getBoundingClientRect();
    //       tx = (e.clientX - r.left) / r.width - 0.5;
    //       ty = (e.clientY - r.top) / r.height - 0.5;
    //     });
    //     hero.addEventListener("mouseleave", () => {
    //       tx = ty = 0;
    //     });
    //
    //     tick(() => {
    //       cx += (tx - cx) * 0.04; // antes 0.08: sigue al cursor más despacio
    //       cy += (ty - cy) * 0.04;
    //       layers.forEach(({ el, depth }) => {
    //         el.style.translate = `${-cx * depth * INTENSITY}px ${-cy * depth * INTENSITY}px`;
    //       });
    //     });
    //   }
      /* =====================================================================
           2) .decorKidCrying: camina de borde a borde con piernas (rig)
        ===================================================================== */

        (() => {
          const img = hero.querySelector('.decorKidBear img');
          if (!img || reduceMotion) return;

          /* ---- Ajustes ---- */
          const MODE         = 'return'; // 'loop'   = sale por la derecha y reaparece por la izquierda
                                         // 'return' = sale por la derecha, vuelve mirando a la izquierda
          const SPEED        = 45;       // px/s (30 muy lento, 70 tranquilo)
          const PAUSE        = 1.5;      // segundos fuera de pantalla antes de reaparecer
          const SPRITE_FACES = 1;        // 1 = el dibujo mira a la derecha, -1 = a la izquierda

          img.style.pointerEvents = 'none';
          img.style.willChange = 'transform';

          // Que ningún padre recorte al oso antes de llegar al borde del hero
          for (let el = img.parentElement; el && el !== hero; el = el.parentElement) {
            el.style.overflow = 'visible';
          }

          /* ---- Límites: fuera de pantalla por ambos lados ---- */
          let offLeft = 0, offRight = 0;
          function measure() {
            const prev = img.style.transform;
            img.style.transform = 'none';
            const h = hero.getBoundingClientRect(), r = img.getBoundingClientRect();
            img.style.transform = prev;
            offLeft  = h.left  - r.right - 20;   // totalmente fuera por la izquierda
            offRight = h.right - r.left  + 20;   // totalmente fuera por la derecha
          }
          measure();
          img.complete || img.addEventListener('load', measure);
          window.addEventListener('load', measure);
          new ResizeObserver(measure).observe(hero);

          /* ---- Estado ---- */
          let x = null, dir = 1, wait = 0;
          const faceOf = d => d * SPRITE_FACES;

          tick((now, dt) => {
            if (x === null) x = offLeft;   // arranca entrando por la izquierda

            if (wait > 0) {                // esperando fuera de pantalla
              wait -= dt;
            } else {
              x += dir * SPEED * dt;

              if (dir > 0 && x >= offRight) {
                wait = PAUSE;
                if (MODE === 'loop') { x = offLeft; }
                else { dir = -1; }         // el cambio de sentido ocurre fuera de pantalla
              } else if (dir < 0 && x <= offLeft) {
                wait = PAUSE;
                dir = 1;
              }
            }

            img.style.transform =
              `translate3d(${x.toFixed(2)}px, 0, 0) scaleX(${faceOf(dir)})`;
          });
        })();
    //   (() => {
    //     const box = hero.querySelector(".decorKidCrying");
    //     const img = box && box.querySelector("img");
    //     if (!img || reduceMotion) return;
    //
    //     // Posición de la cabeza dentro de la imagen (ajusta a ojo)
    //     const HEAD_X = 0.42,
    //       HEAD_Y = 0.12;
    //
    //     function zzz() {
    //       const r = img.getBoundingClientRect(),
    //         h = hero.getBoundingClientRect();
    //       const p = document.createElement("span");
    //       p.textContent = Math.random() > 0.4 ? "z" : "Z";
    //       Object.assign(p.style, {
    //         position: "absolute",
    //         left: `${r.left - h.left + r.width * HEAD_X}px`,
    //         top: `${r.top - h.top + r.height * HEAD_Y}px`,
    //         font: `italic 700 ${12 + Math.random() * 8}px sans-serif`,
    //         color: "#2b2563",
    //       });
    //       fxLayer.appendChild(p);
    //       p.animate(
    //         [
    //           { opacity: 0, transform: "translate(0,0) scale(.6) rotate(0deg)" },
    //           { opacity: 0.9, offset: 0.25 },
    //           {
    //             opacity: 0,
    //             transform: `translate(${14 + Math.random() * 14}px, -46px) scale(1.3) rotate(12deg)`,
    //           },
    //         ],
    //         { duration: 2800, easing: "ease-out" },
    //       ).onfinish = () => p.remove();
    //     }
    //
    //     setInterval(() => {
    //       if (visible && !document.hidden) zzz();
    //     }, 2200);
    //   })();

});

window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    if(!hash){
        return;
    }
    let arrHash = hash.split("=");
    let catSelected = $(".itemFilter[data-cat='" + arrHash[1] + "']");
    catSelected.click();
    let allCatsMenu = $(".contNameItemInnerNewMenuPage.catOption");
    if(allCatsMenu.length>0){
        allCatsMenu.each(function(){
            const elCurr = $(this);
            if(elCurr.hasClass('open')){
                elCurr.removeClass('open');
                if (elCurr.hasClass("catOption")) {
                    elCurr.parent().find(".contItemsOuterCatNewMenuInner").height(0);
                } else {
                    elCurr.parent().find(".conSubItemsInnerNewMenuPage").height(0);
                }
            }
        });
    }
});

function validateHash() {
    let hash = window.location.hash;
    if(!hash){
        return;
    }
    let arrHash = hash.split("=");
    let catSelected = $(".itemFilter[data-cat='" + arrHash[1] + "']");
    let parentItem = catSelected.parent().parent();
    let slicksSlides = containerFilters.find(".slick-slide");
    let slicksArr = [];
    slicksSlides.each((i, slick) => slicksArr.push(slick));
    if (screenWidth < 1025) {
        containerFilters.slick("slickGoTo", slicksArr.indexOf(parentItem[0]));
    }

    if (catSelected.length > 0) {
        itemFilter.removeClass("active");
        catSelected.addClass("active");
        updateFilterCategories();
    }
}

function validateHashEditoon() {
    let hash = window.location.hash;
    let arrHash = hash.split("=");
    let catSelected = $(".itemFilterEditoon[data-cat='" + arrHash[1] + "']");
    /*
  let parentItem = catSelected.parent().parent();
  let slicksSlides = containerFilters.find(".slick-slide");
  let slicksArr = [];
  slicksSlides.each((i, slick) => slicksArr.push(slick));
  if (screenWidth < 1025) {
    containerFilters.slick("slickGoTo", slicksArr.indexOf(parentItem[0]));
  }*/

    if (catSelected.length > 0) {
        itemFilterEditoon.removeClass("active");
        catSelected.addClass("active");
        updateFilterCategoriesEditoon();
    }
}

function createCloudsProducts() {
    let totalHeight =
        curSection !== "distProducts"
            ? productBox.outerHeight(true) * Math.ceil(productBox.length / 2)
            : $(".rowDistProducts").outerHeight(true) * Math.ceil($(".rowDistProducts").length);
    let heightCloud = screenWidth * 0.12;

    cloudsContainer.each(function () {
        // let _containerHeight = ($(this).height() + heightCloud) + totalHeight;
        let counter = 0;
        let cloudHTML = "";
        for (let index = 0; index < totalHeight; index += heightCloud * (screenWidth > 768 ? (curSection === "distProducts" ? 0.75 : 1.5) : 1.5)) {
            counter++;
            const max = 4;
            const min = 1;
            let randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
            cloudHTML += curSection !== "distProducts" ? `
            <div class="bg-ct cloudSec cloud-${Math.floor( Math.random() * (5 - 1 + 1) + 1,)} customCloudProduct
                width-${randomNumber}"
                style="
                    top:${index}px;
                    z-index:0;
                    --left: ${Math.floor( Math.random() * (heightCloud * 0.4 - 0 + 1) + 0, )}px;
                ">
            </div>` :
            `<div class="bg-ct distCloudSec cloudSec customCloudProduct"
                style="
                    top:${index}px;
                    z-index:0;
                    left: ${Math.floor( Math.random() * (heightCloud * 0.4 - 0 + 1) + 0, )}px;
                ">
            </div>`;
        }
        $(this).append(cloudHTML);
    });

    resizeCustomClouds();
}
function createCloudsProductsBlog() {
    let totalHeight = $(".recipeBox").outerHeight(true) * Math.ceil($(".recipeBox").length / 2);
    let heightCloud = screenWidth * 0.12;
    cloudsContainer.each(function () {
        // let _containerHeight = ($(this).height() + heightCloud) + totalHeight;
        let counter = 0;
        let cloudHTML = "";
        for (
            let index = 0;
            index < totalHeight;
            index +=
                heightCloud *
                (screenWidth > 768 ? (curSection === "distProducts" ? 0.75 : 1.5) : 1.5)
        ) {
            counter++;
            let randomNumber = Math.floor(Math.random() * (4 - 1 + 1) + 1);
            cloudHTML +=
                curSection !== "distProducts"
                    ? `
      <div class="bg-ct cloudSec cloud-${Math.floor(
          Math.random() * (5 - 1 + 1) + 1,
      )} customCloudProduct width-${randomNumber}" style="top:${index}px; z-index:0; left: ${Math.floor(
          Math.random() * (heightCloud * 0.4 - 0 + 1) + 0,
      )}px;">
      </div>`
                    : `
      <div class="bg-ct distCloudSec cloudSec customCloudProduct" style="top:${index}px; z-index:0; left: ${Math.floor(
          Math.random() * (heightCloud * 0.4 - 0 + 1) + 0,
      )}px;">
      </div>`;
        }
        $(this).append(cloudHTML);
    });

    resizeCustomClouds();
}

function resizeCustomClouds() {
    $(".customCloudProduct").each(function () {
        if ($(this).hasClass("width-1")) {
            $(this).width( (screenWidth * 0.045) * 1.7);
            $(this).height( (screenWidth * 0.045) * 1.7) ;
        }

        if ($(this).hasClass("width-2")) {
            $(this).width( (screenWidth * 0.075) * 1.7 );
            $(this).height((screenWidth * 0.075) * 1.7 );
        }

        if ($(this).hasClass("width-3")) {
            $(this).width(screenWidth * 0.095);
            $(this).height(screenWidth * 0.095);
        }

        if ($(this).hasClass("width-4")) {
            $(this).width(screenWidth * 0.12);
            $(this).height(screenWidth * 0.12);
        }

        if ($(this).hasClass("width-5")) {
            $(this).width(screenWidth * 0.15);
            $(this).height(screenWidth * 0.15);
        }

        if ($(this).hasClass("width-6")) {
            $(this).width(screenWidth * 0.17);
            $(this).height(screenWidth * 0.17);
        }
    });
}

function createVars() {

    siteMain = $("#siteMain");
    bodyJq = $("body");
    typeElement = $("#app-frame.imgIframe").attr("data-iframe");
    detailSlickCont = $(".detailSlickCont");
    welcome = $(".welcome");
    coconutPalm = $(".coconutPalm");
    bananaCloude = $(".bananaCloude");
    monkey = $(".monkey");
    palmCinamon = $(".palmCinamon");
    alonePalm = $(".alonePalm");
    pancake = $(".pancake");
    lovePancake = $(".lovePancake");
    escena2 = $(".escena-2");
    vainilla = $(".vainilla");
    square = $(".square");
    imgWhyNotWorld = $(".imgWhyNotWorld");
    wingedProduct = $(".wingedProduct");
    secondSection = $(".secondSection");
    featuresProduct = $(".featuresProduct");
    itemNav = $(".itemNav");
    closeCart = $(".closeCart");
    heightDepend = $(".heightDepend");
    galleryProduct = $(".galleryProduct");
    closePopUpProduct = $(".closePopUpProduct");
    cloudSec = $(".cloudSec");
    presentation = $(".presentation");
    innerGrammageCont = $(".innerGrammageCont");
    closeContactPopUp = $(".closeContactPopUp");
    btnContact = $(".btnContact");
    productBox = $(".productBox");
    itemFilter = $(".itemFilter");
    itemFilterEditoon = $(".itemFilterEditoon");
    editoonButtonFilter = $(".editoonButtonFilter");
    containerFilters = $(".containerFilters");
    containerFiltersEditoon = $(".containerFiltersEditoon");
    curveFlavorText = $(".curveFlavorText");
    sectionThanks = $(".sectionThanks");
    bananoBoxes = $(".bananoBoxes");
    alonePalmThanks = $(".alonePalmThanks");
    palmCloudThanks = $(".palmCloudThanks");
    flourThanks = $(".flourThanks");
    burger = $(".burger");
    cloudsContainer = $(".cloudsContainer");
    socialFixed = $(".socialFixed");

    cartBox = $("#cartBox");
    popUpProduct = $("#popUpProduct");
    backgroundBack = $("#backgroundBack");
    popUpContact = $("#popUpContact");
    grid = $("#grid");
    gridEditoon = $("#gridEditoon");
    siteHeader = $("#siteHeader");
    siteFooter = $("#siteFooter");

    sectionPage = [...document.querySelectorAll(".sectionPage")];

    newPopUp = $("#newPopUp");

    flavorsCont = $('.newFloatFavor');

    subMenuBtn = $(".horizontalBarLink.cat");
    menuButton = $(".contNewMenuPage");

    homeSlickTextA = $(".contFirstTextDescItemProducHeroSlick");
    homeSlickTextB = $(".contSecTextDescItemProducHeroSlick");
    homeSlickPricePrev = $(".priceOldProducts.pricePrevious");
    homeSlickPriceAct = $(".priceActProducts.bannerSlick");
    homeSlickBtnBuy = $(".btnAddtoCart.homeSlick");

    productsBuyFloatingPanel = $('.products-buy-floating-panel');
    headerProductTop = $('.contCatNewFilterProdPage');
    finishProductPanel = $('.contBtnAddToCartBannerProductSingle');

    contDropsProductPage = $('.contInfoAdiBannerProductSingle');


    whatsAppBtn = $(".whatsappBtn");
    arrowFlavorCont = $('.arrowOptionsItemCont');

    if(finishProductPanel.find('.finishProduct').hasClass('singleProduct')){
        AVAILABLE_BUY = true;
    }

}

function setListeners() {


    $(window).scroll(function () {
        // ----------------------------------------

        scrollValidations();


        if (screenWidth < 769) {
            if (window.scrollY >= document.body.offsetHeight - screenHeight * 1.7) {
                if (!socialFixed.hasClass("hide")) {
                    socialFixed.addClass("hide");
                }
            } else {
                if (socialFixed.hasClass("hide")) {
                    socialFixed.removeClass("hide");
                }
            }
        }

        // ---------------------------------------- //

        var scrollTop = $(".recipeSection").position();
        if (undefined == scrollTop) {
            return;
        }
        var windTop = $(window).scrollTop();
        //fix Angello......
        var sumTop = scrollTop.top - windTop;
        if (sumTop < 400) {
            $(".contOptionsPresentProduct").addClass("hidden");
            $("#newSign").addClass("hidden");
            if (whatsAppBtn.hasClass("hidden")) {
                whatsAppBtn.removeClass("hidden");
            }
        } else {
            if ($(".contOptionsPresentProduct").hasClass("hidden")) {
                $(".contOptionsPresentProduct").removeClass("hidden");
            }
            if ($("#newSign").hasClass("hidden")) {
                $("#newSign").removeClass("hidden");
            }
            if (!whatsAppBtn.hasClass("isEditoon")) {
                whatsAppBtn.addClass("hidden");
            }
        }
    });

    if (tabSearch.length > 0) {
        tabSearch.forEach((tab) => {
            tab.addEventListener("click", () => {
                if (tab.classList.contains("activeTab")) {
                    return;
                }
                //console.log("first");
                if (tab.classList.contains("blogTab")) {
                    outerContResult.classList.remove("productTab");
                    outerContResult.classList.add("blogTab");
                    outerContResultMobile.classList.remove("productTab");
                    outerContResultMobile.classList.add("blogTab");
                }
                if (tab.classList.contains("productTab")) {
                    outerContResult.classList.remove("blogTab");
                    outerContResult.classList.add("productTab");
                    outerContResultMobile.classList.remove("blogTab");
                    outerContResultMobile.classList.add("productTab");
                }
            });
        });
    }

    burger.click(function () {
        if (siteHeader.hasClass("active")) {
            siteHeader.removeClass("active");
        } else {
            siteHeader.addClass("active");
        }
    });

    setTimeout(() => {
        welcome.addClass("animate");
    }, 700);

    $(window).resize(function () {
        resize();
        closeAllDropsProductPage();
    });

    itemNav.click(function (e) {
        if ($(this).hasClass("cart")) {
            e.preventDefault();
            closeAllPopUps($(this));
            openCart();
        }
    });

    backgroundBack.click(function () {
        closeAllPopUps($(this));
    });

    closeCart.click(function () {
        closeAllPopUps($(this));
    });

    wingedProduct.click(function () {
        get_popup_content($(this));
        //openPopUpProduct();
    });

    closePopUpProduct.click(function () {
        closeAllPopUps($(this));
    });

    presentation.click(function () {
        if ($(this).hasClass("baseOption")) {
            let baseSelected = $(this).attr("data-base");
            changeFlavorsOption(baseSelected);
        }
    });

    closeContactPopUp.click(function () {
        popUpContact.removeClass("active");
    });

    btnContact.click(function () {
        closeAllPopUps($(this));
        openContact();
    });

    itemFilter.click(function () {
        var coordenadas = $(".sectionProducts").position().top;
        $("html, body").animate(
            {
                scrollTop: coordenadas - 100,
            },
            500,
        );
        if (!$(this).hasClass("active")) {
            let catSelected = $(this).attr("data-cat");
            if (catSelected == "*") {
                msnry.isotope({
                    filter: `*`,
                });
            } else {
                msnry.isotope({
                    filter: `.${catSelected}`,
                });
            }
            setTimeout(() => {
                resizeSquare();
            }, 100);
            itemFilter.removeClass("active");
            $(this).addClass("active");
            updateFilterCategories();
        }
    });

    itemFilterEditoon.click(function () {
        var coordenadas = $(".sectionProducts").position().top;
        $("html, body").animate(
            {
                scrollTop: coordenadas - 100,
            },
            500,
        );
        if (!$(this).hasClass("active")) {
            let catSelected = $(this).attr("data-cat");
            if (catSelected == "*") {
                msnryPar.isotope({
                    filter: `*`,
                });
            } else {
                msnryPar.isotope({
                    filter: `.${catSelected}`,
                });
            }
            setTimeout(() => {
                resizeSquare();
            }, 100);
            itemFilterEditoon.removeClass("active");
            $(this).addClass("active");
            updateFilterCategoriesEditoon();
        }

        // title editoon

        let thinTitle = $(this).data("thin-title") || "";
        let boldTitle = $(this).data("bold-title") || "";
        let titleContainer = $(".editoonCategoryTitleContainer");
        let titleThin = $(".editoonMainTitleThin");
        let titleBold = $(".editoonMainTitleBold");

        titleThin.text(thinTitle);
        titleBold.text(boldTitle);

        thinTitle ? titleThin.show() : titleThin.hide();
        boldTitle ? titleBold.show() : titleBold.hide();

        if (thinTitle || boldTitle) {
            titleContainer.addClass("active");
        } else {
            titleContainer.removeClass("active");
        }

        //imagenes

        let iconsGroup = $(this).data("icons-group") || "";
        let iconsGroupMobile = $(this).data("icons-group-mobile") || "";
        let tableImage = $(this).data("table-image") || "";
        let tableImageMobile = $(this).data("table-image-mobile") || "";

        let iconsGroupImg = $(".editoonIconsGroup");
        let tableImg = $(".editoonCategoryTable");

        var screenWidth = $(window).width();

        if (iconsGroup) {
            if (screenWidth > 768 || iconsGroupMobile == "") {
                iconsGroupImg.attr("src", iconsGroup).addClass("active");
            } else {
                iconsGroupImg.attr("src", iconsGroupMobile).addClass("active");
            }
        } else {
            iconsGroupImg.removeClass("active");
        }

        if (tableImage) {
            if (screenWidth > 768 || tableImageMobile == "") {
                tableImg.attr("src", tableImage).addClass("active");
            } else {
                tableImg.attr("src", tableImageMobile).addClass("active");
            }
        } else {
            tableImg.removeClass("active");
        }
    });

    if (currSite == "prd" || currSite == "stg") {
        // The production site handles product-bubble cart actions separately.
    } else {
        $(".productBox").on("click", function () {
            var itemIdProdDist = $(this).attr("id");
            //console.log(itemIdProdDist);
            fillEditoonProductSingle(itemIdProdDist);
            $("#editoonProductSingle").fadeIn().addClass("show");
        });
    }

    $("#closePopupDistriProd").on("click", function () {
        $("#editoonProductSingle").fadeOut().removeClass("show");
    });

    setUpFeaturesProduct();

    if (bodyJq.hasClass("zp") && window.scrollY >= 20) {
        //bodyJq.removeClass("zp");
        //bodyJq.addClass("prodBgBack");
    }

    $(".contItemsSuggest").slick({
        infinite: false,
        slidesToShow: 1.5,
        slidesToScroll: 1,
        responsive: [
            {
                breakpoint: 512,
                settings: {
                    slidesToShow: 1.1,
                    slidesToScroll: 1,
                },
            },
        ],
    });


    $(".slickSliderRelatedProd")
    .slick({
        slidesToShow: 4,
        slidesToScroll: 4,
        infinite: true,
        dots: false,
        arrows: true,
        responsive: [
            {
                breakpoint: 1201,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                },
            },
            {
                breakpoint: 769,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                },
            },
            {
                breakpoint: 512,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                },
            },
        ],
    });

    $(".slick-category-home").slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
        arrows: true,
        responsive: [
            {
                breakpoint: 1201,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                },
            },
            {
                breakpoint: 769,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                },
            },
        ],
    });

    $(".wCbannerSlickCont")
    .on('init', function(event, slick){

        const $current = $(slick.$slides[0]);
        const contData = $current.find('.conImgItemProducHeroSlicK');

        homeSlickTextA.text(contData.attr('data-firstText'));
        homeSlickTextB.text(contData.attr('data-secText'));
        homeSlickPricePrev.text(contData.attr('data-pricePrev'));
        homeSlickPriceAct.text(contData.attr('data-priceAct'));
        homeSlickBtnBuy.attr('data-pid',contData.attr('data-pid'))
    })
    .on('beforeChange', function(event, slick, currentSlide, nextSlide){

        const $current = $(slick.$slides[nextSlide]);
        const contData = $current.find('.conImgItemProducHeroSlicK');

        homeSlickTextA.text(contData.attr('data-firstText'));
        homeSlickTextB.text(contData.attr('data-secText'));
        homeSlickPricePrev.text(contData.attr('data-pricePrev'));
        homeSlickPriceAct.text(contData.attr('data-priceAct'));
        homeSlickBtnBuy.attr('data-pid',contData.attr('data-pid'))

    })
    .slick({
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots:true,
        arrow: false,
        fade: true,
        cssEase: 'linear',

        responsive: [
            {
                breakpoint: 512,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: true,
                    arrows: false,
                },
            },
        ],
    });

    detailSlickCont.slick({
        adaptiveHeight: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots:true,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        fade: true,
        cssEase: 'linear'
    });

    $(".itemNav.search .innerCloud").click(function () {
        if ($(".itemNav.search").hasClass("active")) {
            closeAllPopUps($(this));
            $(".itemNav.search").removeClass("active");
            $(".innerContResult").html("");
            $(".innerContResultBlog").html("");
            $(".buttonSeeAllCont .btn").removeAttr("href");
            $("#searchInput").val("");
            $(".outerContResult").removeClass("active");
        } else {
            $(".itemNav.search").addClass("active");
        }
    });
    $(".itemNav.search .searchIcon").click(function () {
        if ($(".itemNav.search").hasClass("active")) {
            closeAllPopUps($(this));
            $(".itemNav.search").removeClass("active");
            $(".innerContResult").html("");
            $(".buttonSeeAllCont .btn").removeAttr("href");
            $(".innerContResultBlog").html("");
            $("#searchInput").val("");
            $(".outerContResult").removeClass("active");
        } else {
            $(".itemNav.search").addClass("active");
        }
    });

    $(".plusCountProductsPage").click(function () {
        var dataId = $(this).attr("data-id");
        var valueCount = $("#countProductId_" + dataId).val();
        var dataprodID = $(this).attr("data-pid");
        var parentInfo = $("#contAddParent_" + dataprodID + " .contInnerProductPage");
        var fullName = parentInfo.data("namefull");
        var fullIDs = parentInfo.data("related");
        if (!add_remove_product_from_cart("add", dataprodID, 1, fullName, fullIDs)) {
            return;
        }
        valueCount++;
        $("#countProductId_" + dataId).val(valueCount);
        call_tooltip_added_to_cart($(this));
    });
    $(".minusCountProductsPage").click(function () {
        var dataId = $(this).attr("data-id");
        var valueCount = $("#countProductId_" + dataId).val();
        var dataprodID = $(this).attr("data-pid");
        var parentInfo = $("#contAddParent_" + dataprodID + " .contInnerProductPage");
        var fullName = parentInfo.data("namefull");
        var fullIDs = parentInfo.data("related");
        if (!add_remove_product_from_cart("remove", dataprodID, 1, fullName, fullIDs)) {
            return;
        }
        valueCount--;
        if (valueCount < 1 && $(this).parent().parent().hasClass("active")) {
            $(this).parent().parent().removeClass("active");
        }
        $("#countProductId_" + dataId).val(valueCount);
        call_tooltip_added_to_cart($(this));
    });

    listenersCartSugested();

    // Cards Events

    productCardEventsListener();


    $(".searchMoblielist").click(function () {
        if ($(".contPopUpSearchMobile").hasClass("active")) {
            closeMobileSearchPopup();
            return;
        }
        closeAllPopUps($(this));
        $(".contPopUpSearchMobile").addClass("active");
        $("html, body").addClass("searchMobileOpen");
        if (siteHeader.hasClass("active")) {
            siteHeader.removeClass("active");
        }
    });

    $(".closePopUpSearchMobile").click(function () {
        closeMobileSearchPopup();
    });

    $(".contInnerPopUpSearchMobile").click(function (event) {
        if (event.target === this) closeMobileSearchPopup();
    });

    $(document).on("keydown", function (event) {
        if (event.key === "Escape") closeMobileSearchPopup();
    });

    $(".selectItemImageFlavor").hover(
        function () {
            var dataId = $(this).attr("data-id");
            var dataHov = $(this).attr("data-hover");
            var dataHovEdit = $(this).attr("data-edit");
            if ($(this).hasClass("selected")) {
                $(this).css("background-image", "url(" + dataHovEdit + ")");
                $("#flavorSelect_" + dataId + " .bigTextSelectItem").css("opacity", "1");
                $("#flavorSelect_" + dataId + " .smallTextSelectItem").css("display", "none");
                var dataNomProd = "Editar " + $(this).attr("data-nameprod");
                $("#flavorSelect_" + dataId + " .bigTextSelectItem").html(dataNomProd);

                //        if ($(this).hasClass("base")) {
                //          $("#flavorSelect_" + dataId + " .bigTextSelectItem").html(
                //            "Editar Base"
                //          );
                //        } else {
                //          $("#flavorSelect_" + dataId + " .bigTextSelectItem").html(
                //            "Editar Mezcla"
                //          );
                //        }
            } else {
                $(this).css("background-image", "url(" + dataHov + ")");
            }
        },
        function () {
            var dataImg = $(this).attr("data-img");
            var dataId = $(this).attr("data-id");
            $(this).css("background-image", "url(" + dataImg + ")");
            if ($(this).hasClass("selected")) {
                if ($(this).hasClass("base")) {
                    $("#flavorSelect_" + dataId + " .bigTextSelectItem").css("opacity", "0");
                } else {
                    $("#flavorSelect_" + dataId + " .bigTextSelectItem").css("opacity", "0");
                    $("#flavorSelect_" + dataId + " .smallTextSelectItem").css("display", "block");
                }
            }
        },
    );

    $(".bgPopUpNutrition").click(function () {
        if ($(".popUpNutritionTable").hasClass("active")) {
            $(".popUpNutritionTable").removeClass("active");
        }
    });
    $(".itemNutrition").click(function () {
        if (!$(this).hasClass("disable")) {
            var itemNutrition = $(this).attr("id");
            $(".popUpNutritionTable").addClass("active");
            fillPopUpNutrition(itemNutrition);
        }
    });
    $(".selectItemImageFlavor").click(function () {

        const ALL_CONTAINER_FLAVOR = $(".contFlavor");

        if ($(this).hasClass("open")) {

            ALL_CONTAINER_FLAVOR.css({ opacity: "0" , 'z-index': 0 , 'pointer-events': 'none'});

            $(this).removeClass("open");

            flavorsCont.removeClass('active');
            flavorsCont.css({height: 0});

        } else {

            const DATA_ID = $(this).data('id');
            const FLAVOR_TO_OPEN  = flavorsCont.find('.contFlavor[data-num-flavor="' + DATA_ID + '"]');
            const ARROW_TO_MOVE = FLAVOR_TO_OPEN.find('.arrowForm');

            ARROW_TO_MOVE.css('left' , `${ $(this).offset().left }px`)

            const FLAVOR_HEIGHT = FLAVOR_TO_OPEN.innerHeight();

            $(".selectItemImageFlavor").removeClass("open");

            ALL_CONTAINER_FLAVOR.css({ opacity: "0" , 'z-index': 0 , 'pointer-events': 'none'});

            FLAVOR_TO_OPEN.css({ opacity: "1" , 'z-index': 2 , 'pointer-events' : 'auto'});

            flavorsCont.addClass('active');
            flavorsCont.css({height: `${FLAVOR_HEIGHT}px`});

            $(this).addClass("open");
        }
    });

    $(".tabSearch.blogTab, .innerContResultBlog, .innerContResultBlogMobile").remove();

    $("#searchInput").on("input", function () {
        searchProducts($(this).val(), "desk");
    });
    $("#searchInputMobile").on("input", function () {
        searchProducts($(this).val(), "mov");
    });
    $(".closePupUpNutritionalTable").click(function () {
        if ($(".popUpNutritionTable").hasClass("active")) {
            $(".popUpNutritionTable").removeClass("active");
        }
    });

    $(".itemOptionFlavor").click(function () {

        var data = [];
        var dataImgSelect = $(this).attr("data-select");
        var dataId = parseInt($(this).attr("data-id"));
        var dataRelated = $(this).attr("data-related");
        var dataProduct = $(this).attr("data-product");
        const dataName = ($(this).attr("data-name"));

        var dataIframe = $(this).attr("data-iframe");
        var dataImgIframe = $(this).attr("data-imgIframe");
        $(".contHiddenProductsFlavor").attr("data-iframe-" + dataId, dataImgIframe);
        $(".contHiddenProductsFlavor").attr("data-related-" + dataId, dataRelated);
        $(".contHiddenProductsFlavor").attr("data-gallery-" + dataId, dataRelated);

        var dataCont = parseInt(dataId) + 1;
        $("#flavorSelect_" + dataId).css("background-image", "url(" + dataImgSelect + ")");
        $("#flavorSelect_" + dataId).addClass("selected");
        $("#flavorSelect_" + dataId).attr("data-img", dataImgSelect);
        $(".flavor_" + dataCont).css("display", "block");
        if ($(this).hasClass("base")) {
            $("#flavorSelect_" + dataId + " .smallTextSelectItem").html("");
        } else {
            $("#flavorSelect_" + dataId + " .smallTextSelectItem").html("");
        }

        $(".contHiddenProductsFlavor").attr("data-" + dataId, dataRelated);
        var dataIdCurr = dataId++;
        dataIdCurr++;
        if ($(".flavor_" + dataIdCurr).length > 0) {

            if(flavorsCont.find(`.contFlavor[data-num-flavor="${dataIdCurr}"] .contOptionsItemFlavor`).children().length < 2 ){
                // select next item if only have 1 flavor
                $(".itemOptionFlavor_" + dataIdCurr + "_0").click();
            }
        }

        if ($(".selectItemImageFlavor").length < dataCont) {
            AVAILABLE_BUY = true;
            $(".finishProduct").addClass('active');
            $(".finishProduct").find('#addToCartElement').html('Agregar al carrito');
        }
        var contFlavor = 1;
        $(".contItemFlavor").each(function () {
            data.push($(".contHiddenProductsFlavor").attr("data-" + contFlavor));
            contFlavor++;
        });
        var idSettFlavor = $(".contHiddenProductsFlavor").attr("data-id");
        var type = $(".contHiddenProductsFlavor").attr("data-type");
        var dataItems = [];
        var idsItems = [];
        var validate = [];
        var dataComplete = "";
        //console.log(dataIframe);

        if (dataIframe != "") {
            var contFlavorIframe = 1;
            $(".contItemFlavor").each(function () {
                if (
                    $(".contHiddenProductsFlavor").attr("data-iframe-" + contFlavorIframe) != "" ||
                    $(".contHiddenProductsFlavor").attr("data-gallery-" + contFlavorIframe) != ""
                ) {
                    dataItems.push(
                        $(".contHiddenProductsFlavor").attr("data-iframe-" + contFlavorIframe),
                    );
                    idsItems.push(
                        $(".contHiddenProductsFlavor").attr("data-related-" + contFlavorIframe),
                    );
                    validate.push(false);
                }
                contFlavorIframe++;
            });

            //      if ($(".contHiddenProductsFlavor").attr("data-iframe-1") != "") {
            //        dataItems.push($(".contHiddenProductsFlavor").attr("data-iframe-1"));
            //        idsItems.push($(".contHiddenProductsFlavor").attr("data-related-1"));
            //        validate.push(false);
            //      }
            //      if ($(".contHiddenProductsFlavor").attr("data-iframe-2") != "") {
            //        dataItems.push($(".contHiddenProductsFlavor").attr("data-iframe-2"));
            //        idsItems.push($(".contHiddenProductsFlavor").attr("data-related-2"));
            //        validate.push(false);
            //      }
            //      if ($(".contHiddenProductsFlavor").attr("data-iframe-3") != "") {
            //        dataItems.push($(".contHiddenProductsFlavor").attr("data-iframe-3"));
            //        idsItems.push($(".contHiddenProductsFlavor").attr("data-related-3"));
            //        validate.push(false);
            //      }
            //        if ($(".contHiddenProductsFlavor").attr("data-iframe-4") != "") {
            //        dataItems.push($(".contHiddenProductsFlavor").attr("data-iframe-4"));
            //        idsItems.push($(".contHiddenProductsFlavor").attr("data-related-4"));
            //        validate.push(false);
            //      }
            //console.log(idsItems);
            getImageItemsProducts(dataIframe, idsItems);
            enableCombo(dataIframe, dataItems, validate);

            //            changeImageFlavorProducts(data, idSettFlavor, type, dataProduct);
        } else {
            if ($(".optionSelectClass").length < 4) {
                //console.log(data);
                changeImageFlavorProducts(data, idSettFlavor, type, dataProduct);
            }
            //console.log("no entra ");
        }

        $(this).parent().css({ opacity: "", height: "" });

        flavorsCont.css({ height: "0"});
        flavorsCont.removeClass('active');
        $("#flavorSelect_" + (dataId - 1)).removeClass("open");

        if( $(this).attr("data-is-extra") == false || $(this).attr("data-is-extra") == undefined ){
            productSelectedObj[dataId - 1] = {name : dataName ,prodId : dataRelated };
        }

        updateComboDropsProductSingle(productSelectedObj);
    });

    $(".contFullscreen").click(function () {
        if ($(this).hasClass("iframeFlavor")) {
            $(".btnOpenPopupIframeFlavor").click();
        } else {
            $(".contIframe").addClass("animate");
            setTimeout(function () {
                $(".contIframe").addClass("fullscreenIframe");
            }, 200);
            $("#siteHeader").addClass("fullscreenIframe");
            $(".contOptionsPresentProduct").addClass("fullscreenIframe");
            var color = $(this).attr("data-color");
            $(".contIframe").css("background-color", color);
            disableScroll(true);
            //        setDistances ( distance, distanceMin, distanceMax);

            detailSlickCont.removeClass('active');
            $(".contIframe").addClass('active');

            if(!iframeIsReady){
                initIframeModels();
            }

            setTimeout(function () {

                let wCont = $("#iframeProduct_ID").width();
                let hCont = $("#iframeProduct_ID").height();
                //console.log('wCont');
                //console.log(wCont);
                //console.log(hCont);
                setCanvasFs(true, wCont, hCont);
                // setDistances(6.3, 3.5, 6.3);
            }, 1000);
        }
    });

    $(".closeFullscreen").click(function () {
        if ($(".contIframe").hasClass("fullscreenIframe")) {
            $(".contIframe").removeClass("fullscreenIframe");
            setTimeout(function () {
                $(".contIframe").removeClass("animate");
            }, 200);
        }
        if ($(".contOptionsPresentProduct").hasClass("fullscreenIframe")) {
            $(".contOptionsPresentProduct").removeClass("fullscreenIframe");
        }
        if ($("#siteHeader").hasClass("fullscreenIframe")) {
            $("#siteHeader").removeClass("fullscreenIframe");
        }
        $(".contIframe").css("background-color", "transparent");

        $(".contIframe").removeClass('active');
        detailSlickCont.addClass('active');
        detailSlickCont.slick('refresh');

        disableScroll(false);
        setCanvasFs(false);
    });

    //    ini Chavi090724
    $("#btnsend").click(function () {
        if ($(".textUserInfo").hasClass("active")) {
            $(".textUserInfo").removeClass("active");
        }
        if ($(".textPsswdrInfo").hasClass("active")) {
            $(".textPsswdrInfo").removeClass("active");
        }
        if ($(".textPsswdrInfoFailed").hasClass("failed")) {
            $(".textPsswdrInfoFailed").removeClass("failed");
        }
        if ($("#nameIDDist").val() != "" && $("#psswrIDDist").val() != "") {
            $("#ditsFormId").submit();
        } else {
            if ($("#nameIDDist").val() == "") {
                $(".textUserInfo").addClass("active");
                $("#nameIDDist").addClass("active");
            }
            if ($("#psswrIDDist").val() == "") {
                $(".textPsswdrInfo").addClass("active");
                $("#psswrIDDist").addClass("active");
            }
            setTimeout(function () {
                if ($(".textUserInfo").hasClass("active")) {
                    $(".textUserInfo").removeClass("active");
                }
                if ($(".textPsswdrInfo").hasClass("active")) {
                    $(".textPsswdrInfo").removeClass("active");
                }
                if ($(".textPsswdrInfoFailed").hasClass("failed")) {
                    $(".textPsswdrInfoFailed").removeClass("failed");
                }
                if ($("#nameIDDist").hasClass("active")) {
                    $("#nameIDDist").removeClass("active");
                }
                if ($("#psswrIDDist").hasClass("active")) {
                    $("#psswrIDDist").removeClass("active");
                }
            }, 3000);
        }
    });
    $(".distPlus").click(function () {
        var dataId = $(this).attr("data-pid");
        var valueCount = $("#countProductIdDis_" + dataId).val();
        valueCount++;
        $("#countProductIdDis_" + dataId).val(valueCount);

        var fullName = "";
        var fullIDs = "";

        var currVal = $("#subTotalCartDistProd").attr("data-cant");
        var valueCountUniDistProd = $("#priceUnitDistProd_" + dataId).attr("data-price");
        var changeTotalDisProd = parseInt(currVal) + parseInt(valueCountUniDistProd);
        $("#subTotalCartDistProd").attr("data-cant", changeTotalDisProd);
        /*
        const formatter = new Intl.NumberFormat('es-CO', {
            currency: 'COP',
            decimal: ',',
            style: 'currency',
            value: "$",
            maximumFractionDigits: 0
        });
        */
        //        $('#subTotalCartDistProd .subTotalCartPrice').html(formatter.format(parseInt(changeTotalDisProd)).replaceAll('.',','));

        var subTotalUnitDistProd = parseInt(valueCountUniDistProd) * parseInt(valueCount);

        $("#contSiubTotalUnitDistProd_" + dataId).html(
            formatter.format(parseInt(subTotalUnitDistProd)).replaceAll(".", ","),
        );

        call_tooltip_added_to_cart($(this));
        add_remove_product_from_cart("add", dataId, 1, fullName, fullIDs);
    });
    $(".distMinus").click(function () {
        var dataId = $(this).attr("data-pid");
        var valueCount = $("#countProductIdDis_" + dataId).val();
        valueCount--;
        var fullName = "";
        var fullIDs = "";
        if (valueCount >= 0) {
            $("#countProductIdDis_" + dataId).val(valueCount);
            var currVal = $("#subTotalCartDistProd").attr("data-cant");
            var valueCountUniDistProd = $("#priceUnitDistProd_" + dataId).attr("data-price");
            var changeTotalDisProd = parseInt(currVal) - parseInt(valueCountUniDistProd);
            $("#subTotalCartDistProd").attr("data-cant", changeTotalDisProd);
            /*
              const formatter = new Intl.NumberFormat('es-CO', {
                currency: 'COP',
                decimal: ',',
                style: 'currency',
                value: "$",
                maximumFractionDigits: 0
            });
            */
            //            $('#subTotalCartDistProd .subTotalCartPrice').html(formatter.format(parseInt(changeTotalDisProd)).replaceAll('.',','));

            var subTotalUnitDistProd = parseInt(valueCountUniDistProd) * parseInt(valueCount);

            $("#contSiubTotalUnitDistProd_" + dataId).html(
                formatter.format(parseInt(subTotalUnitDistProd)).replaceAll(".", ","),
            );
        }
        call_tooltip_added_to_cart($(this));
        add_remove_product_from_cart("remove", dataId, 1, fullName, fullIDs);
    });
    $(".distTotalQuanity").bind("change", function () {
        var dataId = $(this).attr("data-pid");
        var valueCurr = $(this).attr("data-valuecurr");
        var valueCount = $(this).val();
        $("#countProductIdDis_" + dataId).val(valueCount);
        var fullName = "";
        var fullIDs = "";
        var diff = 0;
        if (!valueCount != "") {
            $(this).val(0);
        }
        call_tooltip_added_to_cart($(this));
        if (valueCurr > valueCount) {
            diff = valueCount > 0 ? valueCurr - valueCount : 0;
            //console.log("restar del carrito " + diff);
            add_remove_product_from_cart("remove", dataId, diff, fullName, fullIDs);
        } else {
            diff = valueCount - valueCurr;
            if (diff > 0) {
                //console.log("Sumar al carrito " + diff);
                add_remove_product_from_cart("add", dataId, diff, fullName, fullIDs);
            }
        }
    });
    $(".distCategoryItem").click(function () {
        var catFilterDist = $(this).attr("data-id");
        $(".distLabelDropdown").html($(this).html());
        //console.log(catFilterDist);
        $(".contRowDistProducts").each(function () {
            var contIDDist = $(this).attr("id");
            if (catFilterDist != "*") {
                if ($(this).hasClass(catFilterDist)) {
                    if ($(this).hasClass("hide")) {
                        $(this).removeClass("hide");
                    }
                    $("#" + contIDDist).height(
                        $("#" + contIDDist + " .rowDistProducts").height() + 40,
                    );
                } else {
                    $(this).addClass("hide");
                    $("#" + contIDDist).height(0);
                }
            } else {
                $(".contRowDistProducts").height(
                    $("#" + contIDDist + " .rowDistProducts").height() + 40,
                );
            }
        });
    });
    $("#distInputtextSearch").on("keyup", function () {
        var textIdSearch = $(this).val().toLowerCase();
        $(".contRowDistProducts").each(function () {
            var contIDDist = $(this).attr("id");
            if (textIdSearch != "") {
                $("#" + contIDDist).height(0);
                var stringSearch = $("#" + contIDDist).attr("data-search");
                if (stringSearch.indexOf(textIdSearch) > -1) {
                    $("#" + contIDDist).height(
                        $("#" + contIDDist + " .rowDistProducts").height() + 40,
                    );
                }
            } else {
                $(".contRowDistProducts").height(
                    $("#" + contIDDist + " .rowDistProducts").height() + 40,
                );
            }
        });
    });
    $(".distSearchLens").click(function () {
        $("#distInputtextSearch").trigger("focus");
        var txtBox = document.getElementById("distInputtextSearch");
        txtBox.focus();
        //        $('#distInputtextSearch').focus();
    });
    $(".distOpenDetails").click(function () {
        var idContDistProd = $(this).parent().attr("id");
        fillPopUpDistriProd(idContDistProd);
    });
    $(".distConfirmOrder").click(function () {
        openCart();
    });

    $(".selectStoreDistProd").click(function () {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
            $(".contSelectOptDistProd").height(0);
        } else {
            $(this).addClass("active");
            $(".contSelectOptDistProd").height($(".optSelectDistProd").length * 45 + 20);
        }
    });
    /*
        $(".optSelectDistProd").click(function () {
            if (!$(".nameShippingDist").hasClass("active")) {
            $("#ship-to-different-address-checkbox").click();
            }
            $(".nameShippingDist").addClass("active");
            $(".textSelectDistProd").html($(this).attr("data-name"));
        });
    */
    $(".distUserIdForm input").each(function () {
        $(this).attr("readonly", "readonly");
        //        $(this).attr();
    });
    $(".distUserIdForm select").each(function () {
        if (!$(this).hasClass("tiendaChoose")) {
            //$(this).attr('disabled', 'disabled');
            $(this).css("pointer-events", "none");
            $(this).attr("readonly", "readonly");
        }
    });

    $(".addStore").click(function () {
        $("#distStoreID").val("");
        $("#groupEditStoreInputsPopDeliverID").html("");
    });

    $(".contItemFlavor.optionSelectClass").click(function () {
        $("#newSign").animate({ opacity: 0, bottom: 0 }, 1000, function () {
            $("#newSign").css("display", "none");
        });
    });
    $(".contItemFlavor.optionSelectClass").hover(function () {
        $("#newSign").animate({ opacity: 0, bottom: 0 }, 1000, function () {
            $("#newSign").css("display", "none");
        });
    });
    $(".btnPopUpConfirmation").click(function () {
        location.reload();
    });
    $(".deleteStoreForm").click(function () {
        $(".popUpConfirmationDelete").addClass("active");
    });
    /*
    SE PASÓ A distributor.js
    $(".btnPopUpDelete").click(function () {
        fetchStoreDelete();
    });
    */
        $(".outerItemProfile").click(function () {
            $(".outerItemProfile").removeClass("select");
            $(this).addClass("select");
            $(".porfileUserAvatar").css({
                "background-image": "url(" + $(this).attr("data-img") + ")",
            });
            $(".btnPopUpConfAvatar").attr("data-id", $(this).attr("data-id"));
        });
        $(".editAvatarProfile").click(function () {
            $(".popUpProfimeImage").addClass("open");
        });
        $(".btnPopUpCancelAvatar").click(function () {
            $(".popUpProfimeImage").removeClass("open");
            $(".porfileUserAvatar").css({
                "background-image": "url(" + $(".porfileUserAvatar").attr("data-img") + ")",
            });
        });
        $(".iconInfoCupo").click(function () {
            $(".popUpInfoCupo").addClass("active");
        });
        $(".btnPopUpInfoCupo").click(function () {
            $(".popUpInfoCupo").removeClass("active");
        });
        $(".userLog").click(function () {
            if ($(this).hasClass("active")) {
                $(this).removeClass("active");
            } else {
                $(this).addClass("active");
            }
        });

        //    fin Chavi090724

        //    init PopUpFlovers
        $(".nameProductIframeFlavor").click(function () {
            if ($(this).parent().hasClass("active")) {
                $(this).parent().removeClass("active");
                $(this).parent().height("");
            } else {
                if ($(".itemIframeFlavor").hasClass("active")) {
                    $(".itemIframeFlavor").removeClass("active");
                    $(".itemIframeFlavor").height("");
                }
                $(this).parent().addClass("active");
                var IdparentFlavorIframe = $(this).parent().attr("id");
                screenWidth = $(window).width();
                if (screenWidth > 769) {
                    if ($(this).hasClass("isInfoText")) {
                        $(this)
                            .parent()
                            .height(
                                $("#" + IdparentFlavorIframe + " .itemProductIframeFlavor").length *
                                    142 +
                                    66,
                            );
                    } else {
                        $(this)
                            .parent()
                            .height(
                                $("#" + IdparentFlavorIframe + " .itemProductIframeFlavor").length *
                                    142 +
                                    50,
                            );
                    }
                } else {
                    if ($(this).hasClass("isInfoText")) {
                        $(this)
                            .parent()
                            .height(
                                $("#" + IdparentFlavorIframe + " .itemProductIframeFlavor").length *
                                    126 +
                                    66,
                            );
                    } else {
                        $(this)
                            .parent()
                            .height(
                                $("#" + IdparentFlavorIframe + " .itemProductIframeFlavor").length *
                                    126 +
                                    50,
                            );
                    }
                }
            }
        });
        $(".btnOpenPopupIframeFlavor").off();
        $(".btnOpenPopupIframeFlavor").click(function () {
            $(".contPopUpIframeFlavors").addClass("active");
            $(".contIframe").addClass("animate");
            setTimeout(function () {
                $(".contIframe").addClass("fullscreenIframeFlavor");
            }, 200);
            setTimeout(function () {
                $(".contPopUpIframeFlavors").addClass("animate");
            }, 500);
            $("#siteHeader").addClass("fullscreenIframe");
            $(".contOptionsPresentProduct").addClass("fullscreenIframe");
            var color = $(this).attr("data-color");
            $(".contIframe").css("background-color", color);
            setTimeout(function () {
                openBox(true);
                if ($(".hiddenCharms").length > 0) {
                    $(".hiddenCharms .checkItemFlavorsExtra").each(function () {
                        if (!$(this).is(":checked")) {
                            $(this).click();
                        }
                    });
                }
            }, 500);
            //        disableScroll(true);
        });
        $(".btnClosePopupIframeFlavor").off();
        $(".btnClosePopupIframeFlavor").click(function () {
            if ($(".contMaskMobilePopupIframe").hasClass("hidden")) {
                $(".contMaskMobilePopupIframe").removeClass("hidden");
            }
            if ($(".contPopUpIframeFlavors").hasClass("animate")) {
                $(".contPopUpIframeFlavors").removeClass("animate");
            }
            $("#app-frame").width("99%");
            setTimeout(function () {
                if ($(".contPopUpIframeFlavors").hasClass("active")) {
                    $(".contPopUpIframeFlavors").removeClass("active");
                }
                if ($(".contIframe").hasClass("fullscreenIframeFlavor")) {
                    $(".contIframe").removeClass("fullscreenIframeFlavor");
                    setTimeout(function () {
                        $(".contIframe").removeClass("animate");
                    }, 200);
                }
                if ($(".contOptionsPresentProduct").hasClass("fullscreenIframe")) {
                    $(".contOptionsPresentProduct").removeClass("fullscreenIframe");
                }
                if ($("#siteHeader").hasClass("fullscreenIframe")) {
                    $("#siteHeader").removeClass("fullscreenIframe");
                }
                $(".contIframe").css("background-color", "transparent");
                $("html, body").scrollTop(0);

                openBox(false);
                if ($(".contOpenPopUp").hasClass("open")) {
                    $(".contOpenPopUp").removeClass("open");
                }
            }, 500);
            setTimeout(function () {
                $("#app-frame").width("100%");
                //console.log('change width');
            }, 1000);
            //        disableScroll(false);
        });
        $(".contOpenPopUp").click(function () {
            if ($(this).hasClass("open")) {
                openBox(false);
                $(this).removeClass("open");
            } else {
                openBox(true);
                $(this).addClass("open");
            }
        });
        $(".contBtnShowDetailsItemProductIframeFlavor").click(function () {
            var itemNutrition = $(this).attr("id");
            $(".popUpNutritionTable").addClass("active");
            fillPopUpNutrition(itemNutrition);
        });

        $(".checkItemFlavorsExtra").on("change", function () {
            validateProdCharm();
        });
        $(".contMaskMobilePopupIframe").click(function () {
            $(".btnOpenPopupIframeFlavor").click();
            $(this).addClass("hidden");
        });
        /*
        $('.btnAddCode').click(function(){
            tooltipCodeProduct();
        });
    */
    $(".closeTooltipInfo").click(function () {
        closeTooltipCodeProduct();
    });
    $(".closeGalleryFullScreen").click(function () {
        if ($("#galleryFullScreen").hasClass("active")) {
            $("#galleryFullScreen").removeClass("active");
            $(".contInnergalleryFullScreen").slick("unslick");
        }
    });
    // $('#videoScreen').click(function(){
    //   if($(this).hasClass('inPause')){
    //       this.play();
    //     $(this).removeClass('inPause');
    //   }
    // });

    $(window).on("scroll", function () {
        let scrollTop = $(window).scrollTop();
        let windowHeight = $(window).height();
        if ($(".atlatisWaveBottom").length > 0) {
            $(".atlatisWaveBottom").each(function () {
                let elementoTop = $(this).offset().top;
                if (scrollTop >= elementoTop) {
                    if (!$(".containerHeader").hasClass("headerBubble")) {
                        $(".containerHeader").css("opacity", 0);
                        $(".containerHeader").animate({ opacity: 1 }, 400);
                    }
                    $(".containerHeader").addClass("headerBubble");
                } else {
                    if ($(".containerHeader").hasClass("headerBubble")) {
                        $(".containerHeader").css("opacity", 0);
                        $(".containerHeader").animate({ opacity: 1 }, 400);
                    }
                    $(".containerHeader").removeClass("headerBubble");
                }
            });
        }


        if (screenWidth > 512) {
            if($('.sectionHeroOats').length > 0){
                if (screenWidth > 991) {
                    const parallaxSpeed = 0.8; // entre 0 y 1 (menos = más lento)
    
                    $(".bannerParallax").css({
                        transform: `translateY(${scrollTop * parallaxSpeed}px)`,
                    });
                }
            }else{
                const parallaxSpeed = 0.8; // entre 0 y 1 (menos = más lento)
    
                $(".bannerParallax").css({
                    transform: `translateY(${scrollTop * parallaxSpeed}px)`,
                });
            }
        }
    });

    /*
    $('.btnGotoCombo').click(function(){
      var section = $(this).attr('data-section');
      scrollGoTo(section);
    });
    */

    // $('.contItemMove')
    animateAtlantis();

    /*
    $('.contOpenPopUp').click(function(){
      gallery_calendar();
    });
    */

    $(".closeGalleryCalendarIframe").click(function () {
        if ($(".detailProduct").hasClass("openPop")) {
            $(".detailProduct").removeClass("openPop");
            if ($(".conItemGalleryCalendar").length > 0) {
                set_box_active(curBoxActive, false);
                //openBox(false);
                //$('.contInnerGalleryCalendarIframe').slick('unslick');
            }
        }
    });

    $(".contNameItemListProductInner").click(function () {
        if ($(this).hasClass("open")) {
            $(this).removeClass("open");
            var dataIdHiddenList = $(this).attr("data-id");
            $("#itemListHidden_" + dataIdHiddenList).height(40);
        } else {
            $(".contNameItemListProductInner").removeClass("open");
            $(".itemListProductInner").height(40);
            $(this).addClass("open");
            var dataIdHiddenList = $(this).attr("data-id");
            var heightContHiddenList = $(
                "#itemListHidden_" + dataIdHiddenList + " .contInnerInfoHidden",
            ).height();
            $("#itemListHidden_" + dataIdHiddenList).height(heightContHiddenList + 70);
        }
    });

    subMenuBtn.click(function () {
        if ($(this).hasClass("active")) {
            return;
        }

        closeAllPopUps($(this));
        $(this).addClass("active");
        menuButton.addClass("active");
        backgroundBack.addClass("active");
    });

    $(".logoBtnNewMenuPage").click(function (e) {
        e.stopPropagation();
        closeAllPopUps($(this));
        menuButton.addClass("active");
        backgroundBack.addClass("active");
    });

    $(".closeNewMenu").click(function (e) {
        e.stopPropagation();
        subMenuBtn.removeClass("active");
        menuButton.removeClass("active");
        backgroundBack.removeClass("active");
    });

    $(".contNameItemInnerNewMenuPage").click(function (e) {
        e.stopPropagation();
        var idCont = $(this).attr("data-id");
        if ($(this).hasClass("open")) {
            $(this).removeClass("open");
            if ($(this).hasClass("catOption")) {
                $("#" + idCont + " .contItemsOuterCatNewMenuInner").height(0);
            } else if($(this).hasClass("productsNewMenu")){
                $(".contenedormamei").removeClass("active");
            } else {
                $("#" + idCont + " .conSubItemsInnerNewMenuPage").height(0);
            }
        } else {
            $(this).addClass("open");

            if ($(this).hasClass("catOption")) {
                $("#" + idCont + " .contItemsOuterCatNewMenuInner").height( $("#" + idCont + " .contItemsCatNewMenuInner").outerHeight() );
            } else if($(this).hasClass("productsNewMenu")){
                $(".contenedormamei").addClass("active");
            } else {
                $("#" + idCont + " .conSubItemsInnerNewMenuPage").height( $("#" + idCont + " .subitemsInnerNewMenuPage").outerHeight() );
            }
        }
    });
    $(".itemNewMenuRight.language").click(function (e) {
        e.stopPropagation();
        if ($(".contSubItemNewMenuRight").hasClass("open")) {
            $(".contSubItemNewMenuRight").removeClass("open");
            $("#backgroundBack").removeClass("active");
            $(".contSubItemNewMenuRight").height(0);
        } else {
            closeAllPopUps();
            $(".contSubItemNewMenuRight").addClass("open");
            $("#backgroundBack").addClass("active");
            $(".contSubItemNewMenuRight").height(
                $(".contSubItemNewMenuRight .subitemNewMenuRight").length * 65,
            );
        }
    });
    $(".itemInnerMenuRight").click(function (e) {
        e.stopPropagation();
        if (
            $(this).parent().hasClass("search")
            && window.matchMedia("(max-width: 720px)").matches
        ) {
            if ($(".contPopUpSearchMobile").hasClass("active")) {
                closeMobileSearchPopup();
                return;
            }
            closeAllPopUps($(this));
            $("#searchInput").val("");
            $("#searchInputMobile").val("").trigger("input");
            $(".contPopUpSearchMobile").addClass("active");
            $("html, body").addClass("searchMobileOpen");
            siteHeader.removeClass("active");
            return;
        }
        if ($(this).parent().hasClass("active")) {
            closeAllPopUps($(this));
            $(this).parent().removeClass("active");
            $("#backgroundBack").removeClass("active");
        } else {
            closeAllPopUps($(this));
            $(this).parent().addClass("active");
            $("#backgroundBack").addClass("active");
        }
    });
    $(".btnFilterProductPage").click(function (e) {
        e.stopPropagation();
        $(".contNewFilterProdPage").addClass("active");
        backgroundBack.addClass("active");
    });
    $(".closeNewFilterProdPage").click(function (e) {
        e.stopPropagation();
        $(".contNewFilterProdPage").removeClass("active");
        backgroundBack.removeClass("active");
    });

    contDropsProductPage.on('click', '.nameItemInfoBannerProductSingle', function () {
        const idItemInfo = $(this).attr("data-id");
        const ContInnerProductAccordion = $('#'+idItemInfo);

        if(itemMenuAccordionSelected !== null){

            if(itemMenuAccordionSelected.hasClass('open') && itemMenuAccordionSelected.is(this)){
                itemMenuAccordionSelected.removeClass('open');
                itemMenuAccordionSelected = null;

                actualContInnerProductAccordion.height(0);
                actualContInnerProductAccordion = null;
            }else{

                $(this).addClass('open');

                itemMenuAccordionSelected.removeClass('open');
                itemMenuAccordionSelected = $(this);

                actualContInnerProductAccordion.height(0);
                ContInnerProductAccordion.height($('#'+idItemInfo+' .contInnerDescItemBannerProductSingle').outerHeight());
                actualContInnerProductAccordion = ContInnerProductAccordion;
            }
        }else{

            $(this).addClass('open');

            ContInnerProductAccordion.height($('#'+idItemInfo+' .contInnerDescItemBannerProductSingle').outerHeight());

            actualContInnerProductAccordion = ContInnerProductAccordion;
            itemMenuAccordionSelected = $(this);
        }
    });

    //updateComboDropsListeners();

    /** select 2 because title <p></p> counts like one */
    if(contDropsProductPage.children().length <= 2) {
        contDropsProductPage.css({'display' : 'none'});
    }
}

function scrollValidations(){



        if(curSection == 'general'){

            if (window.scrollY >= finishProductPanelPosition && AVAILABLE_BUY && !productsBuyFloatingPanel.hasClass('visible')) {
                productsBuyFloatingPanel.addClass('visible');
                whatsAppBtn.css('bottom' , `${productsBuyFloatingPanel.outerHeight() + 50}px`);
            } else if (window.scrollY < finishProductPanelPosition && productsBuyFloatingPanel.hasClass('visible')){
                productsBuyFloatingPanel.removeClass('visible');
                whatsAppBtn.css('bottom' , '30px');
            }
        }

        if(curSection == 'products'){

            if(screenWidth > 600){
                resizeCustomClouds();
            }

            siteHeader.css('margin-bottom' , `0px`);
            //headerProductTop.css('top' , siteHeader.outerHeight());


            if (window.scrollY >= headerProductPosition && bodyJq.hasClass("zp")) {
                bodyJq.removeClass("zp");
                bodyJq.addClass("prodBgBack");
                headerProductTop.addClass('needZindex');

            } else if (window.scrollY < headerProductPosition && bodyJq.hasClass("prodBgBack")){
                bodyJq.addClass("zp");
                bodyJq.removeClass("prodBgBack");

                headerProductTop.removeClass('needZindex');

            }

        }else{

            if (window.scrollY >= 20 && bodyJq.hasClass("zp")) {
                bodyJq.removeClass("zp");
                bodyJq.addClass("prodBgBack");
            } else if (window.scrollY < 20 && bodyJq.hasClass("prodBgBack")){
                bodyJq.addClass("zp");
                bodyJq.removeClass("prodBgBack");
            }
        }
}

function scrollGoTo(section) {
    var posicion = $("#" + section).offset().top;

    $("html, body").animate(
        {
            scrollTop: posicion - 160,
        },
        1000,
    );
}

function animateAtlantis() {
    var $ball = $(".contItemMove");
    const $container = $(".contImageBgAtlantis");
    // Nos aseguramos de obtener los tamaños después de que todo cargue
    const containerWidth = $container.innerWidth();
    const containerHeight = $container.innerHeight();
    const ballWidth = $ball.outerWidth();
    const ballHeight = $ball.outerHeight();

    const marginExtra = 200; // margen fuera del contenedor

    let posX = -marginExtra; // empieza 200px antes del contenedor
    let posY = 100;
    let velX = 0.5; // velocidad horizontal
    let velY = 0.1; // velocidad vertical

    function animate() {
        posX += velX;
        posY += velY;

        // Rebote horizontal con margen extra (corregido)
        if (posX <= -marginExtra) {
            posX = -marginExtra;
            velX *= -1;
            if ($ball.hasClass("back")) {
                $ball.removeClass("back");
            } else {
                $ball.addClass("back");
            }
        }
        if (posX + ballWidth >= containerWidth + marginExtra) {
            posX = containerWidth + marginExtra - ballWidth;
            velX *= -1;
            if ($ball.hasClass("back")) {
                $ball.removeClass("back");
            } else {
                $ball.addClass("back");
            }
        }

        // Rebote vertical normal
        if (posY <= 80) {
            posY = 80;
            velY *= -1;
        }
        if (posY + ballHeight >= containerHeight - 160) {
            posY = containerHeight - 160 - ballHeight;
            velY *= -1;
        }

        $ball.css({
            left: posX + "px",
            top: posY + "px",
        });

        requestAnimationFrame(animate);
    }

    animate();
}




function fillPopUpDistriProd(itemIdProdDist) {
    var dataBgColor = $("#" + itemIdProdDist).attr("data-bgcolor");
    var dataTable = $("#" + itemIdProdDist).attr("data-table");
    var dataList = $("#" + itemIdProdDist).attr("data-list");
    var dataImgfeat = $("#" + itemIdProdDist).attr("data-imgFeature");
    var dataImgLeft = $("#" + itemIdProdDist).attr("data-imgLeft");
    var dataImgRight = $("#" + itemIdProdDist).attr("data-imdRight");

    $(".distWrapperDetailInfo").css("background-color", dataBgColor);
    $(".imgTableDistProd").attr("src", dataTable);

    var htmlItemListFeat = "";
    var itemsListInner = dataImgfeat.split("|");
    $.each(itemsListInner, function (ind, elem) {
        htmlItemListFeat +=
            '<div class="distFeature feature feature-' +
            ind +
            ' bg-ct dib" style="background-image: url(' +
            elem +
            ');"></div>';
    });
    console.log(htmlItemListFeat);
    $(".distFeaturesProduct").html(htmlItemListFeat);

    $(".distUser .floatRight").css("background-image", "url(" + dataImgRight + ")");

    $(".distUser .floatLeft").css("background-image", "url(" + dataImgLeft + ")");

    var itemsList = dataList.split("_");
    var htmlItemList = "";
    $.each(itemsList, function (ind, elem) {
        var itemsListInner = elem.split("=");
        var tooltip = "";
        if (itemsListInner[1] != "") {
            tooltip = " tooltipIng";
        }
        htmlItemList += '<div class="itemIngredientsPopUp' + tooltip + '">';
        htmlItemList += '<div class="textItemIngPopUP">' + itemsListInner[0] + "</div>";
        if (itemsListInner[1] != "") {
            htmlItemList += '<div class="tooltipItemPopUp">' + itemsListInner[1] + "</div>";
        }
        htmlItemList += "</div>";
    });

    setTimeout(function () {
        $(".contIngredientsPopUp").css("min-height", $(".imgTableDistProd").height());
    }, 200);
    $(".innerIngredientsCont").html(htmlItemList);
}

function fillEditoonProductSingle(itemIdProdDist) {
    var productBox = $("#" + itemIdProdDist);

    var dataBgColor = productBox.attr("data-bgcolor");
    var dataTable = productBox.attr("data-table");
    var dataList = productBox.attr("data-list");
    var dataImgfeat = productBox.attr("data-imgFeature");
    var dataImgLeft = productBox.attr("data-imgLeft");
    var dataImgRight = productBox.attr("data-imdRight");
    var dataSearch = productBox.attr("data-search");
    var dataSkuName = productBox.attr("data-sku-name");
    var datagroupIcons = productBox.attr("data-imgItemsCat");
    var datagroupIconsMobile = productBox.attr("data-imgItemsCatMobile");
    var dataPopupRightDetails = productBox.attr("data-popup-right-details");
    var dataIngredientsDetails = productBox.attr("data-ingredients-details");
    var dataDetailsTable = productBox.attr("data-details-table");
    var dataDetailsTableMobile = productBox.attr("data-details-tableMobile");

    var nameParts = dataSearch.split("|");
    var name1 = nameParts[0] || "";
    var name2 = nameParts[1] || "";
    var name3 = nameParts[2] || "";
    var name4 = nameParts[3] || "";

    screenWidth = $(window).width();
    var imageGroupIcons = "";
    var imageGroupTable = "";
    if (screenWidth > 768 || datagroupIconsMobile == "") {
        imageGroupIcons = datagroupIcons;
    } else {
        imageGroupIcons = datagroupIconsMobile;
    }

    if (screenWidth > 768 || dataDetailsTableMobile == "") {
        imageGroupTable = dataDetailsTable;
    } else {
        imageGroupTable = dataDetailsTableMobile;
    }

    $("#editoonProductSingle .popupContent").css("background-color", dataBgColor);
    $("#editoonProductSingle .imgTableDistProd").attr("src", dataTable);
    $("#editoonProductSingle .popupTitle").text(name2);
    $("#editoonProductSingle .popupTitleBold").text(name4);
    $("#editoonProductSingle .skuName").html("<strong>Sku Name: </strong>" + dataSkuName);
    $("#editoonProductSingle .ingredientsDetailsContainer").html(dataIngredientsDetails);
    $("#editoonProductSingle .ingredientsDetailsImage").attr("src", imageGroupTable);
    $("#editoonProductSingle .distFeaturesProduct").html(
        '<img src="' + imageGroupIcons + '" alt="" class="editoonIconsGroupPopUp">',
    );

    $("#editoonProductSingle .floatRight").css("background-image", "url(" + dataImgRight + ")");
    $("#editoonProductSingle .floatLeft").css("background-image", "url(" + dataImgLeft + ")");

    // var htmlItemList = "";
    // if (dataList) {
    //   var itemsList = dataList.split("_");
    //   $.each(itemsList, function (ind, elem) {
    //     var itemsListInner = elem.split("=");
    //     var tooltip = itemsListInner[1] ? " tooltipIng" : "";
    //     htmlItemList += '<div class="itemIngredientsPopUp' + tooltip + '">';
    //     htmlItemList += '<div class="textItemIngPopUP">' + itemsListInner[0] + "</div>";
    //     if (itemsListInner[1]) {
    //       htmlItemList += '<div class="tooltipItemPopUp">' + itemsListInner[1] + "</div>";
    //     }
    //     htmlItemList += "</div>";
    //   });
    // }
    // $("#editoonProductSingle .innerIngredientsCont").html(htmlItemList);

    if (dataPopupRightDetails) {
        $("#editoonProductSingle .shelfLifeContainer").html(dataPopupRightDetails);
    } else {
        $("#editoonProductSingle .shelfLifeContainer").html("");
    }
}


// Funcion que se dispara cuando playcanvas esta listo para usarse
function onloadProduct() {
    $(".contFullscreen").addClass('active');

    if ($("#app-frame.imgIframe").hasClass("popupIframeFlavor")) {
        console.log("Iframe Loaded flavor 1");
        element = document.getElementById("app-frame");
        iframe = element.contentWindow;
        iframeIsReady = true;
        typeElement = $("#app-frame.imgIframe").attr("data-iframe");
        dataModel = $("#app-frame").attr("data-model");
        console.log(typeElement);
        console.log(dataModel);
        console.log("here flavor");
        //        spawnBox(typeElement, dataModel);
        spawnBox(typeElement, dataModel);
    } else {
        console.log("Iframe Loaded");
        element = document.getElementById("app-frame");
        iframe = element.contentWindow;
        iframeIsReady = true;
        typeElement = $("#app-frame.imgIframe").attr("data-iframe");
        //console.log($("#app-frame.imgIframe"));
        if ($("#app-frame").hasClass("isProduct")) {

            dataModel = $("#app-frame").attr("data-model");

            var contDefImage = $("#app-frame").attr("data-contDefImg");

            if(contDefImage.length > 0 && dataModel == '' ){

                var imagesDef = [];
                var activate = [];
                var spaceinGall = [];
                for (var i = 1; i <= contDefImage; i++) {
                    imagesDef.push($("#app-frame").attr("data-default-" + i));
                    spaceinGall.push("");
                    let isGeneral = typeElement != "sixMiniSpread";
                    activate.push(isGeneral);
                }
                console.log(imagesDef);
                enableCombo(typeElement, imagesDef, activate);

            }else{
                enableCombo(typeElement, [dataModel], [false]);
            }
        } else {
            var contDefImage = $("#app-frame").attr("data-contDefImg");
            var imagesDef = [];
            var activate = [];
            var spaceinGall = [];
            for (var i = 1; i <= contDefImage; i++) {
                imagesDef.push($("#app-frame").attr("data-default-" + i));
                spaceinGall.push("");
                let isGeneral = typeElement != "sixMiniSpread";
                activate.push(isGeneral);
            }
            console.log(imagesDef);
            enableCombo(typeElement, imagesDef, activate);

            const allselectFlavors = document.querySelector(
                `.flavor_${parseInt(contDefImage) + 1}`,
            );
            if (allselectFlavors) {
                const contselect = allselectFlavors.querySelectorAll(".itemOptionFlavor");
                console.log(contselect);
                if (contselect) {
                    contselect.forEach((elm) => {
                        console.log(elm);
                        console.log(spaceinGall);
                        if (elm.dataset.gallery && elm.dataset.gallery != "") {
                            spaceinGall.push(elm.dataset.gallery);
                            console.log(spaceinGall);
                            enableHotspot(typeElement, spaceinGall);
                        }
                    });
                }
            }
        }
        disableScroll(false);
        //    setDistances(4.2,4.2,4.2);
    }


    /*
    let optionSelectedClass = $(".optionSelectClass");
    if (optionSelectedClass.length > 0) {
        if ($(".flavor_1").length > 0) {

            if ($(".flavor_1 .itemOptionFlavor").length < 2) {
                console.log("hay uno onload");
                $(".itemOptionFlavor_1_0").click();
            }
        }
    } */

    setTimeout(() => {
        openBox(true);
    }, 500);
}

// Funcion que se dispara cuando ocurre un error en playcanvas
function validateArray(mess) {
    console.log(mess);
}
//
// Funcion para activar el combo consta de un 'ID'   y un array de url de imagenes ''
function enableCombo(namePack, arrUrlImgFlavor, restart) {
    if (iframeIsReady) {
        console.log(arrUrlImgFlavor);
        //console.log(restart);
        let JsonToSend = {
            request: "enableCombo",
            originParent: "parent",
            params: { namePack, arrUrlImgFlavor, restart },
        };
        iframe.window.postMessage(JsonToSend, "*");
        //iframe.window.enableCombo(namePack , arrUrlImgFlavor , restart);
    }
}
//function enableCombo( namePack , arrUrlImgFlavor){
//    if(iframeIsReady){
//        console.log(arrUrlImgFlavor);
//        iframe.window.enableCombo(namePack , arrUrlImgFlavor);
//    }
//}
function setDistances(distance, distanceMin, distanceMax) {
    let JsonToSend = {
        request: "setDistances",
        originParent: "parent",
        params: { distance, distanceMin, distanceMax },
    };
    iframe.window.postMessage(JsonToSend, "*");
    //iframe.window.setZoomDistance(distance , distanceMin , distanceMax);
}
function enableHotspot(namePack, objectHtml) {
    let JsonToSend = {
        request: "enableHotspot",
        originParent: "parent",
        params: { namePack, objectHtml },
    };
    //console.log(objectHtml);
    iframe.window.postMessage(JsonToSend, "*");
    //iframe.window.enableHotspot(namePack , arrHtmlString);
}
function disableScroll(enable) {
    let JsonToSend = {
        request: "disableScroll",
        originParent: "parent",
        params: enable,
    };
    iframe.window.postMessage(JsonToSend, "*");
    //iframe.window.disableScroll(enable);
}
function setCanvasFs(active, _w, _h) {
    let JsonToSend = {
        request: "setCanvasFs",
        originParent: "parent",
        params: { active, _w, _h },
    };
    iframe.window.postMessage(JsonToSend, "*");
}

function activeExtra(boolean, typeExtra, imgExtra) {
    let JsonToSend = {
        request: "activeExtra",
        originParent: "parent",
        params: { enable: boolean, id: typeExtra, arrTextures: imgExtra },
    };
    console.log(JsonToSend);
    iframe.window.postMessage(JsonToSend, "*");
}

//Combo Box Iframe Functions init
//function onloadProduct(){
//	console.log('El modelo cargo');
//}
function spawnBox(id, imgBox) {
    if (iframeIsReady) {
        console.log(imgBox);
        let JsonToSend = {
            request: "spawnBox",
            originParent: "parent",
            params: { id: id, urlTexture: imgBox },
        };
        iframe.window.postMessage(JsonToSend, "*");
    }
}
function openBox(value) {
    console.log("openBox: " + value);
    let JsonToSend = {
        request: "openBox",
        originParent: "parent",
        params: value,
    };
    iframe.window.postMessage(JsonToSend, "*");
    if (!value && $(".closeGalleryCalendarIframe").length > 0) {
        $(".closeGalleryCalendarIframe").click();
    }
}
function spawnObj(id, urlTexture) {
    let JsonToSend = {
        request: "spawnObj",
        originParent: "parent",
        params: { id, urlTexture },
    };
    iframe.window.postMessage(JsonToSend, "*");
}
function removeObj(id, urlTexture) {
    let JsonToSend = {
        request: "removeObj",
        originParent: "parent",
        params: { id, urlTexture },
    };
    iframe.window.postMessage(JsonToSend, "*");
}

//Combo Box Iframe Functions end

function changeImageFlavorProducts(data, idSettFlavor, type, dataProduct) {
    console.warn("La actualización de imágenes de sabores requiere el servicio de tienda.");
}

function getImageItemsProducts(dataIframe, relatedID) {
    console.warn("La carga de modelos de combos requiere el servicio de tienda.");
}

function reset_all_cart_icon_product() {

    $(".mix_0").css("display", "flex");

    $(".productBox").each(function () {
        const contCurr = $(this).find(".contFlavorsOptions");
        const popupCurr = $(this).find(".contInnerProductPage");
        const activeCurr = $(this).find(".contAddProductPage");
        if (contCurr.data("cont") != undefined) {
            contCurr.attr("data-cont", "0");
        }
        if (popupCurr.data("popup") == "yes") {
            if (!popupCurr.hasClass("popUp")) {
                popupCurr.addClass("popUp");
            }
        }
        if (activeCurr.hasClass("active")) {
            activeCurr.removeClass("active");
        }
    });
}

function listenersCartSugested() {
    $(".imgAddProductItemSuggest").off();
    $(".imgAddProductItemSuggest").click(function () {
        var idProduct = $(this).data("id");
        var elementToDelete = $(this).closest(".slick-slide").attr("data-slick-index");
        add_remove_product_from_cart("add", idProduct, 1, "", "");
        call_tooltip_added_to_cart($(this));
        setTimeout(function () {
            $(".contItemsSuggest").slick("slickRemove", parseInt(elementToDelete));
            $(".contItemsSuggest").slick("refresh");
        }, 1000);
        setTimeout(function () {
            listenersCartSugested();
        }, 2000);
    });
}

function normalizeSearchText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function getLocalSearchProducts(query) {
    const terms = normalizeSearchText(query).split(/\s+/).filter(Boolean);
    const products = Array.isArray(window.EDITOON_PRODUCTS) ? window.EDITOON_PRODUCTS : [];
    const siteRoot = window.EDITOON_SITE_ROOT || new URL("index.html", window.location.href);

    return products
        .filter((product) =>
            terms.every((term) =>
                normalizeSearchText(`${product.name} ${product.slug.replace(/-/g, " ")}`).includes(
                    term,
                ),
            ),
        )
        .map((product) => ({
            link: new URL(`${product.slug}.html`, siteRoot).href,
            image: product.image ? new URL(product.image, siteRoot).href : "",
            name1: product.displayName || product.name,
            name2: product.subtitle || "",
            name3: "",
        }));
}

function renderSearchResults(data, type, query) {
    searchItem(data, type);
    const isMobile = type !== "desk";
    const productResults = document.querySelector(
        isMobile ? ".innerContResultMobile" : ".innerContResult",
    );
    const seeAll = document.querySelector(
        isMobile
            ? ".outerContResult.mobile .buttonSeeAllCont"
            : ".contNewMenuRight .buttonSeeAllCont",
    );

    if (seeAll) seeAll.hidden = true;
    if (data.products.length === 0 && data.blogs.length === 0 && productResults) {
        const message = document.createElement("p");
        message.className = "searchNoResults";
        message.setAttribute("role", "status");
        message.textContent = `No encontramos resultados para "${query}".`;
        productResults.appendChild(message);
    }
}

function searchProducts(query, type) {
    const isMobile = type !== "desk";
    const requestId = isMobile ? ++searchRequestMobile : ++searchRequestDesk;
    const normalizedQuery = normalizeSearchText(query);
    const selector = isMobile ? "#searchInputMobile" : "#searchInput";
    const productResults = document.querySelector(
        isMobile ? ".innerContResultMobile" : ".innerContResult",
    );
    const blogResults = document.querySelector(
        isMobile ? ".innerContResultBlogMobile" : ".innerContResultBlog",
    );
    const outerResults = document.querySelector(
        isMobile ? ".outerContResult.mobile" : ".outerContResult:not(.mobile)",
    );
    const seeAll = document.querySelector(
        isMobile
            ? ".outerContResult.mobile .buttonSeeAllCont"
            : ".contNewMenuRight .buttonSeeAllCont",
    );

    if (normalizedQuery.length < 2) {
        if (productResults) productResults.innerHTML = "";
        if (blogResults) blogResults.innerHTML = "";
        if (outerResults) outerResults.classList.remove("active", "blogTab", "hideTabs");
        if (seeAll) seeAll.hidden = false;
        return;
    }

    const isCurrentSearch = () => {
        const input = document.querySelector(selector);
        const latestRequest = isMobile ? searchRequestMobile : searchRequestDesk;
        return requestId === latestRequest
            && input
            && normalizeSearchText(input.value) === normalizedQuery;
    };
    const showLocalResults = () => {
        if (isCurrentSearch()) {
            renderSearchResults({ products: getLocalSearchProducts(query), blogs: [] }, type, query);
        }
    };

    showLocalResults();
}

function searchItem(data, type) {
    var htmlSearch = "";
    const classText = type === "desk" ? "" : " mobile";

    $.each(data.products, function (ind, elem) {
        if (!elem.link) return;

        const subtitle = [elem.name2, elem.name3].filter(Boolean).join(" ");
        htmlSearch += `
      <a href="${elem.link}" class="itemResult${classText}">
        <div class="imgResult" style="background-image: url('${elem.image}')"></div>
        <div class="contDescResult">
          <div class="titleResult bold">${elem.name1}</div>
          ${subtitle ? `<div class="descResult">${subtitle}</div>` : ""}
        </div>
      </a>
      `;
    });

    if (type !== "desk") {
        $(".innerContResultMobile").html(htmlSearch);
        $(".outerContResult.mobile").addClass("active");
    } else {
        $(".innerContResult").html(htmlSearch);
        $(".outerContResult:not(.mobile)").addClass("active");
    }
}
function fillPopUpNutrition(itemNutrition) {
    var dataLine1 = $("#" + itemNutrition).attr("data-linea");
    var dataLine2 = $("#" + itemNutrition).attr("data-lineb");
    var dataLine3 = $("#" + itemNutrition).attr("data-linec");
    var dataBgFlavor = $("#" + itemNutrition).attr("data-bgflavor");
    var dataFlavor = $("#" + itemNutrition).attr("data-flavor");
    var dataTable = $("#" + itemNutrition).attr("data-table");
    var dataList = $("#" + itemNutrition).attr("data-list");

    $(".oneLine").html(dataLine1);
    $(".titlePopUpNutritional").html(dataLine2);
    $(".titlePopUpNutritional").html(dataLine2);
    $(".twoLine").html(dataLine3);
    $(".nameFloverNutritional").html(dataFlavor);
    $(".nameFloverNutritional").css("background-image", "url(" + dataBgFlavor + ")");
    $(".tableNutritionalPopUp").attr("src", dataTable);
    var itemsList = dataList.split("_");
    var htmlItemList = "";
    $.each(itemsList, function (ind, elem) {
        var itemsListInner = elem.split("=");
        var tooltip = "";
        if (itemsListInner[1] != "") {
            tooltip = " tooltipIng";
        }
        htmlItemList += '<div class="itemIngredientsPopUp' + tooltip + '">';
        htmlItemList += '<div class="textItemIngPopUP">' + itemsListInner[0] + "</div>";
        if (itemsListInner[1] != "") {
            htmlItemList += '<div class="tooltipItemPopUp">' + itemsListInner[1] + "</div>";
        }
        htmlItemList += "</div>";
    });

    setTimeout(function () {
        $(".contIngredientsPopUp").css("min-height", $(".tableNutritionalPopUp").height());
    }, 200);

    $(".contItemsIngredientsPopUp").html(htmlItemList);
}

/*Angello tooltip.............................*/
function call_tooltip_added_to_cart(element, message) {
    var target = element && element.jquery ? element[0] : element;
    if (!target || !target.parentNode) {
        return;
    }
    document.querySelectorAll(".tooltipadd").forEach(function (tooltip) {
        tooltip.remove();
    });
    var newNode = document.createElement("div");
    newNode.className = "tooltipadd";
    newNode.setAttribute("role", "status");
    newNode.setAttribute("aria-live", "polite");
    newNode.textContent = message || "¡Ha sido agregado al carrito!";
    target.parentNode.insertBefore(newNode, target);
    setTimeout(function () {
        newNode.remove();
    }, 2000);
}

var stockFeedbackTimer = null;

function show_stock_feedback(element, message) {
    var target = element && element.jquery ? element[0] : element;
    if (target && target.parentNode) {
        call_tooltip_added_to_cart(target, message);
        return;
    }

    var notice = document.getElementById("pn-stock-feedback");
    if (!notice) {
        notice = document.createElement("div");
        notice.id = "pn-stock-feedback";
        notice.className = "pn-stock-feedback";
        notice.setAttribute("role", "status");
        notice.setAttribute("aria-live", "polite");
        document.body.appendChild(notice);
    }
    notice.textContent = message;
    notice.hidden = false;
    window.clearTimeout(stockFeedbackTimer);
    stockFeedbackTimer = window.setTimeout(function () {
        notice.remove();
    }, 2000);
}

function changeFlavorsOption(baseSelected) {
    let HTMLFlavors = ``;

    if (baseSelected == "avena") {
        HTMLFlavors += `
        <div class="grammage square grammage-1 bg-ct"></div>
        <div class="grammage square middle grammage-2 bg-ct"></div>
        <div class="grammage square grammage-3 bg-ct"></div>
        `;
    }

    if (baseSelected == "almendra") {
        HTMLFlavors += `
            <div class="grammage square grammage-1 bg-ct"></div>
            <div class="grammage square middle grammage-3 bg-ct"></div>
            <div class="grammage square grammage-2 bg-ct"></div>
        `;
    }

    innerGrammageCont.html(HTMLFlavors);

    $(".grammage").each(function () {
        $(this).height($(this).width());
    });
}

function openContact() {
    closeAllPopUps($(this));
    popUpContact.addClass("active");
}

function openPopUpProduct() {
    popUpProduct.addClass("active");
    backgroundBack.addClass("active");
}

function openCart() {
    if (window.editoonWhatsAppCart) {
        window.editoonWhatsAppCart.render();
    }
    if (!cartBox.hasClass("active")) {
        cartBox.addClass("active");
        backgroundBack.addClass("active");
        $(".contAddProductPage").removeClass("active");
        $(".closeOptionFlavors").click();
    }
}

function closeMobileSearchPopup() {
    $(".contPopUpSearchMobile").removeClass("active");
    $("html, body").removeClass("searchMobileOpen");
}

function closeAllPopUps(element) {
    closeMobileSearchPopup();

    if (
        $(element).hasClass("closePopUpProduct") ||
        popUpProduct.hasClass("active") ||
        newPopUp.hasClass("active")
    ) {
        if (newPopUp.hasClass("active") && popUpProduct.hasClass("active")) {
            newPopUp.removeClass("active");
        } else {
            if (element.parent().attr("id") == "newPopUp") {
                newPopUp.removeClass("active");
                if (!popUpProduct.hasClass("active")) {
                    backgroundBack.removeClass("active");
                }
            } else {
                popUpProduct.removeClass("active");
                backgroundBack.removeClass("active");
            }
        }
    }
    if ($(element).hasClass("closeCart") && !element.hasClass("closePopUpProduct")) {
        cartBox.removeClass("active");
        backgroundBack.removeClass("active");
    }
    if (cartBox.hasClass("active") && !element.hasClass("closePopUpProduct")) {
        cartBox.removeClass("active");
        backgroundBack.removeClass("active");
    }

    if ($(".itemNewMenuRight.search").hasClass("active")) {
        $(".itemNewMenuRight.search").removeClass("active");
        $(".outerContResult").removeClass("active");
        backgroundBack.removeClass("active");
    }
    if ($(".contSubItemNewMenuRight").hasClass("open")) {
        $(".contSubItemNewMenuRight").removeClass("open");
        $(".contSubItemNewMenuRight").height(0);
        backgroundBack.removeClass("active");
    }
    if ($(".contNewFilterProdPage").hasClass("active")) {
        $(".contNewFilterProdPage").removeClass("active");
        backgroundBack.removeClass("active");
    }
    if (menuButton.hasClass("active")) {
        subMenuBtn.removeClass("active");
        menuButton.removeClass("active");
        backgroundBack.removeClass("active");
    }
}

function setUpFeaturesProduct() {
    let percWidth = 100 / featuresProduct.children().length - 3;

    // featuresProduct.css({width: ((featuresProduct.children().length)* 10) - 10 +"%"});
}

window.onorientationchange = resize;

function resize() {



    screenWidth = $(window).width();
    screenHeight = $(window).height();

    scrollValidations();

    if(headerProductTop.length > 0){

        // headerProductPosition = headerProductTop.offset().top + (siteHeader.outerHeight() + $('#franjaWorld').outerHeight() );
        // headerProductPosition =  ($(sectionPage)[0].getBoundingClientRect().height );
        const header_bar_size = siteHeader.outerHeight() + $('#franjaWorld').outerHeight();
        const waffle_size = ( parseFloat(siteMain.css('padding-top')) + $(sectionPage).eq(0).outerHeight() );
        headerProductPosition =  ( header_bar_size + (waffle_size - siteHeader.outerHeight() )  );

    }

    if(finishProductPanel.length > 0){
        siteFooter.css('padding-bottom', `${productsBuyFloatingPanel.outerHeight() + 60}px`)
        finishProductPanelPosition = finishProductPanel.offset().top  + (finishProductPanel.outerHeight() - siteHeader.outerHeight());
    }

    if(arrowFlavorCont.length > 0){
        arrowFlavorCont.css('left', `0px`);
        arrowFlavorCont.css('left', `-${arrowFlavorCont.offset().left}px`);
    }

    /*     if (screenWidth > 1250) {
        secondSection.height(screenHeight * 0.3);
    }
    if (screenWidth < 1250 && screenWidth > 1024) {
        secondSection.height(screenHeight * 0.32);
    }
    if (screenWidth <= 1024 && screenWidth > 768) {
        secondSection.height(screenHeight * 0.25);
    }
    if (screenWidth <= 768) {
        if (screenHeight > 600) {
            secondSection.height(screenHeight * 0.2);
        } else {
            secondSection.height(screenHeight * 0.25);
        }
    } */

    if (screenWidth <= 768) {
        $(".thanksMessage").height();
        sectionThanks.height($(".thanksMessage").height() + 500);
    } else {
        sectionThanks.height(screenHeight + 200);
    }

    resizeImages();

    if (screenWidth <= 1024) {
        //        if($('#order_review .shop_table').length > 0){
        //            var heightTableShop = $('#order_review .shop_table').height();
        //            $('#order_review .shop_table').css('bottom', -(heightTableShop));
        //            $('#order_review_heading').css('bottom', 0);
        //            if($('#order_review_heading').hasClass('open')){
        //                $('#order_review_heading').removeClass('open');
        //            }
        //        }
    }

    var heightDescProduct = $(".descProductOuter").height();
    $(".btnProductList").each(function () {
        $(this)
            .parent()
            .find(".contAddProductPage")
            .css("bottom", heightDescProduct - 40);
    });

    if (screenWidth > 520) {
        $(".innerContResultMobile").css("max-height", screenHeight - 300);
        $(".innerContResultBlogMobile").css("max-height", screenHeight - 300);
    } else {
        $(".innerContResultMobile").css("max-height", screenHeight - 256);
        $(".innerContResultBlogMobile").css("max-height", screenHeight - 256);
    }
    resizeDetails();

    $(".lineHideTrackingMobile").height($(".contInfoTextTrackingMobile").height() - 15);

    if ($(".optionSelectClass").length > 0) {
        $("#newSign").css("display", "");
    } else {
        $("#newSign").css("display", "none");
    }

    // let wCont = $('#iframeProduct_ID').width();
    // let hCont = $('#iframeProduct_ID').height();
    // console.log(wCont);
    // console.log(hCont);
    // setCanvasFs(true,wCont,hCont);
    rezisepPopUp3D();

    $("#secciondecombos .slick-arrow").css(
        "background-color",
        $("#secciondecombos").attr("data-colorbtn"),
    );
}

function rezisepPopUp3D() {
    if ($("#iframeProduct_ID").hasClass("fullscreenIframe")) {
        setTimeout(function () {
            let wCont = $("#iframeProduct_ID").width();
            let hCont = $("#iframeProduct_ID").height();
            console.log("wCont");
            console.log(wCont);
            console.log(hCont);
            setCanvasFs(true, wCont, hCont);
        }, 500);
    }
}

function resizeDetails() {
    screenWidth = $(window).width();
    if (screenWidth < 520) {
        $(".infoDetails").each(function (index) {
            var leftInfoDetails = $("#detProducts_" + index).offset().left;
            var widthinfoDetails = $("#infoDet_" + index).width();
            var calculate = screenWidth - widthinfoDetails;
            $("#infoDet_" + index).css("left", -leftInfoDetails);
            $("#infoDet_" + index).css("margin-left", calculate / 4);
            $("#infoDet_" + index + " .arrowStyleSelect").css("left", leftInfoDetails - 30);
            //console.log('index: '+index);
            //console.log(widthinfoDetails);
        });
    }
}
function listenerDetails() {
    $(".detailsProducts").click(function () {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active");
        } else {
            if ($(".detailsProducts").hasClass("active")) {
                $(".detailsProducts").removeClass("active");
            }
            $(this).addClass("active");
        }
    });
}

function resizeImages() {
    if (screenWidth < 769) {
        welcome.height(welcome.width() * 1);
    } else {
        welcome.height(welcome.width() * 1.5);
    }

    bananaCloude.attr("style", `--width:${screenWidth * 0.2}px;`);
    bananaCloude.height(bananaCloude.width());

    coconutPalm.attr("style", `--width:${screenWidth * 0.48}px;`);
    coconutPalm.height(coconutPalm.width() * 1);

    monkey.attr("style", `--width:${screenWidth * 0.25}px;`);
    monkey.height(monkey.width() * 1.7);

    palmCinamon.attr("style", `--width:${screenWidth * 0.18}px;`);
    palmCinamon.height(palmCinamon.width() * 1.5);

    alonePalm.attr("style", `--width:${screenWidth * 0.2}px;`);
    alonePalm.height(alonePalm.width() * 2);

    var currImage = pancake.css("background-image");

    pancake.attr("style", `--width:${screenWidth * 0.32}px;`);
    pancake.css("background-image", currImage);
    pancake.height(pancake.width() * 1);

    lovePancake.attr("style", `--width:${screenWidth * 0.08}px;`);
    lovePancake.height(lovePancake.width() * 1);

    bananoBoxes.attr("style", `--width:${screenWidth * 0.18}px;`);

    alonePalmThanks.attr("style", `--width:${screenWidth * 0.18}px;`);

    palmCloudThanks.attr("style", `--width:${screenWidth * 0.23}px;`);

    resizeClouds();

    if (screenWidth > 768) {
        escena2.attr("style", `--width:${screenWidth * 0.275}px;`);
        escena2.height(escena2.width() * 1);

        vainilla.attr("style", `--width:${screenWidth * 0.275}px;`);
        vainilla.height(vainilla.width() * 1);

        wingedProduct.width(screenWidth * 0.05);
        wingedProduct.height(screenWidth * 0.05);
    } else {
        wingedProduct.width(screenWidth * 0.125);
        wingedProduct.height(screenWidth * 0.125);

        var bgImage1 = $(escena2).css("background-image");
        var bgImage2 = $(vainilla).css("background-image");

        if (screenWidth <= 520) {
            escena2.attr("style", `--width:${screenWidth * 0.8}px;`);
            escena2.height(escena2.width() * 1);

            vainilla.attr("style", `--width:${screenWidth * 0.8}px;`);
            vainilla.height(vainilla.width() * 1);
        } else {
            escena2.attr("style", `--width:${screenWidth * 0.5}px;`);
            escena2.height(escena2.width() * 1);

            vainilla.attr("style", `--width:${screenWidth * 0.5}px;`);
            vainilla.height(vainilla.width() * 1);
        }
        escena2.css("background-image", bgImage1);
        vainilla.css("background-image", bgImage2);
    }

    heightDepend.each(function () {
        let heightSibiling = $(this).next().height();
        $(this).height(heightSibiling);
    });

    // imgWhyNotWorld.height(imgWhyNotWorld.width() * 1);

    resizeSquare();
}

function opacityClouds() {
    cloudSec.each(function () {
        let opacityClouds = Math.random() * (0.7 - 0.3) + 0.3;
        $(this).css("opacity", opacityClouds);
    });
}

function resizeSquare() {
    square = $(".square");
    square.each(function () {
        if ($(this).hasClass("square-1")) {
            $(this).height($(this).width() * 1.1);
        } else if ($(this).hasClass("rect-1")) {
            $(this).height($(this).width() * 0.8);
        } else if ($(this).hasClass("rect-2")) {
            $(this).height($(this).width() * 0.6);
        } else if ($(this).hasClass("imgCookies")) {
            $(this).height($(this).width() * 1.2);
        } else {
            $(this).height($(this).width());
        }
    });
}

function resizeClouds() {
    cloudSec.each(function () {
        if (screenWidth > 768) {
            if ($(this).hasClass("width-1")) {
                $(this).width(screenWidth * 0.045);
                $(this).height(screenWidth * 0.045);
            }

            if ($(this).hasClass("width-2")) {
                $(this).width(screenWidth * 0.075);
                $(this).height(screenWidth * 0.075);
            }

            if ($(this).hasClass("width-3")) {
                $(this).width(screenWidth * 0.095);
                $(this).height(screenWidth * 0.095);
            }

            if ($(this).hasClass("width-4")) {
                $(this).width(screenWidth * 0.12);
                $(this).height(screenWidth * 0.12);
            }

            if ($(this).hasClass("width-5")) {
                $(this).width(screenWidth * 0.15);
                $(this).height(screenWidth * 0.15);
            }

            if ($(this).hasClass("width-6")) {
                $(this).width(screenWidth * 0.17);
                $(this).height(screenWidth * 0.17);
            }
        } else {
            if ($(this).hasClass("cloudSec-1")) {
                $(this).width(screenWidth * 0.3);
                $(this).height(screenWidth * 0.3);
            }

            if ($(this).hasClass("cloudSec-2")) {
                $(this).width(screenWidth * 0.15);
                $(this).height(screenWidth * 0.15);
            }

            if ($(this).hasClass("cloudSec-3")) {
                $(this).width(screenWidth * 0.2);
                $(this).height(screenWidth * 0.2);
            }

            if ($(this).hasClass("cloudSec-4")) {
                $(this).width(screenWidth * 0.17);
                $(this).height(screenWidth * 0.17);
            }
        }
    });
}

function loadSlicks() {
    if (galleryProduct.length > 0) {
        galleryProduct.slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
        });
    }

    if (containerFilters.length > 0) {
        containerFilters.slick({
            arrows: false,
            slidesToShow: itemFilter.length,
            slidesToScroll: 1,
            infinite: false,
            focusOnSelect: true,
            centerPadding: "0px",
            centerMode: true,
            responsive: [
                {
                    breakpoint: 1025,
                    settings: {
                        arrows: false,
                        slidesToShow: 3,
                        slidesToScroll: 3,
                        infinite: false,
                        centerMode: false,
                        centerPadding: "0px",
                        focusOnSelect: true,
                        dots: true,
                    },
                },
                {
                    breakpoint: 769,
                    settings: {
                        arrows: false,
                        slidesToShow: 2.5,
                        slidesToScroll: 2,
                        infinite: false,
                        centerMode: false,
                        centerPadding: "0px",
                        focusOnSelect: true,
                        dots: true,
                    },
                },
                {
                    breakpoint: 520,
                    settings: {
                        arrows: false,
                        slidesToShow: 2.5,
                        slidesToScroll: 1,
                        infinite: false,
                        centerMode: false,
                        centerPadding: "0px",
                        focusOnSelect: true,
                        dots: true,
                    },
                },
            ],
        });
        let childrensSlick = containerFilters.find(".slick-slide");

        childrensSlick.each(function (i, el) {
            if (i % 2 == 0) {
                $(this).addClass("mBottom");
            }
        });

        childrensSlick.click(function () {
            let catSelected = $(this).find(".itemFilter").attr("data-cat");
            itemFilter.removeClass("active");
            $(this).find(".itemFilter").addClass("active");
            if (catSelected == "*") {
                msnry.isotope({ filter: `*` });
            } else {
                msnry.isotope({ filter: `.${catSelected}` });
            }
            updateFilterCategories();
            setTimeout(() => {
                resizeSquare();
            }, 500);
        });

        $(containerFilters).on("breakpoint", function (event, slick, direction) {
            childrensSlick.off();
            childrensSlick.click(function () {
                let catSelected = $(this).find(".itemFilter").attr("data-cat");
                itemFilter.removeClass("active");
                $(this).find(".itemFilter").addClass("active");
                if (catSelected == "*") {
                    msnry.isotope({ filter: `*` });
                } else {
                    msnry.isotope({ filter: `.${catSelected}` });
                }
                updateFilterCategories();
                setTimeout(() => {
                    resizeSquare();
                }, 500);
            });

            containerFilters.find(".slick-slide").each(function (i, el) {
                if (i % 2 == 0) {
                    $(this).addClass("mBottom");
                }
            });
        });
    }
}

function loadImages() {
    imagesLoaded(
        productBox,
        {
            background: true,
        },
        function (imgLoad) {
            loadMasonry();
        },
    );
}

function loadImagesEditoon() {
    imagesLoaded(
        productBox,
        {
            background: true,
        },
        function (imgLoad) {
            loadMasonryEditoon();
        },
    );
}

var msnry;

function loadMasonry() {

    grid.on('arrangeComplete', function (event, filteredItems) {

        grid.find('.productBox').removeClass('is-active is-hidden is-even is-odd');

        filteredItems.forEach(function (item, i) {

            if (i % 2 === 0) {
                $(item.element).addClass('is-even');
            } else {
                $(item.element).addClass('is-odd');
            }

            $(item.element).addClass('is-active');
        });

        grid.find('.productBox:not(.is-active)').addClass('is-hidden');
    });

    msnry = grid.isotope({
        itemSelector: ".productBox",
        percentPosition: true,
        layoutMode: "fitRows",
        masonry: {
            columnWidth: ".productBox",
            isFitWidth: true,
        },
        getSortData: {
            nombre: ".productName",
            precio: "[data-price] parseInt",
        },
    });

    //console.log('isotope init1');

    if (window.location.hash) {
        if (location.href.indexOf("#") != -1) {
            var hash = window.location.hash.split("#")[1];
            var cat = hash.split("=")[1];

            //console.log('cat: ' + cat);
            msnry.isotope({ filter: "." + cat });
        }
    } else {
    }

    grid.css('opacity', '1');
    grid.css('pointer-events', 'all');
    $('.preloaderProducPage').css('display', 'none');
    $('.containerProductsPage .wingedProduct').css('display', 'block');

    $("#selectOrderProd").on("change", function () {
        var optSelectOrderBy = $(this).val();
        console.log(optSelectOrderBy);
        if (optSelectOrderBy == "precioMay") {
            msnry.isotope({
                sortBy: "precio",
                sortAscending: false,
            });
        } else if (optSelectOrderBy == "precioMen") {
            msnry.isotope({
                sortBy: "precio",
                sortAscending: true,
            });
        } else {
            msnry.isotope({
                sortBy: "original-order",
            });
        }
    });
}

var msnryPar;

function loadMasonryEditoon() {
    msnryPar = gridEditoon.isotope({
        itemSelector: ".productBox",
        percentPosition: true,
        layoutMode: "fitRows",
        masonry: {
            columnWidth: ".productBox",
            isFitWidth: true,
        },
        getSortData: {
            nombre: ".productName",
            precio: ".priceActProducts parseInt",
        },
    });

    //console.log('isotope init1');

    if (window.location.hash) {
        if (location.href.indexOf("#") != -1) {
            var hash = window.location.hash.split("#")[1];
            var cat = hash.split("=")[1];

            //console.log('cat: ' + cat);
            msnryPar.isotope({ filter: "." + cat });
        }
    } else {
    }
}

function add_product_single() {
    var button = $("#addToCartElement");
    var qtty = parseInt(button.attr("data-qtty"), 10) || 1;
    var cart = window.editoonWhatsAppCart;
    var remaining = cart && typeof cart.getRemainingStock === "function"
        ? cart.getRemainingStock(button.attr("data-pid"), button.attr("data-customdata"))
        : null;
    var maximum = remaining;
    var inventory = window.EDITOON_INVENTORY;
    if (button.attr("data-cart-quantity-mode") === "total" &&
        inventory && typeof inventory.getStock === "function") {
        var stock = inventory.getStock(button.attr("data-pid"), button.attr("data-customdata"));
        if (typeof stock === "number") {
            maximum = stock;
        }
    }
    if (maximum !== null && qtty >= maximum) {
        show_stock_feedback(button[0], "Ya alcanzaste el stock disponible de este producto.");
        return;
    }
    qtty++;
    button.attr("data-qtty", qtty);
    $(".products-buy-floating-panel .pbfp-addToCart").attr("data-qtty", qtty);
    $(".qttyClass").html(qtty);
    if (window.EDITOON_INVENTORY &&
        typeof window.EDITOON_INVENTORY.updateCurrentStock === "function") {
        window.EDITOON_INVENTORY.updateCurrentStock(button.attr("data-customdata"));
    }
}

function remove_product_single() {
    var button = $("#addToCartElement");
    var qtty = parseInt(button.attr("data-qtty"), 10) || 1;
    if (qtty > 1) {
        qtty--;
    }
    button.attr("data-qtty", qtty);
    $(".products-buy-floating-panel .pbfp-addToCart").attr("data-qtty", qtty);
    $(".qttyClass").html(qtty);
    if (window.EDITOON_INVENTORY &&
        typeof window.EDITOON_INVENTORY.updateCurrentStock === "function") {
        window.EDITOON_INVENTORY.updateCurrentStock(button.attr("data-customdata"));
    }
}

// add/remove to cart from products list................ Angello
function add_remove_product_from_cart(action, p_id, qtty, fullname, fullids) {
    if (!window.editoonWhatsAppCart) {
        console.error("El carrito local no est? disponible; no se enviar? el producto.");
        return false;
    }
    return window.editoonWhatsAppCart.change(action, p_id, qtty, fullname, fullids);
}

function findButtonBuySingleProduct(){
    const button = $("#addToCartElement")[0];
    if(AVAILABLE_BUY === true) add_to_cart(button);
}


function add_to_cart(element) {
    if (!window.editoonWhatsAppCart) {
        console.error("El carrito local no est? disponible; no se enviar? el producto.");
        return;
    }
    if (element && element.getAttribute("data-cart-quantity-mode") === "total") {
        window.editoonWhatsAppCart.setFromButton(element);
        return;
    }
    window.editoonWhatsAppCart.addFromButton(element);
}

function cardFormValidate() {
    var cardValid = 0;
    //card number validation
    var validateCard = cardnumber($("#ppcc_ccNo").val());
    if (validateCard != "") {
        $("#ppcc_ccNo").removeClass("required");
        $("#franquiciaName").html(validateCard);
        $("#ppcc_franquicia").val(validateCard);
        cardValid = 1;
    } else {
        $("#ppcc_ccNo").addClass("required");
        $("#franquiciaName").html("");
        $("#ppcc_franquicia").val("");
        cardValid = 0;
    }

    //card details validation
    var cardName = $("#ppcc_namecard").val();
    var expMonth = $("#ppcc_expdate").val();
    var expYear = $("#ppcc_expdateyear").val();
    var cvv = $("#ppcc_cvv").val();
    var regName = /^[a-z ,.'-]+$/i;
    var regMonth = /^01|02|03|04|05|06|07|08|09|10|11|12$/;
    var regYear = /^2017|2018|2019|2020|2021|2022|2023|2024|2025|2026|2027|2028|2029|2030|2031$/;
    var regCVV = /^[0-9]{3,3}$/;
    if (cardValid == 0) {
        $("#ppcc_ccNo").addClass("required");
        $("#ppcc_ccNo").focus();
        return false;
    } else if (!regMonth.test(expMonth)) {
        $("#ppcc_ccNo").removeClass("required");
        $("#ppcc_expdate").addClass("required");
        $("#ppcc_expdate").focus();
        return false;
    } else if (!regYear.test(expYear)) {
        $("#ppcc_ccNo").removeClass("required");
        $("#ppcc_expdate").removeClass("required");
        $("#ppcc_expdateyear").addClass("required");
        $("#ppcc_expdateyear").focus();
        return false;
    } else if (!regCVV.test(cvv)) {
        $("#ppcc_ccNo").removeClass("required");
        $("#ppcc_expdate").removeClass("required");
        $("#ppcc_expdateyear").removeClass("required");
        $("#ppcc_cvv").addClass("required");
        $("#ppcc_cvv").focus();
        return false;
    } else if (!regName.test(cardName)) {
        $("#ppcc_ccNo").removeClass("required");
        $("#ppcc_expdate").removeClass("required");
        $("#ppcc_expdateyear").removeClass("required");
        $("#ppcc_cvv").removeClass("required");
        $("#ppcc_namecard").addClass("required");
        $("#ppcc_namecard").focus();
        return false;
    } else {
        $("#ppcc_ccNo").removeClass("required");
        $("#ppcc_expdate").removeClass("required");
        $("#ppcc_expdateyear").removeClass("required");
        $("#ppcc_cvv").removeClass("required");
        $("#ppcc_namecard").removeClass("required");
        return true;
    }
}

function cardnumber(inputtxt) {
    var AmericanExpress = /^(?:3[47][0-9]{13})$/;
    var Visa = /^(?:4[0-9]{12}(?:[0-9]{3})?)$/;
    var Mastercard = /^(?:5[1-5][0-9]{14})$/;
    var Dinners = /^(?:3(?:0[0-5]|[68][0-9])[0-9]{11})$/;

    if (inputtxt.match(AmericanExpress)) {
        return "AMEX";
    } else if (inputtxt.match(Visa)) {
        return "VISA";
    } else if (inputtxt.match(Mastercard)) {
        return "MASTERCARD";
    } else if (inputtxt.match(Dinners)) {
        return "DINERS";
    } else {
        return "";
    }
}

function delete_from_cart(element) {
    if (!window.editoonWhatsAppCart) {
        console.error("El carrito local no est? disponible; no se quitar? el producto.");
        return;
    }
    window.editoonWhatsAppCart.change(
        "remove",
        $(element).attr("data-id"),
        $(element).attr("data-qtty"),
        $(element).attr("data-customdata"),
        $(element).attr("data-customdataids"),
    );
}

function get_popup_content(element) {
    console.warn(
        `No hay contenido local para abrir las opciones del producto ${$(element).attr("data-prid")}.`,
    );
}

function launchPopUp() {
    if (newPopUp.length > 0) {
        newPopUp.addClass("active");
        backgroundBack.addClass("active");
    }
}

function closePopUp() {
    newPopUp.removeClass("active");
}

function updateFlavors() {
    if ($("#nameCombo").length > 0) {
        var nameCombo = $("#nameCombo");
        var sabores = $(".comboproduct");
        var text = "";
        var textIds = "";
        var glue = " - ";
        var glueIds = ",";
        sabores.each(function () {
            if ($(this).hasClass("active")) {
                text += text != "" ? glue + $(this).attr("data-name") : $(this).attr("data-name");
                textIds +=
                    textIds != ""
                        ? glueIds + $(this).attr("data-related")
                        : $(this).attr("data-related");
            }
        });
        nameCombo.html(text);
        nameCombo.attr("data-related", textIds);
    }
}

function listenerFlavorsLogos() {
    if ($(".comboproduct").length > 0) {
        $(".comboproduct").click(function () {
            var allBros = $(this).parent().find(".comboproduct");
            var dataID = $(this).attr("data-id");
            allBros.each(function () {
                if ($(this).hasClass("active")) {
                    $(this).removeClass("active");
                }
            });
            if ($("#itemNutrition_" + dataID).hasClass("hidden")) {
                $("#itemNutrition_" + dataID).removeClass("hidden");
            }
            if ($(".contCtaNutrition").hasClass("hidden")) {
                $(".contCtaNutrition").removeClass("hidden");
                $(".contCtaNutrition").css("min-height", "72px");
            }

            $("#itemNutrition_" + dataID).addClass("active");
            $("#itemNutrition_" + dataID + " span").html($(this).attr("data-name"));

            var dataLine1 = $(this).attr("data-linea");
            var dataLine2 = $(this).attr("data-lineb");
            var dataLine3 = $(this).attr("data-linec");
            var dataBgFlavor = $(this).attr("data-bgflavor");
            var dataFlavor = $(this).attr("data-flavor");
            var dataTable = $(this).attr("data-table");
            var dataList = $(this).attr("data-list");

            $("#itemNutrition_" + dataID).attr("data-linea", dataLine1);
            $("#itemNutrition_" + dataID).attr("data-lineb", dataLine2);
            $("#itemNutrition_" + dataID).attr("data-linec", dataLine3);
            $("#itemNutrition_" + dataID).attr("data-bgflavor", dataBgFlavor);
            $("#itemNutrition_" + dataID).attr("data-flavor", dataFlavor);
            $("#itemNutrition_" + dataID).attr("data-table", dataTable);
            $("#itemNutrition_" + dataID).attr("data-list", dataList);

            if ($("#itemNutrition_" + dataID).hasClass("disable")) {
                $("#itemNutrition_" + dataID).removeClass("disable");
            }
            $(this).addClass("active");
            updateFlavors();
        });
    }
}

function updateFilterCategories() {
    itemFilter.each(function () {
        closeAllPopUps();
        var currCloud = $(this).find(".cloudFilter");
        if ($(this).hasClass("active")) {
            currCloud.css("background-image", "url(" + currCloud.attr("data-imageactive") + ")");
        } else {
            currCloud.css("background-image", "url(" + currCloud.attr("data-image") + ")");
        }
    });
}

function updateFilterCategoriesEditoon() {
    itemFilterEditoon.each(function () {
        var currCloud = $(this).find(".cloudFilter");
        if ($(this).hasClass("active")) {
            currCloud.css("background-image", "url(" + currCloud.attr("data-imageactive") + ")");
        } else {
            currCloud.css("background-image", "url(" + currCloud.attr("data-image") + ")");
        }
    });
}

function reviewImagesFlavorsCart() {
    var cartProducts = $(".productCart.newCart");
    if (cartProducts.length > 0) {
        cartProducts.each(function () {
            var innerData = $($(this).find(".deleteProduct"));
            var custType = innerData.attr("data-customtype");
            if (custType != "producto" && custType != "combobox") {
                var dataIds = innerData.attr("data-customdataids");
                var alldatas = dataIds ? dataIds.split(",") : [];

                let imgGetted = false;
                if (innerData.hasClass("isComboImage")) {
                    imgGetted = true;
                }

                // Skip if more than 2 flavors, because the image is not defined for more than 2 flavors combinations
                if (alldatas.length < 3 && !imgGetted) {
                    var IdSetFlv = innerData.attr("data-settflavor");
                    var productID = innerData.attr("data-id");
                    var imageElement = $(this).find(".imgProductCart");
                    changeImageFlavorProductsCart(
                        dataIds,
                        IdSetFlv,
                        custType,
                        productID,
                        imageElement,
                    );
                }
            }
        });
    }
}

function changeImageFlavorProductsCart(data, idSettFlavor, type, dataProduct, elementImage) {
    console.warn("La actualización de imágenes de sabores en el carrito no está disponible.");
}

const initIframeModels = () => {
    let currIframeImage = document.querySelector("iframe.imgIframe");
    if (currIframeImage) {
        currIframeImage.src = currIframeImage.dataset.src;
        setListenersBox();
    }
    let main = $("#siteMain");
    if (main.hasClass("adventGallery")) {
        init_gallery_calendar();
    }
};

const setListenersBox = () => {
    console.log("init listener Box");
    const addCBXBtn = document.querySelectorAll(".btnaddProductPopupIframeFlavor.addCBX");
    if (addCBXBtn) {
        addCBXBtn.forEach((element) =>
            element.addEventListener("click", () => {
                addComboBoxToCart(true);
            }),
        );
    }

    const closeBtnPopup = document.querySelector(".btnClosePopupIframeFlavor.desc");
    if (closeBtnPopup) {
        closeBtnPopup.addEventListener("click", () => {
            addComboBoxToCart(false);
        });
    }

    const moreLessBtns = document.querySelectorAll(".morelessbtn");
    if (moreLessBtns) {
        moreLessBtns.forEach((element) => {
            element.addEventListener("click", (evnt) => {
                if (element.classList.contains("lessBtn")) {
                    minusCount(evnt.target);
                } else {
                    plusCount(evnt.target);
                }
            });
        });
    }
    const moreInnerProducts = document.querySelectorAll(".moreProductProductsIframeFlavor");
    if (moreInnerProducts) {
        moreInnerProducts.forEach((element) => {
            element.addEventListener("click", (evnt) => {
                console.log("mas");
                plusProdctCB(evnt.target);
            });
        });
    }
    const lessInnerProducts = document.querySelectorAll(".lessProductProductsIframeFlavor");
    if (lessInnerProducts) {
        lessInnerProducts.forEach((element) => {
            element.addEventListener("click", (evnt) => {
                lessProductCB(evnt.target);
            });
        });
    }
};

var readyButtons = false;
const plusProdctCB = (element) => {
    let grandParent = element.closest(".itemIframeFlavor");
    let parent = element.closest(".contLessMoreProductsIframeFlavor");

    const maxVal = getCountByCategory(grandParent, false);
    const maxGlobal = validateGlobalCount();

    const dataIDType = element.dataset.idtype;
    const category = element.dataset.category;
    const dataImg = element.dataset.imag;

    const dataTool = element.dataset.tool;

    let currCounter = parent.querySelector(".countProductProductsIframeFlavor");
    let currCount = parseInt(currCounter.textContent);
    let maxCurrCount =
        currCounter.dataset.innermax != "-1" ? parseInt(currCounter.dataset.innermax) : 100;
    let maxCurr = maxCurrCount - currCount;
    let itemTool = document.getElementById(dataTool);
    if (maxCurr > 0) {
        if (maxGlobal > 0) {
            if (maxVal > 0) {
                currCount++;
                currCounter.textContent = currCount;
                console.log("A la caja le quedan: " + maxGlobal + " puestos.");
                console.log(category + ", le quedan: " + maxVal + " puestos.");
                console.log(element.dataset.prod + " ahora tiene: " + currCounter.textContent);
                if (maxGlobal <= 1) {
                    readyButtons = true;
                    validateProdCharm();
                }
                if (maxVal <= 1) {
                    element.classList.add("disable");
                }
                parent
                    .querySelector(".lessProductProductsIframeFlavor")
                    .classList.remove("disable");

                if (currCounter.hasAttribute("data-imgextra")) {
                    console.log("tiene extra");
                    let typeExtra1 = currCounter.dataset.iframe;
                    let imgExtra1 = [];
                    imgExtra1.push(currCounter.dataset.imgextra);
                    activeExtra(true, typeExtra1, imgExtra1);
                } else {
                    console.log("no tiene extra");
                    spawnObj(dataIDType, dataImg);
                }

                let MaxCountItem = grandParent.dataset.max;
                console.log("dataclick");
                console.log(MaxCountItem);
                let countItemsByCat = grandParent.querySelector(".countItemProdIframe");
                let countreal = MaxCountItem - maxVal + 1;
                //countreal++;
                countItemsByCat.innerHTML = "(" + countreal + ")";
            } else {
                itemTool.innerHTML = "Superaste el número de " + category + " que puedes escoger.";
                itemTool.classList.add("active");
                //console.log(category+' ya alcanzó el límite');
            }
        } else {
            itemTool.innerHTML = "Superaste el número de productos del combo.";
            itemTool.classList.add("active");
            //console.log('La caja ya alcanzó el límite');
        }
    } else {
        itemTool.innerHTML = "Superaste el número de este producto que puedes agregar.";
        itemTool.classList.add("active");
        //console.log('La caja ya alcanzó el límite');
    }
    setTimeout(() => {
        if (itemTool.classList.contains("active")) {
            itemTool.classList.remove("active");
        }
    }, "1500");
};
function validateProdCharm() {
    let counMaxExtra = $(".contExtrasItemsIframeFlavors").attr("data-max");
    var countExtra = 0;
    let isready = false;
    $(".checkItemFlavorsExtra").each(function () {
        var typeExtra = $(this).attr("data-iframe");
        var imgExtra = [];
        if ($(this).is(":checked")) {
            countExtra++;
            if ($(this).hasClass("nocheck")) {
                $(this).removeClass("nocheck");
            }
            imgExtra.push($(this).attr("data-img"));
            activeExtra(true, typeExtra, imgExtra);
        } else {
            $(this).addClass("nocheck");
            activeExtra(false, typeExtra, imgExtra);
        }
    });
    if (countExtra >= parseInt(counMaxExtra)) {
        $(".checkItemFlavorsExtra.nocheck").attr("disabled", true);
        isready = true;
    } else {
        $(".checkItemFlavorsExtra").attr("disabled", false);
        isready = false;
    }
    isready = true;
    if (isready && readyButtons) {
        $(".contAddPopupIframeFlavor").addClass("active");
        $(".contAddCarNoIframe").addClass("active");
        $(".btnOpenPopupIframeFlavor").html("Edita tu combo");
        $(".moreProductProductsIframeFlavor").addClass("disable");
    } else {
        if ($(".contAddPopupIframeFlavor").hasClass("active")) {
            $(".contAddPopupIframeFlavor").removeClass("active");
        }
        if ($(".contAddCarNoIframe").hasClass("active")) {
            $(".contAddCarNoIframe").removeClass("active");
        }
    }
}

const lessProductCB = (element) => {
    let parent = element.closest(".contLessMoreProductsIframeFlavor");

    const minVal = 0;
    const dataIDType = element.dataset.idtype;
    const dataImg = element.dataset.imag;

    let currCounter = parent.querySelector(".countProductProductsIframeFlavor");
    let currCount = parseInt(currCounter.textContent);

    if (currCount > 0) {
        const grandParent = element.closest(".itemIframeFlavor");
        const maxVal = getCountByCategory(grandParent, false);
        let countItemsByCat = grandParent.querySelector(".countItemProdIframe");
        const MaxCountItem = grandParent.dataset.max;
        const countreal = MaxCountItem - maxVal - 1;
        countItemsByCat.innerHTML = "(" + countreal + ")";

        currCount--;
        currCounter.textContent = currCount;
        console.log(element.dataset.prod + " ahora tiene: " + currCounter.textContent);

        if (currCounter.hasAttribute("data-imgextra")) {
            console.log("tiene extra");
            let typeExtra1 = currCounter.dataset.iframe;
            let imgExtra1 = [];
            imgExtra1.push(currCounter.dataset.imgextra);
            activeExtra(false, typeExtra1, imgExtra1);
        } else {
            console.log("no tiene extra");
            removeObj(dataIDType, dataImg);
        }

        if ($(".contAddPopupIframeFlavor").hasClass("active")) {
            $(".contAddPopupIframeFlavor").removeClass("active");
        }
        if ($(".contAddCarNoIframe").hasClass("active")) {
            $(".contAddCarNoIframe").removeClass("active");
        }
        readyButtons = false;
        if (
            parent.querySelector(".lessProductProductsIframeFlavor").classList.contains("disable")
        ) {
            parent.querySelector(".lessProductProductsIframeFlavor").classList.remove("disable");
        }
        if (currCount <= 0) {
            element.classList.add("disable");
        }
    } else {
        //console.log(element.dataset.prod+' ya tiene 0');
    }
};

const validateGlobalCount = () => {
    const categories = document.querySelectorAll(".itemIframeFlavor");
    const categoriesParent = document.querySelector(".contInnerItemsIframeFlavors");
    let MaxCount = parseInt(categoriesParent.dataset.max);
    categories.forEach((category) => {
        let retC = getCountByCategory(category, true);
        console.log(retC);
        MaxCount -= retC;
    });

    return MaxCount > 0 ? MaxCount : 0;
};

const getCountByCategory = (category, isGlobal) => {
    const items = category.querySelectorAll(".countProductProductsIframeFlavor");
    let count = isGlobal ? 0 : parseInt(category.dataset.max);
    items.forEach((item) => {
        let currCount = parseInt(item.textContent);
        if (isGlobal) {
            count = count + currCount;
        } else {
            count = count - currCount;
        }
    });
    return count;
};

const addComboBoxToCart = async (add_to_cart) => {
    console.log("Intentando añadir al carrito.");
    const qttyElements = document.querySelectorAll(".countProductProductsIframeFlavor");
    const charmsExtras = document.querySelectorAll("input[type=checkbox].checkItemFlavorsExtra");
    const parentElements = document.querySelector(".contInnerItemsIframeFlavors");
    const mainElement = document.getElementById("siteMain");
    const countProductQtty = document.querySelector(
        ".contAddPopupIframeFlavor .countProductPopupIframeFlavor",
    );
    let innerProductsAdded = [];
    if (qttyElements) {
        let countItems = 0;
        qttyElements.forEach((element) => {
            let currItemQtty = parseInt(element.textContent);
            if (currItemQtty > 0) {
                let innerProduct = element.dataset.innerid;
                innerProductsAdded.push({ id: innerProduct, qtty: currItemQtty });
                countItems += currItemQtty;
            }
        });
        if (charmsExtras) {
            charmsExtras.forEach((element) => {
                if (element.checked) {
                    let idExtra = element.dataset.productid;
                    let name = idExtra
                        ? idExtra
                        : element.parentNode.querySelector("span.itemProductIframeFlavorExtra")
                              .textContent;
                    innerProductsAdded.push({ id: name, qtty: 1 });
                }
            });
        }
        displayFlavorsList(innerProductsAdded);
        if (countItems == parseInt(parentElements.dataset.max)) {
            console.log("Product");
            console.log(mainElement.dataset.id);
            console.log("innerProductsAdded");
            console.log(innerProductsAdded);
            console.log(btoa(innerProductsAdded));

            if (add_to_cart) {
                let formData = new FormData();
                formData.append("ctm_add_to_cart", "ok");
                formData.append("p_id", mainElement.dataset.id);
                formData.append("qtty", countProductQtty.textContent);

                if (innerProductsAdded) {
                    formData.append("fullname", btoa(JSON.stringify(innerProductsAdded)));
                }

                console.log("Agregar al carrito en proceso...");

                const prosessCart = await newAddToCart(formData);

                console.log("Agregar al carrito finalizado.");
            } else {
                console.log("Mostrar lista sin agregar al carrito.");
            }
        } else {
            if (countItems > parseInt(parentElements.dataset.max)) {
                console.log("Error, Excede el límite de productos en la caja.");
            } else {
                console.log(
                    "Error, Debes seleccionar " +
                        parseInt(parentElements.dataset.max) +
                        " productos para continuar.",
                );
            }
        }
    } else {
        console.log("no Qtty Elements");
    }
};

const newAddToCart = async (formData) => {
    if (window.editoonWhatsAppCart) {
        return window.editoonWhatsAppCart.addFromFormData(formData);
    }
    throw new Error("El carrito local no está disponible.");
};

const plusCount = (element) => {
    let currCounter = document.querySelectorAll(".countSumary");
    let count = parseInt(currCounter[0].textContent);
    count++;
    currCounter.forEach((counter) => (counter.textContent = count));
};

const minusCount = (element) => {
    let currCounter = document.querySelectorAll(".countSumary");
    let count = parseInt(currCounter[0].textContent);
    if (count > 1) {
        count--;
    }
    currCounter.forEach((counter) => (counter.textContent = count));
};

const displayFlavorsList = (jsonlist) => {
    let html = "";
    jsonlist.forEach((item) => {
        let findName = jsonNames.find((product) => product.id == item.id);
        let nameToStr = findName ? findName.name : item.id;
        html += `<li>${nameToStr} (${item.qtty})</li>`;
    });
    document.querySelector(".selectedFlavorsListIframeFlavor").innerHTML = `<ul>${html}</ul>`;
    document.querySelector(".btnClosePopupIframeFlavor").click();
};

function openGallery(idp) {
    if ($("#galleryFullScreen").length > 0) {
        $("#galleryFullScreen").addClass("active");
        get_gallery_by_id(idp);
    }
}

const get_gallery_by_id = async (id) => {
    console.warn(`No hay una galería local para el producto ${id}.`);
};

const savecookies = async (key, value) => {
    try {
        localStorage.setItem(`editoon-${key}`, value);
    } catch (error) {
        console.warn(`No se pudo guardar la preferencia "${key}".`, error);
    }
    return "ok";
};



const validateLocation = async () => {
    if (currSite == "stg") {
        return;
    }

    const userLocation = currGeoplugin?.geoplugin_countryCode;
    const siteLocation = $("html").data("location");
    const tableLocation = {
        userLocation: userLocation,
        siteLocation: siteLocation,
        redirectType: currredirect,
    };
    console.table(tableLocation);
    //savecookies('currregion', userLocation);
    if (currredirect == "auto") {
        const saveCookiesRsp = await savecookies("redirecttype", "m");
        console.log(saveCookiesRsp);
    }
};

validateLocation();

function gallery_calendar() {
    $(".detailProduct").addClass("openPop");
}

function init_gallery_calendar() {
    console.warn("La galer?a del calendario requiere contenido que no est? disponible en esta copia est?tica.");
}

var currSlickAdvent;
function slickGalleryCalendar() {
    currSlickAdvent = $(".contInnerGalleryCalendarIframe").slick({
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        adaptiveHeight: true,
        fade: true,
        cssEase: "linear",
    });

    currSlickAdvent.on("afterChange", function (event, slick, currentSlide, nextSlide) {
        validate_gallery_box_item(currentSlide);
    });
    //$('.detailProduct').addClass('openPop');
}

function validate_gallery_box_item(currentSlide) {
    let currElement = currSlickAdvent.find('.slick-slide[data-slick-index="' + currentSlide + '"]');
    let itemID = currElement.find(".conItemGalleryCalendar").data("modelid");
    if (curBoxActive != itemID) {
        set_box_active(itemID);
        curBoxActive = itemID;
    }
}

function goToGalleryItem(curBoxID) {
    if (curBoxID == "boxFinal") {
        $(".contOpenPopUp").click();
        return;
    }
    //console.log(curBoxID);
    let detailPr = $(".detailProduct");
    if (!detailPr.hasClass("openPop")) {
        detailPr.addClass("openPop");
    }
    currGalleryItems = $(".conItemGalleryCalendar");
    if (currGalleryItems.length > 0) {
        currGalleryItems.each(function () {
            let itemID = $(this).data("modelid");
            if (curBoxID == itemID) {
                if (curBoxActive != itemID) {
                    //console.log(itemID);
                    if (!$(".contOpenPopUp").hasClass("open")) {
                        openBox(true);
                        animateScrollTop("containerHeroProduct");
                    }
                    set_box_active(itemID);
                }

                let indexItem = $(this).closest(".slick-slide").attr("data-slick-index");
                console.log(indexItem);
                currSlickAdvent.slick("slickGoTo", parseInt(indexItem));
            }
        });
    }
}

function make_image_b64(name, fullids) {
    let JsonToSend = {
        request: "takeScreenshot",
        originParent: "parent",
        params: { filename: name, ids: fullids },
    };
    iframe.window.postMessage(JsonToSend, "*");
}

function set_box_active(boxID, enable = true) {
    let JsonToSend = {
        request: "activeProduct",
        originParent: "parent",
        params: { productID: boxID, enable: enable },
    };
    iframe.window.postMessage(JsonToSend, "*");
}

function animateScrollTop(targetID) {
    let elementToScroll = document.getElementById(targetID);
    if (elementToScroll) {
        elementToScroll.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }
}

function procesarCombo() {
    console.warn("La generaci?n de im?genes de combos requiere el servicio de tienda.");
}

function updateComboDropsProductSingle(objectProducts) {
    const selections = Object.values(objectProducts || {}).filter(Boolean);
    const comboName = document.getElementById("nameCombo");
    if (!comboName) {
        return;
    }
    comboName.textContent = selections.map((selection) => selection.name).filter(Boolean).join(" - ");
    comboName.setAttribute(
        "data-related",
        selections.map((selection) => selection.prodId).filter(Boolean).join(","),
    );
}

function closeAllDropsProductPage(){

    flavorsCont.css('height','0px');
    flavorsCont.removeClass('active');
    $(".selectItemImageFlavor").removeClass("open");

    if(contDropsProductPage !== undefined && contDropsProductPage.length > 0) {
        const drops = contDropsProductPage.find('.contItemInfoBannerProductSingle');

        itemMenuAccordionSelected = null;
        actualContInnerProductAccordion = null;
        drops.each( function (){
            $(this).find('.nameItemInfoBannerProductSingle').removeClass('open');
            $(this).find('.contDescItemInfoBannerProductSingle').css('height','0px');
        });
    }
}

const init_tooltips_products = () => {
    const palabrasTooltip = document.querySelectorAll(".modern-tooltip");

    if (palabrasTooltip) {
        const globalTooltip = document.createElement("div");
        globalTooltip.className = "global-modern-tooltip";
        document.body.appendChild(globalTooltip);

        palabrasTooltip.forEach((palabra) => {
            palabra.addEventListener("mouseenter", () => {
                globalTooltip.innerHTML = palabra.getAttribute("data-tooltip");
                globalTooltip.classList.add("visible");
            });

            palabra.addEventListener("mousemove", (e) => {
                const tooltipWidth = globalTooltip.offsetWidth;
                const tooltipHeight = globalTooltip.offsetHeight;

                const topPos = e.pageY - tooltipHeight - 15;
                const leftPos = e.pageX - tooltipWidth / 2;

                globalTooltip.style.top = `${topPos}px`;
                globalTooltip.style.left = `${leftPos}px`;
            });

            palabra.addEventListener("mouseleave", () => {
                globalTooltip.classList.remove("visible");
            });
        });
    }
};


function numeroAOrdinal(numero) {
    const ordinales = [
        '',
        'primer',
        'segundo',
        'tercer',
        'cuarto',
        'quinto',
        'sexto',
        'séptimo',
        'octavo',
        'noveno',
        'décimo'
    ];

    return ordinales[numero] ?? `${numero}`;
}

function productCardEventsListener(){

    let parentReference  = $('.contSliderRelatedProduct');

    if(parentReference.length == 0){
        parentReference = grid;
    }

    let timeOutMouseTouchEnd;

    bodyJq.on('mousedown touchstart', '.slick-slider', function (e) {

        clearTimeout(timeOutMouseTouchEnd);

        $(this).addClass('dragging');
        this.style.setProperty('--colorDragSlick', this.dataset.color);
    });

    bodyJq.on('mouseup touchend', '.slick-slider', function () {

        clearTimeout(timeOutMouseTouchEnd);

        timeOutMouseTouchEnd = setTimeout(()=>{
            $(this).removeClass('dragging');
        }, (1 * 1000))

    });

    bodyJq.on('swipe', '.slick-slider', function () {

        clearTimeout(timeOutMouseTouchEnd);

        $(this).addClass('dragging');
        this.style.setProperty('--colorDragSlick', this.dataset.color);
    });

    // ----------------------------------------

    parentReference.on('click' , ".contInnerProductPage" , function () {
        var dataIdAdd = $(this).attr("data-id");
        if (!$(this).hasClass("disable")) {
            if ($(this).hasClass("popUp")) {
                $(".closeOptionFlavors").click();
                $("#itemProductID_" + dataIdAdd).addClass("visible");
                $(this).addClass("open");
                $(this).addClass("disable");
            } else {
                $(this).parent().addClass("active");
                var allProductsCart = $(".productCart.newCart");
                var pID = $(this).attr("data-id");
                var fullName = $(this).attr("data-namefull");
                var fullIDs = $(this).attr("data-related");
                var currnumber = 1;
                if (allProductsCart.length > 0) {
                    allProductsCart.each(function () {
                        if (fullName != undefined && fullName != "") {
                            if ($(this).find(".cartitem.mas").attr("data-customdata") == fullName) {
                                currnumber =
                                    parseInt($(this).find(".ammountTextCart.dib").html()) + 1;
                            }
                        } else if ($(this).find(".cartitem.mas").attr("data-pid") == pID) {
                            currnumber = parseInt($(this).find(".ammountTextCart.dib").html()) + 1;
                        }
                    });
                }
                $(this).parent().find(".numCountProductsPage").val(currnumber);
                call_tooltip_added_to_cart($(this));

                add_remove_product_from_cart("add", pID, 1, fullName, fullIDs);
            }
        }
    });

    parentReference.on('click' , ".itemFirstOption" , function () {
        const idItemProduct = $(this).attr("data-id");
        const containerGeneral = $(this).closest("#itemProductID_" + idItemProduct);
        let productAct = containerGeneral.attr("data-cont");

        const addProductCont = containerGeneral.parent().find('.contInnerProductPage');

        containerGeneral.addClass("active");
        containerGeneral.addClass("open");

        const flavorTitle = containerGeneral.find('.contTitleFirstOptions');
        const contFlavors = containerGeneral.find('.contFirstOptions');

        const contOptions = containerGeneral.find('.contSecOptions');
        const itemsOptions = contOptions.find('.contInnerSecOptions');

        completed =  containerGeneral.attr('data-completed') === 'true';

        // ----------------------------------------

        const itemActual = contOptions.find("#selItemOption_" + idItemProduct + "_" + productAct);

        itemActual.addClass("active");
        itemActual.addClass("open");

        itemActual.attr("data-name", $(this).attr("data-name"));
        itemActual.attr("data-related", $(this).attr("data-related"));

        itemActual.attr("data-img", $(this).attr("data-img"));
        itemActual.attr("data-hover", $(this).attr("data-hover"));

        itemActual.css('--imageNormal', `url(${$(this).attr("data-img")})`);
        itemActual.css('--imageHover', `url(${$(this).attr("data-hover")})`);


        //itemActual.css("background-image", "url(" + imgItemProduct + ")");

        if (itemActual.hasClass("hidden")) {
            itemActual.removeClass("hidden");
        }

        // ----------------------------------------

        const numberTotal = itemsOptions.children().length;

        contOptions.css('height' , `${itemsOptions.outerHeight()}px`);

        let finish = false;
        let nextValue = productAct;

        itemsOptions.children().each( function (i , item) {

            const icon = $(item).find("#selItemOption_" + idItemProduct + "_" + i);

            if(!icon.hasClass('active') && i < productAct){
                nextValue = i;
                finish = false;
                return false;

            }else if (!icon.hasClass('active') && i > productAct){
                nextValue = i;
                finish = false;
                return false;
            }

            if( finish == false  || completed ){
                finish = true;
            }

        });

        // ----------------------------------------

        if(finish){

            containerGeneral.attr('data-completed' ,true);

            contFlavors.css('height' , '0px');

            if (containerGeneral.hasClass("active")) {
                containerGeneral.removeClass("active");
            }
            if (addProductCont.hasClass("disable")) {
                addProductCont.removeClass("disable");
            }
            if (addProductCont.hasClass("popUp")) {
                addProductCont.removeClass("popUp");
            }

            let fullnameToCart = '';
            let fullrelated = '';

            for (let i = 0; i < numberTotal; i++) {

                const actual = itemsOptions.children().eq(i).find('.itemSecOption');

                if(i == 0){
                    fullnameToCart += actual.attr("data-name");
                    fullrelated += actual.attr("data-related");
                }else{
                    fullnameToCart += "-" + actual.attr("data-name");
                    fullrelated += "," + actual.attr("data-related");
                }

            }

            contOptions.css('height' , `${itemsOptions.outerHeight()}px`);

            addProductCont.attr("data-namefull", fullnameToCart);
            addProductCont.attr("data-related", fullrelated);

        }else{

            containerGeneral.attr('data-completed' ,false);
            productAct = nextValue;
            containerGeneral.attr("data-cont", productAct);


            if ($(this).hasClass("mix")) {
                const itemsFlavors = contFlavors.find('.cont-act-flavor').children();
                itemsFlavors.removeClass('active');
                itemsFlavors.eq(nextValue).addClass('active');
                contFlavors.css('height' , `${itemsFlavors.eq(nextValue).outerHeight()}px`);

            }else{

                contFlavors.css('height' , `${contFlavors.find('.cont-act-flavor').outerHeight()}px`);
                flavorTitle.html(`Elige el ${numeroAOrdinal(parseInt(productAct) + 1)} sabor`);
            }

            addProductCont.attr("data-namefull", "");
            addProductCont.attr("data-related", "");
        }
    });

    parentReference.on('click' , ".itemSecOption" , function () {

        const idItemProduct = $(this).attr("data-id");
        const dataParentSelect = $(this).attr("data-parent");
        const containerGeneral = $(this).closest("#itemProductID_" + dataParentSelect);

        const contOptions = containerGeneral.find('.contSecOptions');
        const itemsOptions = contOptions.find('.contInnerSecOptions');

        const contFlavors = containerGeneral.find('.contFirstOptions');
        const flavorTitle = containerGeneral.find('.contTitleFirstOptions');

        if($(this).hasClass('mix')){

            // volver visible el contendor de sabores
            containerGeneral.addClass('open');
            containerGeneral.addClass('active');
            containerGeneral.attr("data-cont", idItemProduct);

            contOptions.css('height' , `${itemsOptions.outerHeight()}px`);

            const itemsFlavors = contFlavors.find('.cont-act-flavor').children();
            itemsFlavors.removeClass('active');
            itemsFlavors.eq(idItemProduct).addClass('active');

            contFlavors.css('height' , `${itemsFlavors.eq(idItemProduct).outerHeight()}px`);

        }else{

            // volver visible el contendor de sabores
            containerGeneral.addClass('open');
            containerGeneral.addClass('active');

            contOptions.css('height' , `${itemsOptions.outerHeight()}px`);

            // Se pone el panel de los sabores de su tamaño
            contFlavors.css('height' , `${contFlavors.find('.cont-act-flavor').outerHeight()}px`);

            // Se asigna el sabor actual y se cambia el titulo

            containerGeneral.attr("data-cont", idItemProduct);
            flavorTitle.html(`Elige el ${numeroAOrdinal(parseInt(idItemProduct) + 1)} sabor`);

        }
    });

    parentReference.on('click' , ".closeOptionFlavors" , function (e) {

        e.preventDefault();
        e.stopPropagation();

        if($(this).parent().hasClass('visible')){

            var contIDFlavors = $(this).attr("data-id");

            const container = $(this).closest(`#itemProductID_${contIDFlavors}`);

            const button = container.siblings('.contInnerProductPage');

            if (container.hasClass("visible")) {
                container.removeClass("visible");
            }
            if (container.hasClass("active")) {
                container.removeClass("active");
            }
            if (container.hasClass("open")) {
                container.removeClass("open");
            }

            if (button.hasClass("disable")) {
                button.removeClass("disable");
            }
            if (button.hasClass("open")) {
                button.removeClass("open");
            }

            button.attr('data-namefull' , '');
            button.attr('data-related' , '');

            container.attr("data-cont", 0);
            container.attr("data-completed", 'false');

            const items = container.find(".itemSecOption");

            items.css('--imageNormal', `url()`);
            items.css('--imageHover', `url()`);
            items.attr("data-img", "");
            items.attr("data-hover", "");
            items.removeClass("active");
            items.removeClass("open");

            container.find(".contSecOptions").css("height", "0px");
            container.find(".contFirstOptions").css("height", "auto");

            //$("#itemProductID_" + contIDFlavors + " .contFirstOptions").css("height", "");

            if (button.data("popup") == "yes") {
                if (!button.hasClass("popUp")) {
                    button.addClass("popUp");
                }
            }

            if(button.attr('data-type') == 'combo'){

                const flavorTitle = container.find('.contTitleFirstOptions');
                flavorTitle.html(`Elige el ${numeroAOrdinal(1)} sabor`);

            }else{

                //Mix
                const productCont = container.find('.cont-act-flavor');

                //productCont.css("height" , `${ productCont.children().eq(0).outerHeight() }px`);
                productCont.children().removeClass('active');
                productCont.children().eq(0).addClass('active');

            }

            if (button.parent().hasClass("active")) {
                button.parent().removeClass("active");
            }

            //reset_all_cart_icon_product();
        }
    });
}


/* === Editoon (boton flotante de WhatsApp) se apoya sobre el footer al bajar - oct 2026. Borrar este bloque para quitarlo === */
(function () {
  function pnEditoonInit() {
    try {
      var btn = document.querySelector('.whatsappBtn');
      var footer = document.getElementById('siteFooter');
      if (!btn || !footer) return;
      var baseBottom = parseFloat(window.getComputedStyle(btn).bottom) || 0;
      var ticking = false;
      var update = function () {
        ticking = false;
        var overlap = window.innerHeight - footer.getBoundingClientRect().top;
        btn.style.bottom = overlap > 0 ? (baseBottom + overlap) + 'px' : '';
      };
      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
      }, { passive: true });
      window.addEventListener('resize', function () {
        btn.style.bottom = '';
        baseBottom = parseFloat(window.getComputedStyle(btn).bottom) || 0;
        update();
      });
      update();
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pnEditoonInit);
  } else {
    pnEditoonInit();
  }
})();

/* === fin Editoon === */


/* === Textos del footer segun el diseno (oct 2026). Borrar este bloque para volver a los textos anteriores === */
(function () {
  function pnFooterTexts() {
    try {
      var footer = document.getElementById('siteFooter');
      if (!footer) return;
      var map = {
        'Select region:': 'Selecciona tu país:',
        'Cambiar de región:': 'Select your country:',
        'US': 'USA'
      };
      var els = footer.querySelectorAll('.titleFooterText, .locationTitle, .locationItem, .footerText');
      for (var i = 0; i < els.length; i++) {
        var nodes = els[i].childNodes;
        for (var j = 0; j < nodes.length; j++) {
          if (nodes[j].nodeType !== 3) continue;
          var t = nodes[j].nodeValue.replace(/\s+/g, ' ').trim();
          if (map[t]) {
            nodes[j].nodeValue = map[t];
          } else if (/^\(.*\)$/.test(t) && els[i].classList.contains('footerText')) {
            nodes[j].nodeValue = t.slice(1, -1).replace(/[.\s]*$/, '') + '.';
          }
        }
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pnFooterTexts);
  } else {
    pnFooterTexts();
  }
})();
/* === fin textos footer === */


/* === Columna izquierda del footer: titulo "Informacion legal" e icono de camion (oct 2026). Borrar este bloque para quitarlos === */
(function () {
  var pnFooterLeft = (function () {
  try {
    var g = document.querySelector('#siteFooter .politicasNav');
    if (!g) return;
    var en = !!document.querySelector('#siteFooter .infotextRastreo') && /Go to store/i.test(document.querySelector('#siteFooter .infotextRastreo').textContent);
    if (!document.querySelector('#siteFooter .pnf-legal-title')) {
      var t = document.createElement('p');
      t.className = 'pnf-legal-title';
      t.textContent = en ? 'Legal information' : 'Información legal';
      g.parentNode.insertBefore(t, g);
    }
    var r = document.querySelector('#siteFooter .infotextRastreo');
    if (r && !r.querySelector('svg')) {
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.8'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
      var parts = [['rect', {x:'1', y:'6', width:'14', height:'10', rx:'1.5'}], ['path', {d:'M15 9h4l3 3.5V16h-7'}], ['circle', {cx:'6', cy:'17.5', r:'2'}], ['circle', {cx:'18', cy:'17.5', r:'2'}]];
      for (var i = 0; i < parts.length; i++) { var el = document.createElementNS(ns, parts[i][0]); for (var k in parts[i][1]) { el.setAttribute(k, parts[i][1][k]); } svg.appendChild(el); }
      r.insertBefore(svg, r.firstChild);
    }
  } catch (e) {}
});
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pnFooterLeft);
  } else {
    pnFooterLeft();
  }
})();
/* === fin columna izquierda footer === */


/* === Barra inferior del footer: copyright a la izquierda y metodos de pago en texto (oct 2026). Borrar este bloque para quitarlo === */
(function () {
  var pnFooterBottom = (function () {
  try {
    var bar = document.querySelector('#siteFooter .paymentMethodsFooter');
    if (!bar || bar.classList.contains('pnf-ready')) return;
    var copy = document.createElement('div');
    copy.className = 'pnf-bottom-copy';
    var cps = document.querySelectorAll('#siteFooter .containerFooter > .groupItemsFooter .copyText');
    for (var i = 0; i < cps.length; i++) {
      if (i > 0) copy.appendChild(document.createTextNode(' '));
      copy.appendChild(cps[i]);
    }
    bar.insertBefore(copy, bar.firstChild);
    bar.classList.add('pnf-ready');
  } catch (e) {}
});
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pnFooterBottom);
  } else {
    pnFooterBottom();
  }
})();
/* === fin barra inferior footer === */


/* === Ventana Hablemos: nuevo diseno, columna izquierda, WhatsApp y PQRS (oct 2026). Borrar este bloque para volver al diseno anterior === */
(function () {
  var pnHablemos = (function () {
  try {
    var pop = document.getElementById('popUpContact');
    var box = document.getElementById('formPopUpContainer');
    var form = document.getElementById('formPopUpContact');
    if (!pop || !box || !form || pop.classList.contains('pnc-ready')) return;
    var head = box.querySelector('.headerFormContact');
    var sub = box.querySelector('.subtitleContact');
    var en = /Let.s talk/i.test((document.querySelector('.btnContactFooter') || {}).textContent || '');
    var aside = document.createElement('div');
    aside.className = 'pnc-aside';
    if (head) aside.appendChild(head);
    if (sub && !en) sub.textContent = 'Cuéntanos, ¿en qué podemos ayudarte?';
    var bubble = document.createElement('div');
    bubble.className = 'pnc-bubble';
    bubble.appendChild(document.createTextNode(en ? 'Questions, complaints, suggestions, general information, invitations, whatever you need, ' : 'Preguntas, reclamos, sugerencias, información general, invitaciones, lo que necesites, '));
    var strong = document.createElement('strong');
    strong.textContent = en ? 'we are here.' : 'aquí estamos.';
    bubble.appendChild(strong);
    var av = document.createElement('span');
    av.className = 'pnc-avatar';
    av.setAttribute('aria-hidden', 'true');
    bubble.appendChild(av);
    aside.appendChild(bubble);
    var wa = document.querySelector('a.whatsappBtn');
    var pq = null;
    var legal = document.querySelectorAll('#siteFooter .politicasItem');
    for (var i = 0; i < legal.length; i++) { if (/PQRS/i.test(legal[i].textContent)) { pq = legal[i]; break; } }
    if (wa || pq) {
      var other = document.createElement('p');
      other.className = 'pnc-other';
      other.textContent = en ? 'Prefer another channel?' : '¿Prefieres otro canal?';
      aside.appendChild(other);
    }
    if (wa) {
      var a = document.createElement('a');
      a.className = 'pnc-wa';
      a.href = wa.getAttribute('href');
      a.target = '_blank';
      a.rel = 'noopener';
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '2'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true');
      var path = document.createElementNS(ns, 'path');
      path.setAttribute('d', 'M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z');
      svg.appendChild(path);
      a.appendChild(svg);
      a.appendChild(document.createTextNode(en ? 'Message us on WhatsApp' : 'Escríbenos por WhatsApp'));
      aside.appendChild(a);
    }
    if (pq) {
      var p = document.createElement('a');
      p.className = 'pnc-pqrs';
      p.href = pq.getAttribute('href');
      p.target = '_blank';
      p.rel = 'noopener';
      p.textContent = en ? 'File a PQRS (Digital window)' : 'Radicar una PQRS (Ventana digital)';
      aside.appendChild(p);
    }
    box.insertBefore(aside, form);
    var ph = { name: en ? 'Your name' : 'Tu nombre', emailPopUp: 'ejemplo@correo.com', subject: en ? 'E.g.: I want to share a recipe.' : 'Ej: Quiero compartir una receta.', message: en ? 'Write here what you want to tell us.' : 'Escribe aquí lo que nos quieras contar.' };
    for (var k in ph) { var el = document.getElementById(k); if (el) el.setAttribute('placeholder', ph[k]); }
    var btn = form.querySelector('.sendContactForm');
    if (btn && !en) btn.textContent = 'Enviar mensaje';
    pop.classList.add('pnc-ready');
  } catch (e) {}
});
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pnHablemos);
  } else {
    pnHablemos();
  }
})();
/* === fin ventana Hablemos === */


/* === Ventana Hablemos: boton X dentro de la tarjeta (oct 2026). Borrar este bloque junto con el de la ventana Hablemos === */
(function () {
  var pnHablemosClose = (function () {
  try {
    var box = document.getElementById('formPopUpContainer');
    if (!box || box.querySelector('.pnc-close')) return;
    var en = /Let.s talk/i.test((document.querySelector('.btnContactFooter') || {}).textContent || '');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pnc-close';
    b.setAttribute('aria-label', en ? 'Close' : 'Cerrar');
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '2.6'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(ns, 'path');
    p.setAttribute('d', 'M6 6l12 12M18 6L6 18');
    svg.appendChild(p);
    b.appendChild(svg);
    b.addEventListener('click', function () {
      var c = document.querySelector('#popUpContact .closeContactPopUp');
      if (window.jQuery && c) { window.jQuery(c).trigger('click'); }
      else if (c) { c.click(); }
      else { document.getElementById('popUpContact').classList.remove('active'); }
    });
    box.insertBefore(b, box.firstChild);
  } catch (e) {}
});
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pnHablemosClose);
  } else {
    pnHablemosClose();
  }
})();
/* === fin X ventana Hablemos === */

(function () {
    var storageKey = "editoon-whatsapp-order-cart";
    var phone = "584125635413";
    // Edita estas tasas y vuelve a subir el sitio para actualizarlas en todas las páginas.
    var CATALOG_UNITS_PER_USD = 3423.61;
    var BOLIVARS_PER_USD = 1100;
    var BOLIVAR_RATE_REFERENCE = "BCV";
    var paymentMethods = ["Transferencia", "Pago móvil", "Binance", "Efectivo"];
    // Cupones disponibles: cambia el porcentaje o añade más códigos aquí.
    var COUPONES = {
        "BIENVENIDO": 10,
        "EDITOON10": 10
    };
    var activeCoupon = null;
    var openCouponForm = false;
    var couponMessage = "";
    var pendingWhatsAppUrl = "";
    var customerData = {
        email: "",
        firstName: "",
        lastName: "",
        documentType: "",
        documentNumber: "",
        phone: "",
        billingAddress: "",
        billingApartment: "",
        billingCity: "",
        differentShippingAddress: false,
        shippingAddress: "",
        shippingApartment: "",
        shippingCity: ""
    };
    var selectedPaymentMethod = "";
    var memoryItems = [];
    var storageWarning = "";
    var scriptUrl = document.currentScript && document.currentScript.src;
    var assetsBaseUrl = scriptUrl
        ? new URL("../assets/", scriptUrl).href
        : "";

    function cleanText(value) {
        return String(value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    }

    function normalizeProductImageUrl(value) {
        var image = String(value || "");
        if (/^(?:https?:|file:)/i.test(image)) {
            var oldUpload = image.match(
                /\/wp-content\/uploads\/(?:productos\/)?(.+)$/i
            );
            if (oldUpload && assetsBaseUrl) {
                return new URL(oldUpload[1], assetsBaseUrl).href;
            }
            return image;
        }
        if (!assetsBaseUrl) {
            return image;
        }
        var imagePath = image.replace(/^(?:\.\.\/)+/, "").replace(/^\/+/, "");
        if (imagePath.indexOf("assets/") === 0) {
            imagePath = imagePath.slice("assets/".length);
        }
        return new URL(imagePath, assetsBaseUrl).href;
    }

    function parsePrice(value) {
        var digits = String(value || "").replace(/[^\d]/g, "");
        if (!digits) {
            return null;
        }
        var price = Number(digits);
        return Number.isFinite(price) ? price : null;
    }

    function parseUsdPrice(value) {
        var normalized = String(value || "").trim();
        if (!normalized) {
            return null;
        }
        var price = Number(normalized);
        return Number.isFinite(price) && price >= 0 ? roundCurrency(price) : null;
    }

    function roundCurrency(value) {
        return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
    }

    function catalogPriceToUsd(value) {
        return roundCurrency(Number(value) / CATALOG_UNITS_PER_USD);
    }

    function itemPriceToUsd(item) {
        return item.priceCurrency === "USD"
            ? roundCurrency(Number(item.unitPrice))
            : catalogPriceToUsd(item.unitPrice);
    }

    function usdToBolivars(value) {
        return roundCurrency(Number(value) * BOLIVARS_PER_USD);
    }

    function formatUsd(value) {
        return "USD $" + Number(value).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function syncUsdPriceLabels() {
        document.querySelectorAll(".productBox[data-price-currency=\"USD\"]").forEach(function (card) {
            var price = parseUsdPrice(card.getAttribute("data-price"));
            var label = card.querySelector(".priceActProducts");
            if (price !== null && label) {
                label.textContent = formatUsd(price);
            }
        });

        document.querySelectorAll(
            ".priceSingleBannerProductSingle .priceInner[data-cart-currency=\"USD\"]"
        ).forEach(function (label) {
            var price = parseUsdPrice(label.getAttribute("data-cart-price"));
            if (price !== null) {
                label.textContent = formatUsd(price);
            }
        });
    }

    function formatBolivars(value) {
        return "Bs. " + Number(value).toLocaleString("es-VE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function hasPrice(item) {
        return item.unitPrice !== null && item.unitPrice !== undefined &&
            Number.isFinite(Number(item.unitPrice));
    }

    function cardImageUrl(card) {
        if (!card) {
            return "";
        }
        var image = card.querySelector(".imgProductItemBoxInner");
        if (!image) {
            return "";
        }
        var source = image.querySelector("img");
        if (source) {
            return source.currentSrc || source.src || source.getAttribute("data-src") || "";
        }
        var background = window.getComputedStyle(image).backgroundImage;
        var match = background.match(/^url\(["']?(.*?)["']?\)$/);
        return match ? match[1] : "";
    }

    function readItems() {
        var stored;
        try {
            stored = window.localStorage.getItem(storageKey);
        } catch (error) {
            storageWarning = "El navegador no permite guardar el carrito entre páginas.";
            console.error("No se pudo leer el carrito local.", error);
            return memoryItems.slice();
        }
        if (!stored) {
            memoryItems = [];
            return [];
        }
        try {
            var parsed = JSON.parse(stored);
            if (!Array.isArray(parsed)) {
                throw new TypeError("El contenido guardado del carrito no es una lista.");
            }
            memoryItems = parsed.filter(function (item) {
                return item && typeof item.key === "string" &&
                    typeof item.id === "string" && typeof item.name === "string" &&
                    Number(item.quantity) > 0;
            });
            storageWarning = "";
            var normalizedImages = false;
            memoryItems.forEach(function (item) {
                var image = normalizeProductImageUrl(item.image);
                if (image !== item.image) {
                    item.image = image;
                    normalizedImages = true;
                }
            });
            if (normalizedImages) {
                saveItems(memoryItems);
            }
            return memoryItems.slice();
        } catch (error) {
            storageWarning = "No se pudo leer el carrito guardado. Vuelve a agregar los productos.";
            console.error("El contenido guardado del carrito no es válido.", error);
            return [];
        }
    }

    function saveItems(items) {
        memoryItems = items;
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(items));
            storageWarning = "";
            return true;
        } catch (error) {
            storageWarning = "El navegador no permite guardar el carrito entre páginas.";
            console.error("No se pudo guardar el carrito local.", error);
            return false;
        }
    }

    function setCount(items) {
        var count = items.reduce(function (total, item) {
            return total + Number(item.quantity || 0);
        }, 0);
        document.querySelectorAll(".itemsOnCart").forEach(function (element) {
            element.textContent = count;
        });
        var number = document.getElementById("soppingNumber");
        if (number) {
            number.textContent = count;
        }
        var shoppingText = document.querySelector("#cartBox .shoppingText");
        if (shoppingText) {
            shoppingText.innerHTML = "Tu carrito (<span id=\"soppingNumber\">" + count + "</span>)";
        }
        var closeText = document.querySelector("#cartBox .closeCartText");
        if (closeText) {
            closeText.textContent = "Seguir chismoseando";
        }
    }

    function productInfo(id, element, customName) {
        var detail = element && element.closest
            ? element.closest(".contBannerProductSingle")
            : null;
        if (!detail && !element) {
            var currentDetail = document.querySelector(".contBannerProductSingle");
            var currentProduct = currentDetail && currentDetail.querySelector("[data-pid]");
            if (currentProduct && currentProduct.getAttribute("data-pid") === String(id)) {
                detail = currentDetail;
            }
        }
        var card = element && element.closest
            ? element.closest(".productBox")
            : null;
        if (!card && customName) {
            card = Array.prototype.find.call(
                document.querySelectorAll(".productBox"),
                function (candidate) {
                    var button = candidate.querySelector("[data-pid][data-customdata]");
                    return button &&
                        button.getAttribute("data-pid") === String(id) &&
                        cleanText(button.getAttribute("data-customdata")).toLowerCase() ===
                            cleanText(customName).toLowerCase();
                }
            ) || null;
        }
        card = card || document.getElementsByClassName("productBox-" + id)[0] || null;
        var nameElement = detail
            ? detail.querySelector(".titleSingleBannerProductSingle")
            : null;
        var name = cleanText(nameElement && nameElement.textContent);

        if (detail) {
            var pageTitle = cleanText(document.title).replace(/\s*\|\s*Editoon\s*$/i, "");
            if (pageTitle) {
                name = pageTitle;
            }
        }

        if (!name && card) {
            name = cleanText(card.getAttribute("data-product-name"));
            if (!name) {
                nameElement = card.querySelector(".productName1Card");
                name = cleanText(nameElement && nameElement.textContent);
                var flavor = card.querySelector(".banner p");
                var flavorName = cleanText(flavor && flavor.textContent);
                if (String(id) !== "0001" &&
                    flavorName &&
                    flavorName.toLowerCase() !== name.toLowerCase()) {
                    name = [name, flavorName].filter(Boolean).join(" ");
                }
            }
        }
        if (!name) {
            var comboName = document.getElementById("nameCombo");
            name = cleanText(comboName && comboName.textContent);
        }
        if (!name) {
            name = "Producto " + id;
        }

        var details = cleanText(customName);
        if (details.toLowerCase() === name.toLowerCase()) {
            details = "";
        }
        var priceElement = detail
            ? detail.querySelector(".priceSingleBannerProductSingle .priceInner")
            : null;
        var priceCurrency = priceElement &&
            priceElement.getAttribute("data-cart-currency");
        var priceValue = priceElement &&
            (priceElement.getAttribute("data-cart-price") || priceElement.textContent);
        var unitPrice = priceCurrency === "USD"
            ? parseUsdPrice(priceValue)
            : parsePrice(priceValue);
        if (unitPrice === null && card) {
            priceCurrency = card.getAttribute("data-price-currency");
            unitPrice = priceCurrency === "USD"
                ? parseUsdPrice(card.getAttribute("data-price"))
                : parsePrice(card.getAttribute("data-price"));
        }
        var productImage = detail && detail.querySelector("img");
        var image = productImage
            ? productImage.currentSrc || productImage.src || productImage.getAttribute("data-src") || ""
            : cardImageUrl(card);
        return {
            name: name,
            details: details,
            unitPrice: unitPrice,
            priceCurrency: priceCurrency === "USD" ? "USD" : "CATALOG",
            image: image
        };
    }

    function cartKey(id, details) {
        return String(id) + "|" + String(details || "").toLowerCase();
    }

    function stockLimit(id, details) {
        var inventory = window.EDITOON_INVENTORY;
        if (!inventory || typeof inventory.getStock !== "function") {
            return null;
        }
        return inventory.getStock(id, details);
    }

    function remainingStock(id, details) {
        var stock = stockLimit(id, details);
        if (stock === null) {
            return 0;
        }
        if (typeof stock !== "number" || !Number.isFinite(stock)) {
            return 0;
        }
        var key = cartKey(id, details);
        var existing = readItems().find(function (item) {
            return item.key === key;
        });
        return Math.max(0, stock - (existing ? Number(existing.quantity) || 0 : 0));
    }

    function exceedsStock(id, details, existingQuantity, quantityToAdd, element) {
        var stock = stockLimit(id, details);
        if (stock === null) {
            show_stock_feedback(
                element,
                "La disponibilidad de este producto no está configurada."
            );
            return true;
        }
        if (existingQuantity + quantityToAdd <= stock) {
            return false;
        }
        var remaining = Math.max(0, stock - existingQuantity);
        show_stock_feedback(
            element,
            stock === 0
                ? "Este producto está agotado."
                : remaining === 0
                    ? "Ya alcanzaste el stock disponible de este producto."
                    : "Solo puedes agregar " + remaining + " unidad(es) más de este producto."
        );
        return true;
    }

    function addItem(id, quantity, element, customName, extraDetails, showCart, replaceQuantity) {
        id = String(id || "").trim();
        quantity = parseInt(quantity, 10);
        if (!id || !Number.isFinite(quantity) || quantity < 1) {
            show_stock_feedback(element, "No se pudo identificar el producto o la cantidad.");
            return false;
        }

        var info = productInfo(id, element, customName);
        var details = [info.details, cleanText(extraDetails)].filter(Boolean).join("; ");
        if (
            window.EDITOON_INVENTORY &&
            typeof window.EDITOON_INVENTORY.hasValidOptions === "function" &&
            !window.EDITOON_INVENTORY.hasValidOptions(id, details)
        ) {
            show_stock_feedback(element, "Selecciona una talla disponible antes de agregar este producto.");
            return false;
        }
        var key = cartKey(id, details);
        var items = readItems();
        var existing = items.find(function (item) {
            return item.key === key;
        });

        var existingQuantity = existing && !replaceQuantity ? existing.quantity : 0;
        if (exceedsStock(id, details, existingQuantity, quantity, element)) {
            return false;
        }

        if (existing) {
            existing.quantity = replaceQuantity ? quantity : existing.quantity + quantity;
            if (info.unitPrice !== null) {
                existing.unitPrice = info.unitPrice;
                existing.priceCurrency = info.priceCurrency;
            }
            if (info.image) {
                existing.image = info.image;
            }
        } else {
            items.push({
                key: key,
                id: id,
                name: info.name,
                details: details,
                quantity: quantity,
                unitPrice: info.unitPrice,
                priceCurrency: info.priceCurrency,
                image: info.image
            });
        }

        saveItems(items);
        render();
        if (showCart && typeof openCart === "function") {
            openCart();
        }
        return true;
    }

    function change(action, id, quantity, customName, element) {
        var productId = String(id || "").trim();
        var amount = parseInt(quantity, 10);
        if (!productId || !Number.isFinite(amount) || amount < 1) {
            show_stock_feedback(element, "No se pudo actualizar ese producto del carrito.");
            return false;
        }
        var info = productInfo(productId, element || null, customName);
        if (
            action !== "remove" &&
            window.EDITOON_INVENTORY &&
            typeof window.EDITOON_INVENTORY.hasValidOptions === "function" &&
            !window.EDITOON_INVENTORY.hasValidOptions(productId, info.details)
        ) {
            show_stock_feedback(element, "Selecciona una talla disponible antes de agregar este producto.");
            return false;
        }
        var key = cartKey(productId, info.details);
        var items = readItems();
        var existing = items.find(function (item) {
            return item.key === key;
        });

        if (
            action !== "remove" &&
            exceedsStock(productId, info.details, existing ? existing.quantity : 0, amount, element)
        ) {
            return false;
        }

        if (action === "remove") {
            if (existing) {
                existing.quantity -= amount;
                if (existing.quantity <= 0) {
                    items = items.filter(function (item) {
                        return item.key !== key;
                    });
                }
            }
        } else if (existing) {
            existing.quantity += amount;
            existing.name = info.name;
            existing.details = info.details;
            existing.unitPrice = info.unitPrice;
            existing.priceCurrency = info.priceCurrency;
            if (info.image) {
                existing.image = info.image;
            }
        } else {
            items.push({
                key: key,
                id: productId,
                name: info.name,
                details: info.details,
                quantity: amount,
                unitPrice: info.unitPrice,
                priceCurrency: info.priceCurrency,
                image: info.image
            });
        }
        saveItems(items);
        render();
        return true;
    }

    function hydrateItemMetadata(items) {
        var detail = document.querySelector(".contBannerProductSingle");
        var detailProduct = detail && detail.querySelector("[data-pid]");
        var detailId = detailProduct && detailProduct.getAttribute("data-pid");
        var changed = false;

        items.forEach(function (item) {
            if (item.id === "0001") {
                var braceletButtons = document.querySelectorAll(".pn-bracelet-card-toggle");
                braceletButtons.forEach(function (button) {
                    if (cleanText(button.getAttribute("data-customdata")).toLowerCase() !==
                        cleanText(item.details).toLowerCase()) {
                        return;
                    }
                    var card = button.closest(".productBox");
                    var info = productInfo(item.id, button, item.details);
                    item.name = "Pulsera con cruz";
                    item.details = info.details || item.details;
                    item.unitPrice = info.unitPrice;
                    item.priceCurrency = info.priceCurrency;
                    item.image = info.image || item.image;
                    changed = true;
                });
                if (cleanText(item.name).match(/^Producto\s+0001$/i)) {
                    item.name = "Pulsera con cruz";
                    changed = true;
                }
            }
            if (hasPrice(item) && item.image) {
                return;
            }
            var card = document.getElementsByClassName("productBox-" + item.id)[0] || null;
            var source = card || (detailId === item.id ? detail : null);
            if (!source) {
                return;
            }
            var info = productInfo(item.id, source, item.name);
            if (!hasPrice(item) && info.unitPrice !== null) {
                item.unitPrice = info.unitPrice;
                item.priceCurrency = info.priceCurrency;
                changed = true;
            }
            if (!item.image && info.image) {
                item.image = info.image;
                changed = true;
            }
        });

        if (changed) {
            saveItems(items);
        }
    }

    function addFromButton(button, replaceQuantity) {
        if (!button) {
            show_stock_feedback(null, "No se encontró el botón del producto.");
            return;
        }
        var comboName = document.getElementById("nameCombo");
        var customName = button.getAttribute("data-customdata") ||
            cleanText(comboName && comboName.textContent);
        addItem(
            button.getAttribute("data-pid"),
            button.getAttribute("data-qtty") || "1",
            button,
            customName,
            "",
            true,
            Boolean(replaceQuantity)
        );
    }

    function setFromButton(button) {
        return addFromButton(button, true);
    }

    function selectionNames(encoded) {
        if (!encoded) {
            return "";
        }
        try {
            var selections = JSON.parse(window.atob(encoded));
            if (!Array.isArray(selections)) {
                throw new TypeError("Las opciones del combo no son una lista.");
            }
            return selections.map(function (selection) {
                var id = String(selection.id || "");
                var label = id;
                var options = document.querySelectorAll("[data-innerid], [data-name][data-id]");
                options.forEach(function (option) {
                    if (option.getAttribute("data-innerid") === id ||
                        option.getAttribute("data-id") === id) {
                        label = cleanText(option.getAttribute("data-name")) ||
                            cleanText(option.textContent) || id;
                    }
                });
                return (Number(selection.qtty) || 1) + " × " + label;
            }).join(", ");
        } catch (error) {
            console.error("No se pudieron leer las opciones seleccionadas del combo.", error);
            return "";
        }
    }

    function addFromFormData(formData) {
        var main = document.querySelector(".contBannerProductSingle") ||
            document.getElementById("siteMain");
        addItem(
            formData.get("p_id"),
            formData.get("qtty") || "1",
            main,
            "",
            selectionNames(formData.get("fullname")),
            true
        );
    }

    function makeButton(text, action, key, className) {
        var button = document.createElement("button");
        button.type = "button";
        button.textContent = text;
        button.dataset.waCartAction = action;
        if (key) {
            button.dataset.waCartKey = key;
        }
        button.className = className;
        return button;
    }

    function createCheckoutSteps(activeStep) {
        var steps = [
            {
                title: "Completa tu pedido",
                description: "Revisa productos, cupón, tus datos y método de pago."
            },
            {
                title: "Revisa y envía",
                description: "Revisa el resumen y envía tu solicitud por WhatsApp."
            }
        ];
        var list = document.createElement("ol");
        list.className = "wa-checkout-steps";
        list.setAttribute("aria-label", "Pasos para completar tu pedido");
        steps.forEach(function (step, index) {
            var stepNumber = index + 1;
            var item = document.createElement("li");
            item.className = "wa-checkout-step";
            if (stepNumber === activeStep) {
                item.setAttribute("aria-current", "step");
            } else if (stepNumber < activeStep) {
                item.classList.add("is-complete");
            }

            var marker = document.createElement("span");
            marker.className = "wa-checkout-step-number";
            marker.setAttribute("aria-hidden", "true");
            marker.textContent = stepNumber < activeStep ? "✓" : String(stepNumber);
            item.appendChild(marker);

            var copy = document.createElement("span");
            copy.className = "wa-checkout-step-copy";
            var title = document.createElement("strong");
            title.textContent = step.title;
            var description = document.createElement("span");
            description.textContent = step.description;
            copy.appendChild(title);
            copy.appendChild(description);
            item.appendChild(copy);
            list.appendChild(item);
        });
        return list;
    }

    function render() {
        var items = readItems();
        hydrateItemMetadata(items);
        setCount(items);
        if (window.EDITOON_INVENTORY &&
            typeof window.EDITOON_INVENTORY.updateCurrentStock === "function") {
            window.EDITOON_INVENTORY.updateCurrentStock();
        }
        var container = document.getElementById("innerPopUpCart");
        if (!container) {
            return;
        }
        var existingCustomerForm = container.querySelector(".wa-customer-form");
        if (existingCustomerForm) {
            customerData.email = existingCustomerForm.elements.email.value;
            customerData.firstName = existingCustomerForm.elements.firstName.value;
            customerData.lastName = existingCustomerForm.elements.lastName.value;
            customerData.documentType = existingCustomerForm.elements.documentType.value;
            customerData.documentNumber = existingCustomerForm.elements.documentNumber.value;
            customerData.phone = existingCustomerForm.elements.phone.value;
            customerData.billingAddress = existingCustomerForm.elements.billingAddress.value;
            customerData.billingApartment = existingCustomerForm.elements.billingApartment.value;
            customerData.billingCity = existingCustomerForm.elements.billingCity.value;
            customerData.differentShippingAddress =
                existingCustomerForm.elements.differentShippingAddress.checked;
            if (existingCustomerForm.elements.shippingAddress) {
                customerData.shippingAddress = existingCustomerForm.elements.shippingAddress.value;
                customerData.shippingApartment = existingCustomerForm.elements.shippingApartment.value;
                customerData.shippingCity = existingCustomerForm.elements.shippingCity.value;
            }
        }
        var existingPaymentMethod = container.querySelector("#wa-order-method");
        if (existingPaymentMethod) {
            selectedPaymentMethod = existingPaymentMethod.value;
        }
        container.textContent = "";
        var content = document.createElement("div");
        content.className = "wa-order-content";

        if (storageWarning) {
            var warning = document.createElement("p");
            warning.className = "wa-order-warning";
            warning.textContent = storageWarning;
            content.appendChild(warning);
        }

        if (!items.length) {
            var empty = document.createElement("div");
            empty.className = "wa-order-empty";

            var emptyIcon = document.createElement("div");
            emptyIcon.className = "wa-order-empty-icon";
            emptyIcon.setAttribute("aria-hidden", "true");

            var emptyTitle = document.createElement("strong");
            emptyTitle.className = "wa-order-empty-title";
            emptyTitle.textContent = "Tu carrito está vacío";

            var emptyText = document.createElement("p");
            emptyText.className = "wa-order-empty-text";
            emptyText.textContent = "Agrega productos para preparar tu pedido.";

            empty.appendChild(emptyIcon);
            empty.appendChild(emptyTitle);
            empty.appendChild(emptyText);
            content.appendChild(empty);
            container.appendChild(content);
            return;
        }

        content.appendChild(createCheckoutSteps(1));

        var list = document.createElement("ul");
        list.className = "wa-order-list";
        var totalUsd = 0;
        var totalComplete = true;
        items.forEach(function (item) {
            var row = document.createElement("li");
            row.className = "wa-order-item";
            var product = document.createElement("div");
            product.className = "wa-order-product";
            if (item.image) {
                var image = document.createElement("img");
                image.className = "wa-order-image";
                image.src = item.image;
                image.alt = item.name;
                image.loading = "lazy";
                image.addEventListener("error", function () {
                    image.hidden = true;
                });
                product.appendChild(image);
            }
            var info = document.createElement("div");
            info.className = "wa-order-info";
            var title = document.createElement("strong");
            title.className = "wa-order-title";
            title.textContent = item.name;
            info.appendChild(title);
            if (item.details) {
                var details = document.createElement("p");
                details.className = "wa-order-details";
                details.textContent = item.details;
                info.appendChild(details);
            }
            var pricing = document.createElement("div");
            pricing.className = "wa-order-pricing";
            if (hasPrice(item)) {
                var unitUsd = itemPriceToUsd(item);
                totalUsd += roundCurrency(unitUsd * Number(item.quantity));
                var unitPrice = document.createElement("span");
                unitPrice.textContent = "Unitario: " + formatUsd(unitUsd);
                pricing.appendChild(unitPrice);
                var unitBolivars = document.createElement("span");
                unitBolivars.textContent = formatBolivars(usdToBolivars(unitUsd));
                pricing.appendChild(unitBolivars);
            } else {
                totalComplete = false;
                var missingPrice = document.createElement("span");
                missingPrice.textContent = "Precio no disponible";
                pricing.appendChild(missingPrice);
            }
            info.appendChild(pricing);
            var controls = document.createElement("div");
            controls.className = "wa-order-controls";
            controls.appendChild(makeButton("-", "decrease", item.key, "wa-order-step"));
            var quantity = document.createElement("span");
            quantity.className = "wa-order-quantity";
            quantity.textContent = item.quantity;
            controls.appendChild(quantity);
            var increaseButton = makeButton("+", "increase", item.key, "wa-order-step");
            var available = remainingStock(item.id, item.details);
            if (available !== null && available <= 0) {
                increaseButton.disabled = true;
                increaseButton.title = "Ya alcanzaste el stock disponible.";
            }
            controls.appendChild(increaseButton);
            info.appendChild(controls);
            product.appendChild(info);
            row.appendChild(product);
            row.appendChild(makeButton("Quitar", "remove", item.key, "wa-order-remove"));
            list.appendChild(row);
        });
        content.appendChild(list);

        var couponBox = document.createElement("div");
        couponBox.className = "wa-coupon";
        var couponToggle = document.createElement("button");
        couponToggle.type = "button";
        couponToggle.className = "wa-coupon-toggle";
        couponToggle.dataset.waCartAction = "coupon-toggle";
        couponToggle.textContent = (openCouponForm ? "− " : "+ ") + "¿Tienes un cupón?";
        couponBox.appendChild(couponToggle);

        if (openCouponForm) {
            var couponForm = document.createElement("div");
            couponForm.className = "wa-coupon-form";
            var couponInput = document.createElement("input");
            couponInput.type = "text";
            couponInput.className = "wa-coupon-input";
            couponInput.id = "wa-coupon-code";
            couponInput.placeholder = "Código del cupón";
            couponInput.autocomplete = "off";
            couponInput.value = activeCoupon ? activeCoupon.code : "";
            couponForm.appendChild(couponInput);
            var couponApply = makeButton("Aplicar", "coupon-apply", "", "wa-coupon-apply");
            couponForm.appendChild(couponApply);
            couponBox.appendChild(couponForm);
        }

        if (couponMessage) {
            var couponStatus = document.createElement("p");
            couponStatus.className = "wa-coupon-status" +
                (activeCoupon ? " wa-coupon-status-success" : "");
            couponStatus.textContent = couponMessage;
            couponBox.appendChild(couponStatus);
        }
        content.appendChild(couponBox);

        var couponPercent = activeCoupon ? activeCoupon.percent : 0;
        var discountUsd = totalComplete
            ? roundCurrency(totalUsd * couponPercent / 100)
            : 0;
        var finalUsd = roundCurrency(totalUsd - discountUsd);
        var totalBox = document.createElement("div");
        totalBox.className = "wa-order-total";
        var summaryTitle = document.createElement("strong");
        summaryTitle.className = "wa-order-summary-title";
        summaryTitle.textContent = "Resumen de compra";
        totalBox.appendChild(summaryTitle);

        var unitCount = items.reduce(function (count, item) {
            return count + Number(item.quantity || 0);
        }, 0);

        function appendSummaryRow(labelText, valueText, className) {
            var row = document.createElement("div");
            row.className = "wa-order-summary-row" + (className ? " " + className : "");
            var label = document.createElement("span");
            label.textContent = labelText;
            var value = document.createElement("span");
            value.textContent = valueText;
            row.appendChild(label);
            row.appendChild(value);
            totalBox.appendChild(row);
        }

        appendSummaryRow(
            "Productos (" + unitCount + (unitCount === 1 ? " unidad)" : " unidades)"),
            totalComplete ? formatUsd(totalUsd) : "Pendiente de confirmar"
        );
        if (activeCoupon) {
            appendSummaryRow(
                "Cupón " + activeCoupon.code + " (" + couponPercent + "%)",
                totalComplete ? "−" + formatUsd(discountUsd) : "Pendiente de confirmar",
                "wa-order-summary-discount"
            );
        }
        appendSummaryRow("Envío", "Por coordinar", "wa-order-summary-shipping");

        var grandTotal = document.createElement("div");
        grandTotal.className = "wa-order-grand-total";
        var totalLabel = document.createElement("strong");
        totalLabel.textContent = "Total de productos";
        var totalValue = document.createElement("strong");
        totalValue.textContent = totalComplete ? formatUsd(finalUsd) : "Pendiente de confirmar";
        grandTotal.appendChild(totalLabel);
        grandTotal.appendChild(totalValue);
        totalBox.appendChild(grandTotal);

        var totalBolivars = document.createElement("strong");
        totalBolivars.className = "wa-order-total-bs";
        totalBolivars.textContent = totalComplete
            ? "Equivalente en Bs: " + formatBolivars(usdToBolivars(finalUsd))
            : "Equivalente en Bs: Pendiente de confirmar";
        totalBox.appendChild(totalBolivars);
        var taxNote = document.createElement("p");
        taxNote.textContent = "Tasa " + BOLIVAR_RATE_REFERENCE + ": 1 USD = " +
            formatBolivars(BOLIVARS_PER_USD) + ".";
        totalBox.appendChild(taxNote);
        var taxIncluded = document.createElement("p");
        taxIncluded.textContent = "IVA incluido. El envío se coordina por WhatsApp y no está incluido.";
        totalBox.appendChild(taxIncluded);
        content.appendChild(totalBox);

        var customerForm = document.createElement("form");
        customerForm.className = "wa-customer-form";
        customerForm.noValidate = true;
        var customerTitle = document.createElement("strong");
        customerTitle.className = "wa-customer-title";
        customerTitle.textContent = "Datos para tu pedido";
        customerForm.appendChild(customerTitle);

        function addCustomerSection(title, description) {
            var section = document.createElement("div");
            section.className = "wa-customer-section";
            var heading = document.createElement("strong");
            heading.className = "wa-customer-section-title";
            heading.textContent = title;
            section.appendChild(heading);
            if (description) {
                var text = document.createElement("p");
                text.className = "wa-customer-section-description";
                text.textContent = description;
                section.appendChild(text);
            }
            customerForm.appendChild(section);
        }

        function addCustomerField(labelText, name, type, value, required, options) {
            options = options || {};
            var label = document.createElement("label");
            label.className = "wa-customer-field" +
                (options.fullWidth ? " wa-customer-field-full" : "");
            label.textContent = labelText;
            var field = document.createElement(type === "textarea" ? "textarea" : "input");
            field.name = name;
            field.required = required;
            field.autocomplete = name === "email" ? "email" :
                name === "firstName" ? "given-name" :
                name === "lastName" ? "family-name" :
                name === "phone" ? "tel" :
                /Address$/.test(name) ? "street-address" : "off";
            if (type !== "textarea") {
                field.type = type;
            }
            if (options.placeholder) {
                field.placeholder = options.placeholder;
            }
            if (options.maxLength) {
                field.maxLength = options.maxLength;
            }
            field.value = value || "";
            label.appendChild(field);
            customerForm.appendChild(label);
            return field;
        }

        addCustomerField("Correo electrónico *", "email", "email", customerData.email, true, {
            fullWidth: true,
            placeholder: "tucorreo@ejemplo.com"
        });
        addCustomerField("Nombre *", "firstName", "text", customerData.firstName, true, {
            maxLength: 50
        });
        addCustomerField("Apellidos *", "lastName", "text", customerData.lastName, true, {
            maxLength: 50
        });

        var documentLabel = document.createElement("label");
        documentLabel.className = "wa-customer-field";
        documentLabel.textContent = "Tipo de documento";
        var documentType = document.createElement("select");
        documentType.name = "documentType";
        documentType.required = true;
        var documentPlaceholder = document.createElement("option");
        documentPlaceholder.value = "";
        documentPlaceholder.textContent = "Selecciona tipo de documento";
        documentType.appendChild(documentPlaceholder);
        [
            { value: "Nacional", label: "C.I. / C.C. (Documento nacional)" },
            { value: "Extranjero", label: "C.E. / Pasaporte (Documento extranjero)" }
        ].forEach(function (optionData) {
            var option = document.createElement("option");
            option.value = optionData.value;
            option.textContent = optionData.label;
            documentType.appendChild(option);
        });
        documentType.value = customerData.documentType;
        documentType.addEventListener("change", function () {
            documentNumber.pattern = this.value === "Nacional" ? "[0-9]{6,10}" : "";
            documentNumber.inputMode = this.value === "Nacional" ? "numeric" : "text";
            documentNumber.maxLength = this.value === "Nacional" ? 10 : 20;
            documentNumber.placeholder = this.value === "Nacional"
                ? "Sin puntos ni espacios"
                : "Número de documento";
            documentNumber.setCustomValidity("");
        });
        documentLabel.appendChild(documentType);
        customerForm.appendChild(documentLabel);

        var documentNumber = addCustomerField(
            "Número de documento",
            "documentNumber",
            "text",
            customerData.documentNumber,
            true,
            { placeholder: "Sin puntos ni espacios", maxLength: 10 }
        );
        documentNumber.inputMode = "numeric";
        documentNumber.pattern = "[0-9]{6,10}";
        if (customerData.documentType === "Extranjero") {
            documentNumber.inputMode = "text";
            documentNumber.pattern = "";
            documentNumber.maxLength = 20;
            documentNumber.placeholder = "Número de documento";
        }
        addCustomerField("Celular *", "phone", "tel", customerData.phone, true, {
            fullWidth: true,
            placeholder: "Ej. +58 412 123 4567"
        });

        addCustomerSection(
            "Dirección de facturación",
            "Aquí llegará tu pedido; abajo puedes indicar otra dirección."
        );
        addCustomerField(
            "Dirección *",
            "billingAddress",
            "text",
            customerData.billingAddress,
            true,
            { fullWidth: true, placeholder: "Calle, carrera, número..." }
        );
        addCustomerField(
            "Apto, torre, oficina (opcional)",
            "billingApartment",
            "text",
            customerData.billingApartment,
            false,
            { placeholder: "Ej. Torre 2 apto 503" }
        );
        addCustomerField(
            "Ciudad / Municipio *",
            "billingCity",
            "text",
            customerData.billingCity,
            true,
            { placeholder: "Escribe tu ciudad" }
        );

        var shippingToggle = document.createElement("label");
        shippingToggle.className = "wa-customer-address-toggle";
        var shippingCheckbox = document.createElement("input");
        shippingCheckbox.type = "checkbox";
        shippingCheckbox.name = "differentShippingAddress";
        shippingCheckbox.dataset.waCartAction = "different-address";
        shippingCheckbox.checked = customerData.differentShippingAddress;
        shippingToggle.appendChild(shippingCheckbox);
        var toggleText = document.createElement("span");
        toggleText.textContent = "¿Enviar a una dirección diferente?";
        shippingToggle.appendChild(toggleText);
        customerForm.appendChild(shippingToggle);

        if (customerData.differentShippingAddress) {
            addCustomerSection("Dirección de envío", "");
            addCustomerField(
                "Dirección *",
                "shippingAddress",
                "text",
                customerData.shippingAddress,
                true,
                { fullWidth: true, placeholder: "Calle, carrera, número..." }
            );
            addCustomerField(
                "Apto, torre, oficina (opcional)",
                "shippingApartment",
                "text",
                customerData.shippingApartment,
                false,
                { placeholder: "Ej. Torre 2 apto 503" }
            );
            addCustomerField(
                "Ciudad / Municipio *",
                "shippingCity",
                "text",
                customerData.shippingCity,
                true,
                { placeholder: "Escribe la ciudad de envío" }
            );
        }
        var customerNote = document.createElement("p");
        customerNote.className = "wa-customer-note";
        customerNote.textContent = "Estos datos se incluirán en el mensaje de tu pedido por WhatsApp.";
        customerForm.appendChild(customerNote);
        content.appendChild(customerForm);

        var payment = document.createElement("div");
        payment.className = "wa-order-payment";
        var label = document.createElement("label");
        label.htmlFor = "wa-order-method";
        label.textContent = "Método de pago";
        payment.appendChild(label);
        var select = document.createElement("select");
        select.id = "wa-order-method";
        var placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Elige cómo vas a pagar";
        select.appendChild(placeholder);
        paymentMethods.forEach(function (method) {
            var option = document.createElement("option");
            option.value = method;
            option.textContent = method;
            select.appendChild(option);
        });
        select.value = selectedPaymentMethod;
        payment.appendChild(select);
        content.appendChild(payment);
        content.appendChild(makeButton(
            "Revisar pedido",
            "send",
            "",
            "wa-order-send"
        ));
        var note = document.createElement("p");
        note.className = "wa-order-note";
        note.textContent = "El pedido se enviará por WhatsApp; no se realizará un cobro en esta página.";
        content.appendChild(note);
        container.appendChild(content);
    }

    function renderOrderConfirmation(items, totalUsd, totalComplete, discountUsd, finalUsd, unitCount) {
        var container = document.getElementById("innerPopUpCart");
        if (!container) {
            return;
        }

        container.textContent = "";
        var confirmation = document.createElement("section");
        confirmation.className = "wa-confirmation";
        confirmation.setAttribute("aria-labelledby", "wa-confirmation-title");

        var card = document.createElement("div");
        card.className = "wa-confirmation-card";
        card.appendChild(createCheckoutSteps(2));
        var icon = document.createElement("span");
        icon.className = "wa-confirmation-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "✓";
        card.appendChild(icon);

        var status = document.createElement("span");
        status.className = "wa-confirmation-status";
        status.textContent = "Pendiente de enviar";
        card.appendChild(status);

        var title = document.createElement("h2");
        title.id = "wa-confirmation-title";
        title.className = "wa-confirmation-title";
        title.textContent = "¡Tu pedido está listo!";
        title.tabIndex = -1;
        card.appendChild(title);

        var description = document.createElement("p");
        description.className = "wa-confirmation-description";
        description.textContent =
            "Revisa el resumen y continúa por WhatsApp. Editoon confirmará tu pedido al recibir tu mensaje.";
        card.appendChild(description);

        var list = document.createElement("ul");
        list.className = "wa-confirmation-items";
        items.forEach(function (item) {
            var row = document.createElement("li");
            row.className = "wa-confirmation-item";
            var info = document.createElement("div");
            info.className = "wa-confirmation-item-info";
            var itemTitle = document.createElement("strong");
            itemTitle.textContent = item.quantity + " × " + item.name;
            info.appendChild(itemTitle);
            if (item.details) {
                var details = document.createElement("span");
                details.textContent = item.details;
                info.appendChild(details);
            }
            var unitUsd = hasPrice(item) ? itemPriceToUsd(item) : null;
            var price = document.createElement("strong");
            price.className = "wa-confirmation-item-price";
            price.textContent = unitUsd === null
                ? "Pendiente"
                : formatUsd(roundCurrency(unitUsd * Number(item.quantity)));
            row.appendChild(info);
            row.appendChild(price);
            list.appendChild(row);
        });
        card.appendChild(list);

        var summary = document.createElement("div");
        summary.className = "wa-confirmation-summary";
        function appendSummaryRow(labelText, valueText, className) {
            var row = document.createElement("div");
            row.className = "wa-confirmation-summary-row" +
                (className ? " " + className : "");
            var label = document.createElement("span");
            label.textContent = labelText;
            var value = document.createElement("strong");
            value.textContent = valueText;
            row.appendChild(label);
            row.appendChild(value);
            summary.appendChild(row);
        }

        appendSummaryRow(
            "Productos (" + unitCount + (unitCount === 1 ? " unidad)" : " unidades)"),
            totalComplete ? formatUsd(totalUsd) : "Pendiente de confirmar"
        );
        if (activeCoupon) {
            appendSummaryRow(
                "Cupón " + activeCoupon.code + " (" + activeCoupon.percent + "%)",
                totalComplete ? "−" + formatUsd(discountUsd) : "Pendiente de confirmar",
                "wa-confirmation-discount"
            );
        }
        appendSummaryRow("Envío", "Por coordinar");
        var totalRow = document.createElement("div");
        totalRow.className = "wa-confirmation-grand-total";
        var totalLabel = document.createElement("strong");
        totalLabel.textContent = "Total de productos";
        var totalValue = document.createElement("strong");
        totalValue.textContent = totalComplete
            ? formatUsd(finalUsd)
            : "Pendiente de confirmar";
        totalRow.appendChild(totalLabel);
        totalRow.appendChild(totalValue);
        summary.appendChild(totalRow);
        if (totalComplete) {
            appendSummaryRow(
                "Equivalente en Bs",
                formatBolivars(usdToBolivars(finalUsd)),
                "wa-confirmation-bolivars"
            );
        }
        card.appendChild(summary);

        var note = document.createElement("p");
        note.className = "wa-confirmation-note";
        note.textContent =
            "IVA incluido. El envío se coordina por WhatsApp y no está incluido. Tu compra no queda confirmada hasta que Editoon responda.";
        card.appendChild(note);

        card.appendChild(makeButton(
            "Continuar por WhatsApp",
            "continue-whatsapp",
            "",
            "wa-confirmation-send"
        ));
        card.appendChild(makeButton(
            "Volver a editar el carrito",
            "back-to-cart",
            "",
            "wa-confirmation-back"
        ));
        confirmation.appendChild(card);
        container.appendChild(confirmation);
        title.focus();
    }

    function handleAction(event) {
        var button = event.target.closest
            ? event.target.closest("[data-wa-cart-action]")
            : null;
        if (!button) {
            return;
        }
        var action = button.dataset.waCartAction;
        var currentPaymentMethod = document.getElementById("wa-order-method");
        if (currentPaymentMethod) {
            selectedPaymentMethod = currentPaymentMethod.value;
        }
        if (action === "different-address") {
            customerData.differentShippingAddress = button.checked;
            render();
            return;
        }
        if (action === "coupon-toggle") {
            openCouponForm = !openCouponForm;
            couponMessage = "";
            render();
            if (openCouponForm) {
                window.setTimeout(function () {
                    var input = document.getElementById("wa-coupon-code");
                    if (input) {
                        input.focus();
                    }
                }, 50);
            }
            return;
        }
        if (action === "coupon-apply") {
            var input = document.getElementById("wa-coupon-code");
            var code = input ? input.value.trim().toUpperCase() : "";
            var percent = COUPONES[code];
            if (percent) {
                activeCoupon = { code: code, percent: Number(percent) };
                couponMessage = "Cupón aplicado: " + percent + "% de descuento.";
            } else {
                activeCoupon = null;
                couponMessage = code
                    ? "El cupón \"" + code + "\" no es válido."
                    : "Ingresa un código de cupón.";
            }
            render();
            return;
        }
        if (action === "back-to-cart") {
            render();
            return;
        }
        if (action === "continue-whatsapp") {
            if (!pendingWhatsAppUrl) {
                show_stock_feedback(button, "No se pudo preparar el enlace de WhatsApp. Revisa tu pedido e inténtalo de nuevo.");
                return;
            }
            var whatsappLink = document.createElement("a");
            whatsappLink.href = pendingWhatsAppUrl;
            whatsappLink.target = "_blank";
            whatsappLink.rel = "noopener noreferrer";
            document.body.appendChild(whatsappLink);
            whatsappLink.click();
            document.body.removeChild(whatsappLink);
            return;
        }
        if (action === "send") {
            var items = readItems();
            var unavailableItem = items.find(function (item) {
                var stock = stockLimit(item.id, item.details);
            return stock === null || item.quantity > stock;
            });
            if (unavailableItem) {
                var unavailableStock = stockLimit(unavailableItem.id, unavailableItem.details);
                show_stock_feedback(
                button,
                unavailableStock === null
                    ? "Falta configurar el stock de " + unavailableItem.name + "."
                    : "La cantidad de " + unavailableItem.name +
                        " supera las unidades disponibles."
                );
                return;
            }
            var customerForm = document.querySelector("#innerPopUpCart .wa-customer-form");
            var method = document.getElementById("wa-order-method");
            if (method) {
                selectedPaymentMethod = method.value;
            }
            if (customerForm) {
                [
                    "email",
                    "firstName",
                    "lastName",
                    "documentNumber",
                    "phone",
                    "billingAddress",
                    "billingCity"
                ].forEach(function (name) {
                    var field = customerForm.elements[name];
                    field.setCustomValidity(
                        field.value.trim() ? "" : "Completa este campo."
                    );
                });
                if (customerData.differentShippingAddress) {
                    ["shippingAddress", "shippingCity"].forEach(function (name) {
                        var field = customerForm.elements[name];
                        field.setCustomValidity(
                            field.value.trim() ? "" : "Completa este campo."
                        );
                    });
                }
                var nameTotal = customerForm.elements.firstName.value.trim().length +
                    customerForm.elements.lastName.value.trim().length;
                customerForm.elements.lastName.setCustomValidity(
                    nameTotal <= 50
                        ? ""
                        : "El nombre y los apellidos no pueden superar 50 caracteres."
                );
            }
            if (!customerForm || !customerForm.checkValidity()) {
                if (customerForm) {
                    customerForm.reportValidity();
                }
                return;
            }
            if (!items.length || !method || !method.value) {
                show_stock_feedback(button, "Agrega productos y elige un método de pago.");
                return;
            }
            customerData.email = customerForm.elements.email.value.trim();
            customerData.firstName = customerForm.elements.firstName.value.trim();
            customerData.lastName = customerForm.elements.lastName.value.trim();
            customerData.documentType = customerForm.elements.documentType.value;
            customerData.documentNumber = customerForm.elements.documentNumber.value.trim();
            customerData.phone = customerForm.elements.phone.value.trim();
            customerData.billingAddress = customerForm.elements.billingAddress.value.trim();
            customerData.billingApartment = customerForm.elements.billingApartment.value.trim();
            customerData.billingCity = customerForm.elements.billingCity.value.trim();
            customerData.differentShippingAddress =
                customerForm.elements.differentShippingAddress.checked;
            if (customerData.differentShippingAddress) {
                customerData.shippingAddress = customerForm.elements.shippingAddress.value.trim();
                customerData.shippingApartment =
                    customerForm.elements.shippingApartment.value.trim();
                customerData.shippingCity = customerForm.elements.shippingCity.value.trim();
            }
            var totalUsd = 0;
            var totalComplete = true;
            var unitCount = items.reduce(function (count, item) {
                return count + Number(item.quantity || 0);
            }, 0);
            var lines = items.map(function (item, index) {
                var unitUsd = hasPrice(item) ? itemPriceToUsd(item) : null;
                if (unitUsd !== null && Number.isFinite(unitUsd)) {
                    totalUsd += roundCurrency(unitUsd * Number(item.quantity));
                } else {
                    totalComplete = false;
                }
                return (index + 1) + ". *" + item.name + "*\n" +
                    "   Cantidad: " + item.quantity +
                    (unitUsd !== null && Number.isFinite(unitUsd)
                        ? "\n   Precio unitario: " + formatUsd(unitUsd) +
                            " / " + formatBolivars(usdToBolivars(unitUsd))
                        : "\n   Precio: pendiente de confirmar") +
                    (item.details ? "\n   Detalles: " + item.details : "");
            }).join("\n\n");
            var discountUsd = activeCoupon
                ? roundCurrency(totalUsd * activeCoupon.percent / 100)
                : 0;
            var finalUsd = roundCurrency(totalUsd - discountUsd);
            var message = [
                "*PEDIDO EDITOON*",
                "Hola, quiero realizar este pedido:",
                "",
                lines,
                "",
                "------------------------------",
                "*Unidades:* " + unitCount,
                "*Datos del cliente:*",
                "   Correo: " + customerData.email,
                "   Nombre: " + customerData.firstName + " " + customerData.lastName,
                "   Documento (" + customerData.documentType + "): " + customerData.documentNumber,
                "   Teléfono: " + customerData.phone,
                "   Dirección de facturación: " + customerData.billingAddress +
                    (customerData.billingApartment
                        ? ", " + customerData.billingApartment
                        : "") + ", " + customerData.billingCity,
                (customerData.differentShippingAddress
                    ? "   Dirección de envío: " + customerData.shippingAddress +
                        (customerData.shippingApartment
                            ? ", " + customerData.shippingApartment
                            : "") + ", " + customerData.shippingCity
                    : ""),
                "*Total de productos (IVA incluido):* " +
                    (totalComplete
                        ? formatUsd(finalUsd) + " / " + formatBolivars(usdToBolivars(finalUsd))
                        : "Pendiente de confirmar"),
                (activeCoupon
                    ? "*Cupón:* " + activeCoupon.code + " (-" +
                        activeCoupon.percent + "%)\n" +
                            "*Descuento:* " + formatUsd(discountUsd) +
                        " / " + formatBolivars(usdToBolivars(discountUsd))
                    : ""),
                "*IVA:* Incluido en los precios.",
                "*Tasa " + BOLIVAR_RATE_REFERENCE + ":* 1 USD = " +
                    formatBolivars(BOLIVARS_PER_USD) + ".",
                "*Método de pago:* " + method.value,
                "*Envío:* Por coordinar en este chat; no incluido en el total.",
                "",
                "¡Gracias!"
            ].join("\n");
            var whatsappUrl = new URL("https://wa.me/" + phone);
            whatsappUrl.searchParams.set("text", message);
            pendingWhatsAppUrl = whatsappUrl.toString();
            renderOrderConfirmation(
                items,
                totalUsd,
                totalComplete,
                discountUsd,
                finalUsd,
                unitCount
            );
            return;
        }

        var key = button.dataset.waCartKey;
        var items = readItems();
        var item = items.find(function (entry) {
            return entry.key === key;
        });
        if (!item) {
            return;
        }
        if (action === "remove" || (action === "decrease" && item.quantity <= 1)) {
            items = items.filter(function (entry) {
                return entry.key !== key;
            });
        } else if (action === "decrease") {
            item.quantity -= 1;
        } else if (action === "increase") {
            if (exceedsStock(item.id, item.details, item.quantity, 1, button)) {
                return;
            }
            item.quantity += 1;
        } else {
            return;
        }
        saveItems(items);
        render();
    }

    function addStyles() {
        if (document.getElementById("editoon-wa-cart-styles")) {
            return;
        }
        var style = document.createElement("style");
        style.id = "editoon-wa-cart-styles";
        style.textContent = ".wa-order-content{padding:18px 5% 28px;color:#21145f}" +
            ".wa-order-empty,.wa-order-warning{padding:18px 0;line-height:1.4}" +
            ".wa-order-warning{color:#9a2c2c}.wa-order-list{list-style:none;padding:0;margin:0}" +
            ".wa-order-item{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid rgba(33,20,95,.18)}" +
            ".wa-order-product{display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1}" +
            ".wa-order-image{width:72px;height:72px;flex:0 0 72px;object-fit:contain;border-radius:12px;background:#fff}" +
            ".wa-order-info{min-width:0;flex:1}.wa-order-title{display:block;line-height:1.25}" +
            ".wa-order-details,.wa-order-note{font-size:12px;line-height:1.4;margin-top:5px}" +
            ".wa-order-pricing{display:grid;gap:3px;margin-top:8px;font-size:13px}" +
            ".wa-order-total{margin-top:16px;padding:14px 0;border-top:2px solid rgba(33,20,95,.2)}" +
            ".wa-order-total strong{display:block;font-size:18px}.wa-order-total .wa-order-total-bs{font-size:16px;margin-top:3px}" +
            ".wa-order-total p{font-size:12px;margin:5px 0 0}" +
            ".wa-order-controls{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:0;width:164px;height:60px;margin-top:10px;padding:0 6px;border:1px solid #c3c3c3;border-radius:999px;background:#fff;box-shadow:0 4px 0 #b8b8b8,0 6px 12px rgba(0,0,0,.12)}" +
            ".wa-order-step{display:grid;flex:0 0 48px;place-items:center;height:58px;border:0;border-radius:999px;background:transparent;color:#9fc3e8;padding:0;cursor:pointer;font-size:21px;font-weight:700;transition:background-color .15s ease,transform .15s ease}" +
            ".wa-order-step:hover{background:#f3f8fc}.wa-order-step:active{transform:translateY(2px)}" +
            ".wa-order-remove{border:1px solid #21145f;border-radius:20px;background:#fff;color:#21145f;padding:5px 12px;cursor:pointer}" +
            ".wa-order-step:disabled{opacity:.5;cursor:not-allowed}" +
            ".wa-order-quantity{flex:1;min-width:18px;text-align:center;color:#21145f;font-size:16px;font-weight:700}.wa-order-remove{font-size:12px}" +
            ".wa-order-payment{display:grid;gap:8px;margin:18px 0 12px}" +
            ".wa-order-payment select{width:100%;min-height:42px;border:1px solid #21145f;border-radius:22px;background:#fff;color:#21145f;padding:0 12px}" +
            ".wa-order-send{width:100%;min-height:60px;border:1px solid #c3c3c3;border-radius:999px;background:#fff;color:#448bdb;padding:13px 16px;box-shadow:0 4px 0 #b8b8b8,0 6px 12px rgba(0,0,0,.12);font-weight:700;cursor:pointer;transition:transform .16s ease,box-shadow .16s ease,background-color .16s ease}" +
            ".wa-order-send:hover{transform:translateY(-2px);border-color:#aaa;background:#f8fbff;box-shadow:0 6px 0 #a6a6a6,0 8px 14px rgba(0,0,0,.16)}" +
            ".wa-order-send:active{transform:translateY(3px);box-shadow:0 1px 0 #999,0 2px 4px rgba(0,0,0,.14)}" +
            ".wa-order-note{text-align:center}";
        document.head.appendChild(style);
    }

    window.editoonWhatsAppCart = {
        addFromButton: addFromButton,
        addFromFormData: addFromFormData,
        change: change,
        getRemainingStock: remainingStock,
        render: render,
        setFromButton: setFromButton
    };

    addStyles();
    document.addEventListener("click", handleAction);
    function initializeCart() {
        syncUsdPriceLabels();
        render();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeCart);
    } else {
        initializeCart();
    }
})();

(function initializeFavoritesView() {
    var storageKey = "editoon-bracelet-favorites";
    var menuButton = null;
    var overlay = null;

    function getIds() {
        try {
            var ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
            return Array.isArray(ids) ? ids : [];
        } catch (error) {
            return [];
        }
    }

    function updateCount() {
        var count = getIds().length;
        document.querySelectorAll(".favoriteCount").forEach(function (element) {
            element.textContent = count;
        });
    }

    function closeDialog() {
        if (!overlay) return;
        overlay.classList.remove("is-open");
        if (menuButton) menuButton.setAttribute("aria-expanded", "false");
        var background = document.getElementById("backgroundBack");
        if (background) background.classList.remove("active");
    }

    function removeFavorite(id) {
        var ids = getIds().filter(function (value) { return value !== id; });
        try { localStorage.setItem(storageKey, JSON.stringify(ids)); } catch (error) {}
        window.dispatchEvent(new CustomEvent("editoon:favorites-changed"));
        renderFavorites();
    }

    function renderFavorites() {
        if (!overlay) return;
        var list = overlay.querySelector(".editoon-favorites-list");
        var ids = getIds();
        list.textContent = "";
        if (!ids.length) {
            var empty = document.createElement("p");
            empty.className = "editoon-favorite-empty";
            empty.textContent = "Aún no tienes productos favoritos.";
            list.appendChild(empty);
            updateCount();
            return;
        }
        ids.forEach(function (id) {
            var parts = String(id).split(":");
            var slug = parts[0];
            var variantId = parts[1] || "1";
            var product = window.EDITOON_PRODUCTS && window.EDITOON_PRODUCTS.find(function (item) {
                return item.slug === slug;
            });
            var variant = product && Array.isArray(product.variants)
                ? product.variants.find(function (item) { return item.id === variantId; })
                : null;
            if (!variant) return;
            var item = document.createElement("article");
            item.className = "editoon-favorite-item";
            var background = variant.background || "#f2d5b3";
            var productName = product.name || product.cardName || "Producto";
            var variantLabel = product.variantLabel || "variante";
            item.style.setProperty("--favorite-background", background);
            var image = document.createElement("img");
            image.src = new URL(variant.image, window.EDITOON_SITE_ROOT || new URL(".", window.location.href)).href;
            image.alt = productName + ", " + variant.name;
            image.style.background = background;
            var copy = document.createElement("div");
            copy.className = "editoon-favorite-details";
            var title = document.createElement("strong");
            title.textContent = productName;
            var subtitle = document.createElement("span");
            subtitle.textContent = variantLabel.charAt(0).toUpperCase() +
                variantLabel.slice(1) + ": " + variant.name;
            copy.appendChild(title);
            copy.appendChild(subtitle);
            var open = document.createElement("a");
            open.className = "editoon-favorite-open";
            var productUrl = new URL(product.slug + ".html", window.EDITOON_SITE_ROOT || new URL(".", window.location.href));
            productUrl.searchParams.set(product.variantQuery || "variant", variantId);
            open.href = productUrl.href;
            open.textContent = "Ver producto";
            copy.appendChild(open);
            var remove = document.createElement("button");
            remove.type = "button";
            remove.className = "editoon-favorite-remove";
            remove.textContent = "";
            remove.setAttribute("aria-label", "Eliminar " + productName + " " + variant.name + " de favoritos");
            remove.title = "Eliminar de favoritos";
            remove.addEventListener("click", function () { removeFavorite(id); });
            item.appendChild(image);
            item.appendChild(copy);
            item.appendChild(remove);
            list.appendChild(item);
        });
        updateCount();
    }

    function openDialog() {
        renderFavorites();
        var cart = document.getElementById("cartBox");
        if (cart) cart.classList.remove("active");
        overlay.classList.add("is-open");
        if (menuButton) menuButton.setAttribute("aria-expanded", "true");
        var background = document.getElementById("backgroundBack");
        if (background) background.classList.add("active");
        overlay.querySelector(".editoon-favorites-close").focus();
    }

    function createDialog() {
        overlay = document.createElement("div");
        overlay.className = "editoon-favorites-panel";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-labelledby", "editoon-favorites-title");
        overlay.innerHTML =
            '<header class="editoon-favorites-header">' +
                '<button type="button" class="editoon-favorites-close" aria-label="Cerrar favoritos">Seguir navegando</button>' +
                '<h2 id="editoon-favorites-title">Mis favoritos</h2>' +
            '</header>' +
            '<div class="editoon-favorites-list"></div>';
        document.body.appendChild(overlay);
        overlay.querySelector(".editoon-favorites-close").addEventListener("click", closeDialog);
        var background = document.getElementById("backgroundBack");
        if (background) {
            background.addEventListener("wheel", function (event) {
                if (overlay.classList.contains("is-open")) event.preventDefault();
            }, { passive: false });
        }
        document.addEventListener("click", function (event) {
            if (event.target && event.target.id === "backgroundBack" && overlay.classList.contains("is-open")) {
                closeDialog();
            }
        });
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeDialog();
        });
    }

    function initialize() {
        menuButton = document.getElementById("editoonFavoriteMenu");
        if (!menuButton) return;
        createDialog();
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.addEventListener("click", openDialog);
        window.addEventListener("editoon:favorites-changed", function () {
            updateCount();
            if (overlay && overlay.classList.contains("is-open")) renderFavorites();
        });
        window.addEventListener("storage", function (event) {
            if (event.key === storageKey) {
                updateCount();
                if (overlay && overlay.classList.contains("is-open")) renderFavorites();
            }
        });
        updateCount();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }
})();
