/* =====================================================
   MENU MOBILE
===================================================== */

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.getElementById("nav-menu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

    });

}



/* =====================================================
   FECHAR MENU AO CLICAR
===================================================== */

const navLinks = document.querySelectorAll(".nav-menu a");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});



/* =====================================================
   HEADER AO ROLAR
===================================================== */

const header = document.getElementById("header");


window.addEventListener("scroll", function () {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});



/* =====================================================
   ANIMAÇÃO DAS SEÇÕES
===================================================== */

const elements = document.querySelectorAll(
    ".quote-container, " +
    ".about-image, " +
    ".about-content, " +
    ".section-header, " +
    ".service-card, " +
    ".process-intro, " +
    ".process-step, " +
    ".differential, " +
    ".cta-container"
);


elements.forEach(function (element) {

    element.classList.add("animate");

});


const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


elements.forEach(function (element) {

    observer.observe(element);

});



/* =====================================================
   ANIMAÇÃO DOS CARDS COM DELAY
===================================================== */

const cards = document.querySelectorAll(".service-card");


cards.forEach(function (card, index) {

    card.style.transitionDelay =
        `${index * 0.08}s`;

});



/* =====================================================
   ANO AUTOMÁTICO DO FOOTER
===================================================== */

const yearElement =
    document.getElementById("year");


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}



/* =====================================================
   EFEITO PARALLAX DA FOTO
===================================================== */

const heroImage =
    document.querySelector(".hero-image");


window.addEventListener("mousemove", function (event) {

    if (!heroImage) return;


    if (window.innerWidth <= 800) return;


    const x =
        (window.innerWidth / 2 - event.clientX) / 120;


    const y =
        (window.innerHeight / 2 - event.clientY) / 120;


    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});



/* =====================================================
   RESET DO PARALLAX
===================================================== */

window.addEventListener("mouseleave", function () {

    if (!heroImage) return;

    heroImage.style.transform =
        "translate(0, 0)";

});



/* =====================================================
   MENU HAMBÚRGUER
===================================================== */

const menuSpans =
    document.querySelectorAll(".menu-toggle span");


if (menuToggle) {

    menuToggle.addEventListener("click", function () {

        const aberto =
            navMenu.classList.contains("active");


        if (aberto) {

            menuSpans[0].style.transform =
                "rotate(45deg) translate(5px, 5px)";

            menuSpans[1].style.opacity = "0";

            menuSpans[2].style.transform =
                "rotate(-45deg) translate(5px, -5px)";

        } else {

            menuSpans[0].style.transform = "none";

            menuSpans[1].style.opacity = "1";

            menuSpans[2].style.transform = "none";

        }

    });

}