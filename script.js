// ===============================
// AgriMitra Script
// ===============================

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Navbar Shadow
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.18)";
        } else {
            navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.08)";
        }
    }

});

// Hero Animation
window.addEventListener("load", () => {

    const hero = document.querySelector(".hero-content");

    if (hero) {
        hero.style.opacity = "0";
        hero.style.transform = "translateY(50px)";

        setTimeout(() => {

            hero.style.transition = "all 1s ease";
            hero.style.opacity = "1";
            hero.style.transform = "translateY(0)";

        }, 300);
    }

});

// Card Animation
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.03)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

// Save Selected Language
const language = document.getElementById("language");

if (language) {

    const savedLanguage = localStorage.getItem("language");

    if (savedLanguage) {
        language.value = savedLanguage;
    }

language.addEventListener("change", () => {

    // Save selected language
    localStorage.setItem("language", language.value);

    // Reload translations immediately
    if (typeof loadLanguage === "function") {
        loadLanguage();
    }

});

}

// Button Animation
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});

console.log("🌾 AgriMitra Loaded Successfully");