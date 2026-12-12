$(document).ready(function() {

    var titleGroupTerms = $(".titleGroupTerms");
    var groupTextTerms = $(".groupTextTerms");
    var infoContGroupTerms = $(".infoContGroupTerms");
    var innerTextTerms  = $(".innerTextTerms");


    titleGroupTerms.click(function(){
        let divVariableHeight = $(this).next();
        let elementSetHeight = divVariableHeight.children();
        let _height = 0;

        elementSetHeight.each(function(){
            let mBottom = parseFloat($(this).css("marginBottom"));
            _height +=$(this).outerHeight(true);
            _height += mBottom;
        })
        


        if(!$(this).parent().hasClass("active")){
            groupTextTerms.removeClass("active");
            $(this).parent().addClass("active");
            infoContGroupTerms.css("maxHeight", "0px");
            divVariableHeight.css("maxHeight", (_height+30)+"px");
            setTimeout(() => {
                $([document.documentElement, document.body]).animate({
                    scrollTop: $(this).parent().offset().top - 110
                }, 1500);
            }, 500);
           
        }else{
            groupTextTerms.removeClass("active");
            $(this).parent().removeClass("active");
            divVariableHeight.css("maxHeight", "0px");
            infoContGroupTerms.css("maxHeight", "0px");
            
        }

        

    })


    // Repeat clouds


    var cloudsContainer = $(".cloudsContainer");

    let screenWidth = $(window).width();
    let screenHeight = $(window).height();
    let totalHeight = [];
    let pHeight = 0;

    infoContGroupTerms.each(function(){
        let children = $(this).children();

        pHeight = 0;

        children.each(function(){
            pHeight += $(this).height();           
        })

        totalHeight.push(pHeight);

        
    }) 
    let maxHeight = Math.max(...totalHeight);

    let heightCloud = screenWidth * 0.12;

    cloudsContainer.each(function(){
        let _containerHeight = ($(this).height() + heightCloud) + maxHeight;
        let counter = 0;
        for (let index = 0; index < _containerHeight; index+=heightCloud) {
            counter++;
        
            let randomNumber = Math.floor(Math.random() * (4 - 1 + 1) + 1);
            let cloudHTML = `<div class="bg-ct cloudSec cloud-${Math.floor(Math.random() * (5 - 1 + 1) + 1)} customCloud width-${randomNumber}" style="top:${index}px; z-index:0; left: ${Math.floor(Math.random() * ((heightCloud * 0.7) - 0 + 1) + 0)}px;"></div>`;
            $(this).append(cloudHTML);
        }    
    })

    $(".customCloud").each(function(){
        if($(this).hasClass("width-1")){
            $(this).width(screenWidth * 0.045);
            $(this).height(screenWidth * 0.045);
        }

        if($(this).hasClass("width-2")){
            $(this).width(screenWidth * 0.075);
            $(this).height(screenWidth * 0.075);
        }

        if($(this).hasClass("width-3")){
            $(this).width(screenWidth * 0.095);
            $(this).height(screenWidth * 0.095);
        }

        if($(this).hasClass("width-4")){
            $(this).width(screenWidth * 0.12);
            $(this).height(screenWidth * 0.12);
        }

        if($(this).hasClass("width-5")){
            $(this).width(screenWidth * 0.15);
            $(this).height(screenWidth * 0.15);
        }

        if($(this).hasClass("width-6")){
            $(this).width(screenWidth * 0.17);
            $(this).height(screenWidth * 0.17);
        }

    });

    $(window).resize(function(){
        screenWidth = $(window).width();
        screenHeight = $(window).height();
        resizeCustomClouds();
        $(".customCloud").each(function(){
                if($(this).hasClass("width-1")){
                    $(this).width(screenWidth * 0.045);
                    $(this).height(screenWidth * 0.045);
                }
        
                if($(this).hasClass("width-2")){
                    $(this).width(screenWidth * 0.075);
                    $(this).height(screenWidth * 0.075);
                }
        
                if($(this).hasClass("width-3")){
                    $(this).width(screenWidth * 0.095);
                    $(this).height(screenWidth * 0.095);
                }
        
                if($(this).hasClass("width-4")){
                    $(this).width(screenWidth * 0.12);
                    $(this).height(screenWidth * 0.12);
                }
    
                if($(this).hasClass("width-5")){
                    $(this).width(screenWidth * 0.15);
                    $(this).height(screenWidth * 0.15);
                }
    
                if($(this).hasClass("width-6")){
                    $(this).width(screenWidth * 0.17);
                    $(this).height(screenWidth * 0.17);
                }
    
            });
    })

    function resizeCustomClouds(){
        totalHeight = [];
        heightCloud = screenWidth * 0.12;
        

        infoContGroupTerms.each(function(){
            let children = $(this).children();
    
            pHeight = 0;
    
            children.each(function(){
                pHeight += $(this).height();           
            })
    
            totalHeight.push(pHeight)   
            
        }) 

        cloudsContainer.each(function(){
            let _containerHeight = $(this).height() + heightCloud;
            let counter = 0;
            let childrensClouds = $(this).find(".customCloud");
            for (let index = 0; index < _containerHeight; index+=heightCloud) {
                
                $(childrensClouds[counter]).css({
                    "top": index+"px",
                    "left": Math.floor(Math.random() * ((heightCloud * 0.3) - 0 + 1) + 0)+"px"
                });
                counter++;
            }    
        })
          
    }


})

