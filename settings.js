// ===================================
// AgriMitra Settings
// static/js/settings.js
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const languageSelect = document.getElementById("languages");

    // Load saved language
    const savedLanguage = localStorage.getItem("languages") || "en";

    languageSelect.value = savedLanguage;

});

function saveLanguages() {

    const language = document.getElementById("languages").value;

    // Save selected language
    localStorage.setItem("languages", language);

    // Reload translations if function exists
    if (typeof loadLanguages === "function") {
        loadLanguages();
    }

    // Refresh page
    location.reload();

}