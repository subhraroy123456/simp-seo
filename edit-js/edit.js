document.addEventListener('DOMContentLoaded', (e) => {

    const header = document.querySelector('header')
    const bars = document.querySelector('.bars')
    const close = document.querySelector('.times')
    const menu = document.querySelector('.menu')

    bars.addEventListener('click', (e) => {
        header.classList.add('show')
    })
    close.addEventListener('click', (e) => {
        header.classList.remove('show')
    })
    window.addEventListener('mouseup', (e) => {
        if (!menu.contains(e.target)) {
            header.classList.remove('show')
        }
    })
    window.addEventListener('scroll', (e) => {
        if (scrollY > 10) {
            header.classList.add('fixed')
        }
        else {
            header.classList.remove('fixed')
        }
    })


    var scrollToTopBtn = document.querySelector(".scrollToTopBtn");
    var rootElement = document.documentElement;

    function handleScroll() {
        var scrollTotal = rootElement.scrollHeight - rootElement.clientHeight;
        if (rootElement.scrollTop / scrollTotal > 0.01) {
            scrollToTopBtn.classList.add("showBtn");
        } else {
            scrollToTopBtn.classList.remove("showBtn");
        }
    }

    function scrollToTop() {
        rootElement.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }
    scrollToTopBtn.addEventListener("click", scrollToTop);
    document.addEventListener("scroll", handleScroll);



    // Select all marquees
    const marquees = document.querySelectorAll(".marquee-content");

    marquees.forEach((marquee) => {

        marquee.innerHTML += marquee.innerHTML;

        const images = marquee.querySelectorAll("img");
        let loaded = 0;

        images.forEach((img) => {
            if (img.complete) {
                loaded++;
            } else {
                img.addEventListener("load", () => {
                    loaded++;
                    if (loaded === images.length) startAnimation();
                });
            }
        });

        if (loaded === images.length) startAnimation();

        function startAnimation() {

            const totalWidth = marquee.scrollWidth / 2;

            gsap.set(marquee, {
                x: 0
            });

            const animation = gsap.to(marquee, {
                x: -totalWidth,
                duration: 20,
                ease: "none",
                repeat: -1
            });

            marquee.parentElement.addEventListener("mouseenter", () => {
                animation.pause();
            });

            marquee.parentElement.addEventListener("mouseleave", () => {
                animation.resume();
            });
        }
    });


    var projectSwiper = new Swiper(".swiper-result", {
        spaceBetween: 30,
        slidesPerView: 3,
        roundLengths: true,
        // loopAdditionalSlides: 30,
        loop: true,
        autoplay: {
            delay: 3000,
        },
        navigation: {
            nextEl: ".real-result-next",
            prevEl: ".real-result-prev",
        },
        on: {
            init: function () {
                // Initialize card height equalization
                equalizeCardHeights();
            },
            slideChangeTransitionEnd: function () {
                // Re-equalize card heights after slide change
                equalizeCardHeights();
            },
        },
        speed: 2000,
        breakpoints: {
            // when window width is >= 320px
            300: {
                slidesPerView: 1.2,
            },
            400: {
                slidesPerView: 1.2,
            },
            // when window width is >= 480px
            480: {
                slidesPerView: 1.5,
            },
            768: {
                slidesPerView: 1.5,
            },
            991: {
                slidesPerView: 2.2,
            },
            1024: {
                slidesPerView: 2.2,
            },
            1199: {
                slidesPerView: 2.5,
            },
        },
    });

    function equalizeCardHeights() {
        var cards = document.querySelectorAll(".real-result-content");
        var maxHeight = 0;

        cards.forEach(function (card) {
            card.style.height = "auto";
            var cardHeight = card.offsetHeight;
            maxHeight = Math.max(maxHeight, cardHeight);
        });

        cards.forEach(function (card) {
            card.style.height = maxHeight + "px";
        });
    }

    const accorItems = document.querySelectorAll(".faq-pg-item");
    accorItems[0].querySelector(".faq-pg-btm").style.maxHeight =
        accorItems[0].querySelector(".faq-pg-btm").scrollHeight + "px";
    accorItems[0].classList.add("active");
    accorItems.forEach((accorItem) => {
        const accorItemBtm = accorItem.querySelector(".faq-pg-btm");
        //const accorItemIcon = accorItem.querySelector(".acc-");

        accorItem.addEventListener("click", (e) => {
            if (accorItemBtm.style.maxHeight) {
                accorItemBtm.style.maxHeight = null;
                //accorItemIcon.classList.remove("activee");
                accorItem.classList.remove("active");
            } else {
                accorItemBtm.style.maxHeight = accorItemBtm.scrollHeight + "px";
                // accorItemIcon.classList.add("activee");
                accorItem.classList.add("active");
                //  accorItemIcon.style.tranform = "rotate(10deg)";
                //accorItem.classList.add('active')
            }

            accorItems.forEach((item2) => {
                if (item2 != accorItem) {
                    const accorItemBtm2 = item2.querySelector(".faq-pg-btm");
                    // const accorItemIcon2 = item2.querySelector(".top-icon");

                    if (accorItemBtm2.style.maxHeight) {
                        accorItemBtm2.style.maxHeight = null;
                        //accorItemIcon2.classList.remove("activee");
                        item2.classList.remove("active");
                    }
                }
            });
        });
    });


    const scrollBox = document.getElementById('scrollBox');
    const scrollList = document.getElementById('scrollList');

    // Clone the list items once for seamless looping
    scrollList.innerHTML += scrollList.innerHTML;

    let scrollInterval;

    function startScroll() {
        scrollInterval = setInterval(() => {
            scrollBox.scrollTop += 1;
            if (scrollBox.scrollTop >= scrollList.scrollHeight / 2) {
                scrollBox.scrollTop = 0;
            }
        }, 30); // Adjust speed here
    }

    function stopScroll() {
        clearInterval(scrollInterval);
    }

    // Start scrolling on load
    startScroll();

    // Pause on hover
    scrollBox.addEventListener('mouseenter', stopScroll);
    scrollBox.addEventListener('mouseleave', startScroll);


})




// $(document).ready(function () {
//     $(".counter").counterUp({
//         delay: 1,
//         time: 700,
//     });
// });