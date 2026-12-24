

$(function () {

    "use strict";

    /***************************

    swup

    ***************************/
    const options = {
        containers: ['#swupMain', '#swupMenu'],
        animateHistoryBrowsing: true,
        linkSelector: 'a:not([data-no-swup]):not([target="_blank"]):not([href^="http://"]):not([href^="https://"]):not([href^="mailto:"]):not([href^="tel:"]):not([href^="#"])',
        animationSelector: '[class="mil-main-transition"]',
        cache: false
    };
    const swup = new Swup(options);

    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);


    var accent = 'rgba(255, 152, 0, 1)';
    var dark = '#000';
    var light = '#fff';



    // the script in <head> adds .mil-seen when this visitor already saw the intro
    if (!document.documentElement.classList.contains('mil-seen')) {
        var timeline = gsap.timeline();

        timeline.to(".mil-preloader-animation", {
            opacity: 1,
        });

        timeline.fromTo(
            ".mil-animation-1 .mil-h3", {
            y: "30px",
            opacity: 0
        }, {
            y: "0px",
            opacity: 1,
            stagger: 0.4
        },
        );

        timeline.to(".mil-animation-1 .mil-h3", {
            opacity: 0,
            y: '-30',
        }, "+=.3");

        timeline.fromTo(".mil-reveal-box", 0.1, {
            opacity: 0,
        }, {
            opacity: 1,
            x: '-30',
        });

        timeline.to(".mil-reveal-box", 0.45, {
            width: "100%",
            x: 0,
        }, "+=.1");
        timeline.to(".mil-reveal-box", {
            right: "0"
        });
        timeline.to(".mil-reveal-box", 0.3, {
            width: "0%"
        });
        timeline.fromTo(".mil-animation-2 .mil-h3", {
            opacity: 0,
        }, {
            opacity: 1,
        }, "-=.5");
        timeline.to(".mil-animation-2 .mil-h3", 0.6, {
            opacity: 0,
            y: '-30'
        }, "+=.5");
        timeline.to(".mil-preloader", 0.8, {
            opacity: 0,
            ease: 'sine',
        }, "+=.2");
        timeline.fromTo(".mil-up", 0.8, {
            opacity: 0,
            y: 40,
            scale: .98,
            ease: 'sine',

        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            onComplete: function () {
                $('.mil-preloader').addClass("mil-hidden");
            },
        }, "-=1");
    }

    function scrollToHash(hash, duration) {
        if (!hash || hash.length < 2 || hash === '#.') return false;
        var el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (!el) return false;
        var offset = $(window).width() < 1200 ? 90 : 0;
        $('html, body').animate({
            scrollTop: $(el).offset().top - offset
        }, duration);
        return true;
    }

    $(document).on('click', 'a[href^="#"]', function (event) {
        event.preventDefault();
        scrollToHash($.attr(this, 'href'), 400);
    });

    if (window.location.hash) {
        setTimeout(function () { scrollToHash(window.location.hash, 600); }, 1200);
    }

    $(document).ready(function () {
        $(".mil-arrow").clone().appendTo(".mil-arrow-place");
        $(".mil-dodecahedron").clone().appendTo(".mil-animation");
        $(".mil-lines").clone().appendTo(".mil-lines-place");
        $(".mil-main-menu ul li.mil-active > a").clone().appendTo(".mil-current-page");
    });


    let groups = gsap.utils.toArray(".mil-accordion-group");
    let menus = gsap.utils.toArray(".mil-accordion-menu");
    let menuToggles = groups.map(createAnimation);

    menus.forEach((menu) => {
        menu.addEventListener("click", () => toggleMenu(menu));
    });

    function toggleMenu(clickedMenu) {
        menuToggles.forEach((toggleFn) => toggleFn(clickedMenu));
    }

    function createAnimation(element) {
        let menu = element.querySelector(".mil-accordion-menu");
        let box = element.querySelector(".mil-accordion-content");
        let symbol = element.querySelector(".mil-symbol");
        let minusElement = element.querySelector(".mil-minus");
        let plusElement = element.querySelector(".mil-plus");

        gsap.set(box, {
            height: "auto",
        });

        let animation = gsap
            .timeline()
            .from(box, {
                height: 0,
                duration: 0.4,
                ease: "sine"
            })
            .from(minusElement, {
                duration: 0.4,
                autoAlpha: 0,
                ease: "none",
            }, 0)
            .to(plusElement, {
                duration: 0.4,
                autoAlpha: 0,
                ease: "none",
            }, 0)
            .to(symbol, {
                background: accent,
                ease: "none",
            }, 0)
            .reverse();

        return function (clickedMenu) {
            if (clickedMenu === menu) {
                animation.reversed(!animation.reversed());
            } else {
                animation.reverse();
            }
        };
    }

    const btt = document.querySelector(".mil-back-to-top .mil-link");

    gsap.set(btt, {
        x: -30,
        opacity: 0,
    });

    gsap.to(btt, {
        x: 0,
        opacity: 1,
        ease: 'sine',
        scrollTrigger: {
            trigger: "body",
            start: "top -40%",
            end: "top -40%",
            toggleActions: "play none reverse none"
        }
    });

    const cursor = document.querySelector('.mil-ball');

    gsap.set(cursor, {
        xPercent: -50,
        yPercent: -50,
    });

    document.addEventListener('pointermove', movecursor);

    function movecursor(e) {
        gsap.to(cursor, {
            duration: 0.6,
            ease: 'sine',
            x: e.clientX,
            y: e.clientY,
        });
    }

    $('.mil-drag, .mil-more, .mil-choose').mouseover(function () {
        gsap.to($(cursor), .2, {
            width: 90,
            height: 90,
            opacity: 1,
            ease: 'sine',
        });
    });

    $('.mil-drag, .mil-more, .mil-choose').mouseleave(function () {
        gsap.to($(cursor), .2, {
            width: 20,
            height: 20,
            opacity: .1,
            ease: 'sine',
        });
    });

    $('.mil-accent-cursor').mouseover(function () {
        gsap.to($(cursor), .2, {
            background: accent,
            ease: 'sine',
        });
        $(cursor).addClass('mil-accent');
    });

    $('.mil-accent-cursor').mouseleave(function () {
        gsap.to($(cursor), .2, {
            background: dark,
            ease: 'sine',
        });
        $(cursor).removeClass('mil-accent');
    });

    $('.mil-drag').mouseover(function () {
        gsap.to($('.mil-ball .mil-icon-1'), .2, {
            scale: '1',
            ease: 'sine',
        });
    });

    $('.mil-drag').mouseleave(function () {
        gsap.to($('.mil-ball .mil-icon-1'), .2, {
            scale: '0',
            ease: 'sine',
        });
    });

    $('.mil-more').mouseover(function () {
        gsap.to($('.mil-ball .mil-more-text'), .2, {
            scale: '1',
            ease: 'sine',
        });
    });

    $('.mil-more').mouseleave(function () {
        gsap.to($('.mil-ball .mil-more-text'), .2, {
            scale: '0',
            ease: 'sine',
        });
    });

    $('.mil-choose').mouseover(function () {
        gsap.to($('.mil-ball .mil-choose-text'), .2, {
            scale: '1',
            ease: 'sine',
        });
    });

    $('.mil-choose').mouseleave(function () {
        gsap.to($('.mil-ball .mil-choose-text'), .2, {
            scale: '0',
            ease: 'sine',
        });
    });

    $('a:not(".mil-choose , .mil-more , .mil-drag , .mil-accent-cursor"), input , textarea, .mil-accordion-menu').mouseover(function () {
        gsap.to($(cursor), .2, {
            scale: 0,
            ease: 'sine',
        });
        gsap.to($('.mil-ball svg'), .2, {
            scale: 0,
        });
    });

    $('a:not(".mil-choose , .mil-more , .mil-drag , .mil-accent-cursor"), input, textarea, .mil-accordion-menu').mouseleave(function () {
        gsap.to($(cursor), .2, {
            scale: 1,
            ease: 'sine',
        });

        gsap.to($('.mil-ball svg'), .2, {
            scale: 1,
        });
    });

    $('body').mousedown(function () {
        gsap.to($(cursor), .2, {
            scale: .1,
            ease: 'sine',
        });
    });
    $('body').mouseup(function () {
        gsap.to($(cursor), .2, {
            scale: 1,
            ease: 'sine',
        });
    });

    function setMenu(open) {
        $('.mil-menu-btn').toggleClass('mil-active', open).attr('aria-expanded', String(open));
        $('.mil-menu, .mil-menu-frame').toggleClass('mil-active', open);
    }

    $('.mil-menu-btn').on("click", function () {
        const open = !$('.mil-menu-frame').hasClass('mil-active');
        setMenu(open);
        // on wide screens the open menu covers the first button, so move focus to the visible one
        const target = $(open ? '.mil-menu-frame .mil-menu-btn' : '.mil-frame .mil-menu-btn').filter(':visible')[0];
        if (target) target.focus({ preventScroll: true });
    });

    $(document).on('keydown', function (e) {
        if (e.key !== 'Escape' || !$('.mil-menu-frame').hasClass('mil-active')) return;
        setMenu(false);
        $('.mil-frame .mil-menu-btn')[0].focus({ preventScroll: true });
    });

    $('.mil-has-children a').on('click', function () {
        $('.mil-has-children ul').removeClass('mil-active');
        $('.mil-has-children a').removeClass('mil-active');
        $(this).toggleClass('mil-active');
        $(this).next().toggleClass('mil-active');
    });

    gsap.to('.mil-progress', {
        height: '100%',
        ease: 'sine',
        scrollTrigger: {
            scrub: 0.3
        }
    });


    const appearance = document.querySelectorAll(".mil-up");

    appearance.forEach((section) => {
        gsap.fromTo(section, {
            opacity: 0,
            y: 40,
            scale: .98,
            ease: 'sine',

        }, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: .4,
            scrollTrigger: {
                trigger: section,
                toggleActions: 'play none none reverse',
            }
        });
    });
    // the reveals above now control these elements
    document.documentElement.classList.remove('mil-wait');

    const scaleImage = document.querySelectorAll(".mil-scale");

    scaleImage.forEach((section) => {
        var value1 = $(section).data("value-1");
        var value2 = $(section).data("value-2");
        gsap.fromTo(section, {
            ease: 'sine',
            scale: value1,

        }, {
            scale: value2,
            scrollTrigger: {
                trigger: section,
                scrub: true,
                toggleActions: 'play none none reverse',
            }
        });
    });

    const parallaxImage = document.querySelectorAll(".mil-parallax");


    if ($(window).width() > 960) {
        parallaxImage.forEach((section) => {
            var value1 = $(section).data("value-1");
            var value2 = $(section).data("value-2");
            gsap.fromTo(section, {
                ease: 'sine',
                y: value1,

            }, {
                y: value2,
                scrollTrigger: {
                    trigger: section,
                    scrub: true,
                    toggleActions: 'play none none reverse',
                }
            });
        });
    }

    const rotate = document.querySelectorAll(".mil-rotate");

    rotate.forEach((section) => {
        var value = $(section).data("value");
        gsap.fromTo(section, {
            ease: 'sine',
            rotate: 0,

        }, {
            rotate: value,
            scrollTrigger: {
                trigger: section,
                scrub: true,
                toggleActions: 'play none none reverse',
            }
        });
    });
    /***************************

    fancybox

    ***************************/
    $('[data-fancybox="gallery"]').fancybox({
        buttons: [
            "slideShow",
            "zoom",
            "fullScreen",
            "close"
        ],
        loop: false,
        protect: true
    });
    $.fancybox.defaults.hash = false;
    /***************************

    reviews slider

    ***************************/

    var reviewsAutoplayTimer = null;
    function initReviewsSlider() {
        // Always clear any pending tick first, so a timer from a previous page
        // (e.g. after a Swup transition) never fires against a detached slider.
        if (reviewsAutoplayTimer) {
            clearTimeout(reviewsAutoplayTimer);
            reviewsAutoplayTimer = null;
        }

        var $slider = $('.mil-reviews-slider');
        if (!$slider.length) return;

        var menu = [
            '<div class="mil-custom-dot mil-slide-1"></div>',
            '<div class="mil-custom-dot mil-slide-2"></div>',
            '<div class="mil-custom-dot mil-slide-3"></div>',
            '<div class="mil-custom-dot mil-slide-4"></div>'
        ];

        var AUTOPLAY_DELAY = 3900; // Optimal ~4s reading time (3800-4000ms)
        var TRANSITION_SPEED = 600; // Snappy, crisp 600ms crossfade
        var isHovered = false;

        var mySwiper = new Swiper('.mil-reviews-slider', {
            pagination: {
                el: '.mil-revi-pagination',
                clickable: true,
                renderBullet: function (index, className) {
                    var dot = menu[index] || ('<div class="mil-custom-dot mil-slide-' + (index + 1) + '"></div>');
                    return '<span class="' + className + '">' + dot + '</span>';
                },
            },
            speed: TRANSITION_SPEED,
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            loop: false,
        });

        function clearAutoplayTimer() {
            if (reviewsAutoplayTimer) {
                clearTimeout(reviewsAutoplayTimer);
                reviewsAutoplayTimer = null;
            }
        }

        function scheduleNextSlide() {
            clearAutoplayTimer();
            if (isHovered) return; // Do not schedule while user is actively hovering over review text

            reviewsAutoplayTimer = setTimeout(function () {
                if (!mySwiper || mySwiper.destroyed || isHovered) return;
                var total = mySwiper.slides ? mySwiper.slides.length : menu.length;
                if (total <= 1) return;
                var nextIndex = (mySwiper.activeIndex + 1) % total;
                mySwiper.slideTo(nextIndex, TRANSITION_SPEED);
            }, AUTOPLAY_DELAY);
        }

        // When transition completes (via autoplay, bullet click, or arrow click), schedule next tick
        mySwiper.on('slideChangeTransitionEnd', function () {
            scheduleNextSlide();
        });

        // Wrap-around arrow navigation with immediate slideTo and clean timer reset
        $('.mil-revi-next').off('click.reviews').on('click.reviews', function (e) {
            e.preventDefault();
            if (!mySwiper || mySwiper.destroyed) return;
            clearAutoplayTimer();
            var total = mySwiper.slides ? mySwiper.slides.length : menu.length;
            var nextIndex = (mySwiper.activeIndex + 1) % total;
            mySwiper.slideTo(nextIndex, TRANSITION_SPEED);
            scheduleNextSlide();
        });

        $('.mil-revi-prev').off('click.reviews').on('click.reviews', function (e) {
            e.preventDefault();
            if (!mySwiper || mySwiper.destroyed) return;
            clearAutoplayTimer();
            var total = mySwiper.slides ? mySwiper.slides.length : menu.length;
            var prevIndex = (mySwiper.activeIndex - 1 + total) % total;
            mySwiper.slideTo(prevIndex, TRANSITION_SPEED);
            scheduleNextSlide();
        });

        // Clear timer immediately on pagination bullet click to prevent mid-animation ticks
        $(document).off('click.reviewsBullet', '.mil-revi-pagination .swiper-pagination-bullet')
            .on('click.reviewsBullet', '.mil-revi-pagination .swiper-pagination-bullet', function () {
                clearAutoplayTimer();
            });

        // Hover-pause ONLY when hovering directly over the review text/card area
        $slider
            .off('mouseenter.reviews mouseleave.reviews')
            .on('mouseenter.reviews', function () {
                isHovered = true;
                clearAutoplayTimer();
            })
            .on('mouseleave.reviews', function () {
                isHovered = false;
                scheduleNextSlide();
            });

        // Start initial cycle
        scheduleNextSlide();
    }

    initReviewsSlider();

    /***************************

    infinite slider

    ***************************/
    var infiniteResumeTimer = null;
    function initInfiniteSlider() {
        if (infiniteResumeTimer) {
            clearTimeout(infiniteResumeTimer);
            infiniteResumeTimer = null;
        }

        var $infinite = $('.mil-infinite-show');
        if (!$infinite.length) return;

        var PAUSE_AFTER_CLICK_MS = 3000; // Pause 3s on click/interaction, then resume smoothly
        var infiniteSwiper = new Swiper('.mil-infinite-show', {
            slidesPerView: 2,
            spaceBetween: 30,
            speed: 5000,
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
            },
            loop: true,
            freeMode: true,
            breakpoints: {
                992: {
                    slidesPerView: 4,
                },
            },
        });

        function pauseThenResume() {
            if (!infiniteSwiper || infiniteSwiper.destroyed) return;
            if (infiniteResumeTimer) {
                clearTimeout(infiniteResumeTimer);
                infiniteResumeTimer = null;
            }
            if (infiniteSwiper.autoplay && infiniteSwiper.autoplay.running) {
                infiniteSwiper.autoplay.stop();
            }
            // Freeze right at the current visual position and unlock Swiper's animating flag
            var currentTranslate = infiniteSwiper.getTranslate();
            infiniteSwiper.setTransition(0);
            infiniteSwiper.setTranslate(currentTranslate);
            infiniteSwiper.updateProgress(currentTranslate);
            infiniteSwiper.updateActiveIndex();
            infiniteSwiper.animating = false;
            if (infiniteSwiper.autoplay) {
                infiniteSwiper.autoplay.paused = false;
            }

            infiniteResumeTimer = setTimeout(function () {
                infiniteResumeTimer = null;
                if (!infiniteSwiper || infiniteSwiper.destroyed) return;
                infiniteSwiper.animating = false;
                if (infiniteSwiper.autoplay) {
                    infiniteSwiper.autoplay.paused = false;
                }
                // Force reflow so switching from 0ms to 5000ms always fires a real CSS transition
                if (infiniteSwiper.$wrapperEl && infiniteSwiper.$wrapperEl[0]) {
                    void infiniteSwiper.$wrapperEl[0].offsetWidth;
                }
                if (infiniteSwiper.autoplay) {
                    infiniteSwiper.autoplay.start();
                }
            }, PAUSE_AFTER_CLICK_MS);
        }

        $infinite
            .off('click.infinite')
            .on('click.infinite', function () {
                pauseThenResume();
            });

        infiniteSwiper.on('touchEnd', function () {
            pauseThenResume();
        });
    }

    initInfiniteSlider();

    /***************************

    portfolio slider

    ***************************/
    var swiper = new Swiper('.mil-portfolio-slider', {
        slidesPerView: 1,
        spaceBetween: 0,
        speed: 800,
        parallax: true,
        mousewheel: {
            enable: true
        },
        navigation: {
            nextEl: '.mil-portfolio-next',
            prevEl: '.mil-portfolio-prev',
        },
        pagination: {
            el: '.swiper-portfolio-pagination',
            type: 'fraction',
        },
    });
    /***************************

    1 item slider

    ***************************/
    var swiper = new Swiper('.mil-1-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        speed: 800,
        parallax: true,
        navigation: {
            nextEl: '.mil-portfolio-next',
            prevEl: '.mil-portfolio-prev',
        },
        pagination: {
            el: '.swiper-portfolio-pagination',
            type: 'fraction',
        },
    });
    /***************************

    2 item slider

    ***************************/
    var swiper = new Swiper('.mil-2-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        speed: 800,
        parallax: true,
        navigation: {
            nextEl: '.mil-portfolio-next',
            prevEl: '.mil-portfolio-prev',
        },
        pagination: {
            el: '.swiper-portfolio-pagination',
            type: 'fraction',
        },
        breakpoints: {
            992: {
                slidesPerView: 2,
            },
        },
    });

    /*----------------------------------------------------------
    ------------------------------------------------------------

    REINIT

    ------------------------------------------------------------
    ----------------------------------------------------------*/
    document.addEventListener("swup:contentReplaced", function () {

        $('html, body').animate({
            scrollTop: 0,
        }, 0);

        // honour #anchors (e.g. client-portal#package-2) after a page transition
        if (window.location.hash) {
            setTimeout(function () { scrollToHash(window.location.hash, 600); }, 400);
        }

        gsap.to('.mil-progress', {
            height: 0,
            ease: 'sine',
            onComplete: () => {
                ScrollTrigger.refresh()
            },
        });
        /***************************

         menu

        ***************************/
        setMenu(false);
        /***************************

        append

        ***************************/
        $(document).ready(function () {
            $(".mil-arrow-place .mil-arrow, .mil-animation .mil-dodecahedron, .mil-lines-place .mil-lines, .mil-current-page a").remove();
            $(".mil-arrow").clone().appendTo(".mil-arrow-place");
            $(".mil-dodecahedron").clone().appendTo(".mil-animation");
            $(".mil-lines").clone().appendTo(".mil-lines-place");
            $(".mil-main-menu ul li.mil-active > a").clone().appendTo(".mil-current-page");
        });
        /***************************

        accordion

        ***************************/

        let groups = gsap.utils.toArray(".mil-accordion-group");
        let menus = gsap.utils.toArray(".mil-accordion-menu");
        let menuToggles = groups.map(createAnimation);

        menus.forEach((menu) => {
            menu.addEventListener("click", () => toggleMenu(menu));
        });

        function toggleMenu(clickedMenu) {
            menuToggles.forEach((toggleFn) => toggleFn(clickedMenu));
        }

        function createAnimation(element) {
            let menu = element.querySelector(".mil-accordion-menu");
            let box = element.querySelector(".mil-accordion-content");
            let symbol = element.querySelector(".mil-symbol");
            let minusElement = element.querySelector(".mil-minus");
            let plusElement = element.querySelector(".mil-plus");

            gsap.set(box, {
                height: "auto",
            });

            let animation = gsap
                .timeline()
                .from(box, {
                    height: 0,
                    duration: 0.4,
                    ease: "sine"
                })
                .from(minusElement, {
                    duration: 0.4,
                    autoAlpha: 0,
                    ease: "none",
                }, 0)
                .to(plusElement, {
                    duration: 0.4,
                    autoAlpha: 0,
                    ease: "none",
                }, 0)
                .to(symbol, {
                    background: accent,
                    ease: "none",
                }, 0)
                .reverse();

            return function (clickedMenu) {
                if (clickedMenu === menu) {
                    animation.reversed(!animation.reversed());
                } else {
                    animation.reverse();
                }
            };
        }

        /***************************

        cursor

        ***************************/

        $('.mil-drag, .mil-more, .mil-choose').mouseover(function () {
            gsap.to($(cursor), .2, {
                width: 90,
                height: 90,
                opacity: 1,
                ease: 'sine',
            });
        });

        $('.mil-drag, .mil-more, .mil-choose').mouseleave(function () {
            gsap.to($(cursor), .2, {
                width: 20,
                height: 20,
                opacity: .1,
                ease: 'sine',
            });
        });

        $('.mil-accent-cursor').mouseover(function () {
            gsap.to($(cursor), .2, {
                background: accent,
                ease: 'sine',
            });
            $(cursor).addClass('mil-accent');
        });

        $('.mil-accent-cursor').mouseleave(function () {
            gsap.to($(cursor), .2, {
                background: dark,
                ease: 'sine',
            });
            $(cursor).removeClass('mil-accent');
        });

        $('.mil-drag').mouseover(function () {
            gsap.to($('.mil-ball .mil-icon-1'), .2, {
                scale: '1',
                ease: 'sine',
            });
        });

        $('.mil-drag').mouseleave(function () {
            gsap.to($('.mil-ball .mil-icon-1'), .2, {
                scale: '0',
                ease: 'sine',
            });
        });

        $('.mil-more').mouseover(function () {
            gsap.to($('.mil-ball .mil-more-text'), .2, {
                scale: '1',
                ease: 'sine',
            });
        });

        $('.mil-more').mouseleave(function () {
            gsap.to($('.mil-ball .mil-more-text'), .2, {
                scale: '0',
                ease: 'sine',
            });
        });

        $('.mil-choose').mouseover(function () {
            gsap.to($('.mil-ball .mil-choose-text'), .2, {
                scale: '1',
                ease: 'sine',
            });
        });

        $('.mil-choose').mouseleave(function () {
            gsap.to($('.mil-ball .mil-choose-text'), .2, {
                scale: '0',
                ease: 'sine',
            });
        });

        $('a:not(".mil-choose , .mil-more , .mil-drag , .mil-accent-cursor"), input , textarea, .mil-accordion-menu').mouseover(function () {
            gsap.to($(cursor), .2, {
                scale: 0,
                ease: 'sine',
            });
            gsap.to($('.mil-ball svg'), .2, {
                scale: 0,
            });
        });

        $('a:not(".mil-choose , .mil-more , .mil-drag , .mil-accent-cursor"), input, textarea, .mil-accordion-menu').mouseleave(function () {
            gsap.to($(cursor), .2, {
                scale: 1,
                ease: 'sine',
            });

            gsap.to($('.mil-ball svg'), .2, {
                scale: 1,
            });
        });

        $('body').mousedown(function () {
            gsap.to($(cursor), .2, {
                scale: .1,
                ease: 'sine',
            });
        });
        $('body').mouseup(function () {
            gsap.to($(cursor), .2, {
                scale: 1,
                ease: 'sine',
            });
        });
        /***************************

        main menu

        ***************************/
        $('.mil-has-children a').on('click', function () {
            $('.mil-has-children ul').removeClass('mil-active');
            $('.mil-has-children a').removeClass('mil-active');
            $(this).toggleClass('mil-active');
            $(this).next().toggleClass('mil-active');
        });
        /***************************

        scroll animations

        ***************************/

        const appearance = document.querySelectorAll(".mil-up");

        appearance.forEach((section) => {
            gsap.fromTo(section, {
                opacity: 0,
                y: 40,
                scale: .98,
                ease: 'sine',

            }, {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: .4,
                scrollTrigger: {
                    trigger: section,
                    toggleActions: 'play none none reverse',
                }
            });
        });

        const scaleImage = document.querySelectorAll(".mil-scale");

        scaleImage.forEach((section) => {
            var value1 = $(section).data("value-1");
            var value2 = $(section).data("value-2");
            gsap.fromTo(section, {
                ease: 'sine',
                scale: value1,

            }, {
                scale: value2,
                scrollTrigger: {
                    trigger: section,
                    scrub: true,
                    toggleActions: 'play none none reverse',
                }
            });
        });

        const parallaxImage = document.querySelectorAll(".mil-parallax");


        if ($(window).width() > 960) {
            parallaxImage.forEach((section) => {
                var value1 = $(section).data("value-1");
                var value2 = $(section).data("value-2");
                gsap.fromTo(section, {
                    ease: 'sine',
                    y: value1,

                }, {
                    y: value2,
                    scrollTrigger: {
                        trigger: section,
                        scrub: true,
                        toggleActions: 'play none none reverse',
                    }
                });
            });
        }

        const rotate = document.querySelectorAll(".mil-rotate");

        rotate.forEach((section) => {
            var value = $(section).data("value");
            gsap.fromTo(section, {
                ease: 'sine',
                rotate: 0,

            }, {
                rotate: value,
                scrollTrigger: {
                    trigger: section,
                    scrub: true,
                    toggleActions: 'play none none reverse',
                }
            });
        });
        /***************************

        fancybox

        ***************************/
        $('[data-fancybox="gallery"]').fancybox({
            buttons: [
                "slideShow",
                "zoom",
                "fullScreen",
                "close"
            ],
            loop: false,
            protect: true
        });
        $.fancybox.defaults.hash = false;
        /***************************

        reviews slider

        ***************************/

        initReviewsSlider();

        /***************************

        infinite slider

        ***************************/
        initInfiniteSlider();

        /***************************

        portfolio slider

        ***************************/
        var swiper = new Swiper('.mil-portfolio-slider', {
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 800,
            parallax: true,
            mousewheel: {
                enable: true
            },
            navigation: {
                nextEl: '.mil-portfolio-next',
                prevEl: '.mil-portfolio-prev',
            },
            pagination: {
                el: '.swiper-portfolio-pagination',
                type: 'fraction',
            },
        });
        /***************************

        1 item slider

        ***************************/
        var swiper = new Swiper('.mil-1-slider', {
            slidesPerView: 1,
            spaceBetween: 30,
            speed: 800,
            parallax: true,
            navigation: {
                nextEl: '.mil-portfolio-next',
                prevEl: '.mil-portfolio-prev',
            },
            pagination: {
                el: '.swiper-portfolio-pagination',
                type: 'fraction',
            },
        });
        /***************************

        2 item slider

        ***************************/
        var swiper = new Swiper('.mil-2-slider', {
            slidesPerView: 1,
            spaceBetween: 30,
            speed: 800,
            parallax: true,
            navigation: {
                nextEl: '.mil-portfolio-next',
                prevEl: '.mil-portfolio-prev',
            },
            pagination: {
                el: '.swiper-portfolio-pagination',
                type: 'fraction',
            },
            breakpoints: {
                992: {
                    slidesPerView: 2,
                },
            },
        });

    });

});


