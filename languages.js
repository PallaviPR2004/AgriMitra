// ===================================
// AgriMitra Language Loader
// static/js/languages.js
// ===================================

async function loadLanguages() {

    const language = localStorage.getItem("languages") || "en";

    try {

        const response = await fetch(`/static/languages/${language}.json`);

        if (!response.ok) {
            throw new Error(`Cannot load ${language}.json`);
        }

        const data = await response.json();

        // Translate Text
        document.querySelectorAll("[data-lang]").forEach(element => {

            const key = element.getAttribute("data-lang");

            if (data[key] !== undefined) {

                element.innerHTML = data[key];

            }

        });

        // Translate Placeholders
        document.querySelectorAll("[data-lang-placeholder]").forEach(element => {

            const key = element.getAttribute("data-lang-placeholder");

            if (data[key] !== undefined) {

                element.placeholder = data[key];

            }

        });

        // Translate Button Values (if any input buttons are used)
        document.querySelectorAll("[data-lang-value]").forEach(element => {

            const key = element.getAttribute("data-lang-value");

            if (data[key] !== undefined) {

                element.value = data[key];

            }

        });

        console.log("Language Loaded:", language);

    } catch (error) {

        console.error("Language Error:", error);

    }

}

document.addEventListener("DOMContentLoaded", loadLanguages);