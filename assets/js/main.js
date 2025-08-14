(function ($) {
	"use strict";

    jQuery(document).ready(function($){


        //===== Responsive Menu Start
        $(".menu_trigger").click(function(){
            $(".header-right-wrap").addClass("active");
        });
        $(".menu_x").click(function(){
            $(".header-right-wrap").removeClass("active");
        });
         //===== Responsive Menu End




         //===== Sticky Menu-Bar Start
         $(window).on('scroll',function(event) {    
            var scroll = $(window).scrollTop();
             if (scroll < 10) {
                 $(".header-area").removeClass("sticky");
             }else{
                 $(".header-area").addClass("sticky");
             }
         });
        //===== Sticky Menu-Bar End



        // Nice_select Plugin Active Start
			$(document).ready(function() {
                $('select').niceSelect();
                });
        // Nice_select Plugin Active End


        $("#country_selector").countrySelect({
            responsiveDropdown: true
          });
		
	});



    jQuery(window).load(function(){


    });


}(jQuery));	