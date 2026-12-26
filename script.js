$(document).ready(function () {

    // Mobile Navigation Menu
    $(".menu-toggle").click(function () {

        $("nav").toggleClass("active");

        let isOpen = $("nav").hasClass("active");

        $(this).attr("aria-expanded", isOpen);

    });


    // Close menu when clicking a navigation link
    $("nav a").click(function () {

        $("nav").removeClass("active");

        $(".menu-toggle").attr("aria-expanded", "false");

    });


    // Smooth Scrolling
    $("a[href^='#']").click(function (event) {

        let target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {

            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top
            }, 600);

        }

    });

});