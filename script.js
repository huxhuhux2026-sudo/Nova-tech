/* ==============================
   NOVA TECH - JAVASCRIPT
================================ */


/* 1. MOBILE MENU */

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
        menuBtn.setAttribute("aria-label", "Close menu");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
        menuBtn.setAttribute("aria-label", "Open menu");
    }

});


/* 2. CLOSE MENU AFTER CLICKING A LINK */

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

        menuBtn.setAttribute("aria-label", "Open menu");

    });

});


/* 3. ACTIVE NAVIGATION LINK */

const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


/* 4. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".section-title, .service-card, .project-card, .team-card, .about-content, .contact-content"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* 5. CONTACT FORM */

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = contactForm.querySelector(
        'input[type="text"]'
    ).value.trim();

    const email = contactForm.querySelector(
        'input[type="email"]'
    ).value.trim();

    if (!name || !email) {
        alert("Please complete all required fields.");
        return;
    }

    alert(
        "Thank you " + name +
        "! Your message has been received successfully."
    );

    contactForm.reset();

});


/* 6. HEADER SCROLL EFFECT */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(5, 9, 20, 0.97)";
        header.style.boxShadow = "0 5px 25px rgba(0, 183, 255, 0.08)";

    } else {

        header.style.background = "rgba(7, 11, 22, 0.85)";
        header.style.boxShadow = "none";

    }

});


/* ==============================
   NOVA TECH - SCRIPT COMPLETED
================================ */