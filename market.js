// =======================================
// AgriMitra Market Page
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Market Page Loaded");

});

// Search Crop Function

function searchCrop() {

    const input = document.getElementById("searchCrop").value.toLowerCase();

    const cards = document.querySelectorAll(".market-card");

    cards.forEach(card => {

        const crop = card.querySelector("h3").innerText.toLowerCase();

        if (crop.includes(input)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}