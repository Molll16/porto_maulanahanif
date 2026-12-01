
/* =========================================
   THEME SWITCHER
========================================= */

const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;

function applyTheme(theme) {
    html.setAttribute("data-theme", theme);

    const icon = themeToggle.querySelector("i");

    if (theme === "dark") {
        icon.className = "fa-solid fa-sun";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        icon.className = "fa-solid fa-moon";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }

    localStorage.setItem("portfolio-theme", theme);
}

// Light mode as default
const savedTheme = localStorage.getItem("portfolio-theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    const nextTheme = currentTheme === "light" ? "dark" : "light";

    applyTheme(nextTheme);
});


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

// Close navigation after clicking a link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


/* =========================================
   EDUCATION ACCORDION
========================================= */

const educationToggle = document.getElementById("educationToggle");
const educationContent = document.getElementById("educationContent");

educationToggle.addEventListener("click", () => {
    const isExpanded =
        educationToggle.getAttribute("aria-expanded") === "true";

    educationToggle.setAttribute("aria-expanded", !isExpanded);
    educationContent.hidden = isExpanded;
});


/* =========================================
   PROJECT CAROUSEL
========================================= */

const slides = document.querySelectorAll(".project-slide");
const indicators = document.querySelectorAll(".indicator");

const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

let currentSlide = 0;
let autoplay;

function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    indicators.forEach((indicator, i) => {
        indicator.classList.toggle("active", i === currentSlide);
    });
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function startAutoplay() {
    stopAutoplay();

    autoplay = setInterval(() => {
        nextSlide();
    }, 5000);
}

function stopAutoplay() {
    clearInterval(autoplay);
}

nextButton.addEventListener("click", () => {
    nextSlide();
    startAutoplay();
});

prevButton.addEventListener("click", () => {
    previousSlide();
    startAutoplay();
});

indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
        showSlide(index);
        startAutoplay();
    });
});

// Pause autoplay when user hovers over projects
const projectSlider = document.querySelector(".project-slider");

projectSlider.addEventListener("mouseenter", stopAutoplay);
projectSlider.addEventListener("mouseleave", startAutoplay);

startAutoplay();


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("active");
    });
}
