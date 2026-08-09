// ========================================
// AgriMitra Fertilizer Recommendation
// ========================================

function recommendFertilizer() {

    const crop = document.getElementById("crop").value;
    const soil = document.getElementById("soil").value;
    const stage = document.getElementById("stage").value;

    let fertilizer = "";
    let quantity = "";
    let method = "";
    let time = "";

    // ==========================
    // Paddy
    // ==========================

    if (crop === "Paddy") {

        if (stage === "Seedling") {

            fertilizer = "DAP";
            quantity = "50 kg / Acre";
            method = "Mix with soil before planting";
            time = "Morning";

        }

        else if (stage === "Vegetative") {

            fertilizer = "Urea";
            quantity = "45 kg / Acre";
            method = "Broadcast evenly";
            time = "Evening";

        }

        else {

            fertilizer = "NPK 20:20:20";
            quantity = "25 kg / Acre";
            method = "Apply around plants";
            time = "Morning";

        }

    }

    // ==========================
    // Wheat
    // ==========================

    else if (crop === "Wheat") {

        fertilizer = "Urea + DAP";
        quantity = "40 kg / Acre";
        method = "Side Dressing";
        time = "Morning";

    }

    // ==========================
    // Maize
    // ==========================

    else if (crop === "Maize") {

        fertilizer = "NPK 19:19:19";
        quantity = "30 kg / Acre";
        method = "Drip / Soil Application";
        time = "Evening";

    }

    // ==========================
    // Cotton
    // ==========================

    else if (crop === "Cotton") {

        fertilizer = "Potash + Urea";
        quantity = "35 kg / Acre";
        method = "Apply near root zone";
        time = "Morning";

    }

    // ==========================
    // Sugarcane
    // ==========================

    else {

        fertilizer = "Organic Compost + Urea";
        quantity = "60 kg / Acre";
        method = "Mix with soil";
        time = "Morning";

    }

    // ==========================
    // Soil Adjustment
    // ==========================

    if (soil === "Red Soil") {
        fertilizer += " + Zinc";
    }

    if (soil === "Clay Soil") {
        fertilizer += " + Organic Compost";
    }

    if (soil === "Loamy Soil") {
        fertilizer += " + Vermicompost";
    }

    // ==========================
    // Display Result
    // ==========================

    document.getElementById("fertName").textContent = "🌱 " + fertilizer;
    document.getElementById("quantity").textContent = quantity;
    document.getElementById("method").textContent = method;
    document.getElementById("time").textContent = time;

}