/*----------------------------------------------------------
------------------------------------------------------------

FORMS  (contact, package booking, newsletter)

Uses delegated listeners so they keep working after swup
page transitions. Submissions are emailed to the FazeSoft
inbox through Vercel Serverless Function (/api/contact) powered by Resend. If that
service is unreachable the visitor's own mail app is opened
with the message pre-filled, so no enquiry is ever lost.

------------------------------------------------------------
----------------------------------------------------------*/
(function () {
    "use strict";

    var INBOX = 'fazesoft.2024@gmail.com';
    var ENDPOINT = '/api/contact';

    var SUBJECTS = {
        contact: 'New website enquiry',
        booking: 'New package booking request',
        trial: 'New product trial request',
        newsletter: 'New newsletter subscriber'
    };

    var LABELS = {
        package: 'Package',
        name: 'Name',
        email: 'Email',
        company: 'Company',
        domain: 'Domain',
        phone: 'Phone',
        message: 'Message'
    };

    function escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/[&<>"'`=\/]/g, function (c) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;',
                '/': '&#x2F;',
                '`': '&#x60;',
                '=': '&#x3D;'
            }[c];
        });
    }

    function statusEl(form) {
        var el = form.querySelector('.mil-form-status');
        if (!el) {
            el = document.createElement('div');
            el.className = 'mil-form-status';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            form.appendChild(el);
        }
        return el;
    }

    function showStatus(form, type, html) {
        var el = statusEl(form);
        el.className = 'mil-form-status mil-form-status-' + type;
        el.innerHTML = html;
    }

    function collect(form) {
        var data = {};
        var fd = new FormData(form);
        fd.forEach(function (value, key) {
            if (key.charAt(0) === '_') return;
            value = String(value).trim();
            if (value) data[LABELS[key] || key] = value;
        });
        return data;
    }

    function mailtoFallback(kind, data) {
        var body = Object.keys(data).map(function (k) { return k + ': ' + data[k]; }).join('\n');
        return 'mailto:' + INBOX + '?subject=' + encodeURIComponent(SUBJECTS[kind] || 'Website enquiry') +
            '&body=' + encodeURIComponent(body);
    }

    document.addEventListener('submit', function (e) {
        var form = e.target;
        if (!form || !form.matches || !form.matches('form[data-fs-form]')) return;
        e.preventDefault();

        // honeypot: real people never fill this hidden field
        var trap = form.querySelector('[name="_honey"]');
        if (trap && trap.value) return;

        if (form.checkValidity && !form.checkValidity()) {
            form.reportValidity();
            return;
        }

        var kind = form.getAttribute('data-fs-form');
        var data = collect(form);
        var btn = form.querySelector('[type="submit"]');
        var btnLabel = btn ? btn.querySelector('span') : null;
        var originalLabel = btnLabel ? btnLabel.textContent : '';

        if (btn) {
            btn.disabled = true;
            btn.setAttribute('aria-busy', 'true');
        }
        if (btnLabel) btnLabel.textContent = 'Sending...';
        showStatus(form, 'pending', kind === 'newsletter' ? 'Subscribing...' : 'Sending your message...');

        var payload = {};
        Object.keys(data).forEach(function (k) { payload[k] = data[k]; });
        payload._subject = (SUBJECTS[kind] || 'Website enquiry') + (data.Package ? ' - ' + data.Package : '') +
            (data.Name ? ' from ' + data.Name : '');
        payload._template = 'table';
        payload._captcha = 'false';
        if (data.Email) payload._replyto = data.Email;
        payload['Submitted from'] = window.location.href;
        payload.formKind = kind;

        fetch(ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
        }).then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (json) {
                if (!res.ok || json.success === false || json.success === 'false') {
                    var errorDetail = json.error || json.message || ('Server returned HTTP ' + res.status + ' (' + (res.statusText || 'Error') + ')');
                    var err = new Error(errorDetail);
                    err.status = res.status;
                    err.responseJson = json;
                    throw err;
                }
            });
        }).then(function () {
            var name = data.Name ? ', ' + escapeHtml(data.Name.split(' ')[0]) : '';
            var msg;
            if (kind === 'newsletter') {
                msg = 'Thanks for subscribing! You will hear from us soon.';
            } else if (kind === 'booking') {
                msg = '<strong>Thank you' + name + '!</strong> Your request for <strong>' + escapeHtml(data.Package || 'your package') +
                    '</strong> has been received. Our team will email you within 12 hours with onboarding details and a kickoff call slot.';
            } else if (kind === 'trial') {
                msg = '<strong>Thank you' + name + '!</strong> We have your request about <strong>' + escapeHtml(data.Package || 'our software') +
                    '</strong> and will reply by email or phone.';
            } else {
                msg = '<strong>Thank you' + name + '!</strong> Your message has been sent. We usually reply within one business day.';
            }
            showStatus(form, 'success', msg);
            form.reset();
            if (btnLabel) btnLabel.textContent = kind === 'newsletter' ? originalLabel : 'Sent';
        }).catch(function (err) {
            console.error('[FazeSoft Form Submission Error]', err);
            var errDetail = (err && err.message) ? '<div class="mil-form-error-detail" style="font-size: 13px; opacity: 0.9; margin-top: 8px; font-family: monospace;">Detail: ' + escapeHtml(err.message) + '</div>' : '';
            showStatus(form, 'error', 'We couldn\'t send that automatically. <a href="' + mailtoFallback(kind, data) +
                '">Click here to send it from your email app</a> or write to us at <a href="mailto:' + INBOX + '">' + INBOX + '</a>.' + errDetail);
            if (btnLabel) btnLabel.textContent = originalLabel;
        }).then(function () {
            if (btn) {
                btn.disabled = false;
                btn.removeAttribute('aria-busy');
            }
        });
    });

    // "Book this package" buttons pre-select the package in the booking form
    document.addEventListener('click', function (e) {
        var trigger = e.target.closest ? e.target.closest('[data-package]') : null;
        if (!trigger) return;
        var select = document.getElementById('packageSelect');
        if (!select) return;
        var wanted = trigger.getAttribute('data-package');
        for (var i = 0; i < select.options.length; i++) {
            if (select.options[i].value === wanted) {
                select.selectedIndex = i;
                break;
            }
        }
    });
})();
