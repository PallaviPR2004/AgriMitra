// ========================================
// AgriMitra Crop Recommendation
// ========================================

function recommendCrop() {

    const language = localStorage.getItem("languages") || "en";

    const messages = {
        en: {
            invalidArea: "Please enter a valid farm area."
        },
        hi: {
            invalidArea: "कृपया सही खेत का क्षेत्र दर्ज करें।"
        },
        kn: {
            invalidArea: "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿ."
        },
        te: {
            invalidArea: "దయచేసి సరైన వ్యవసాయ భూమి విస్తీర్ణాన్ని నమోదు చేయండి."
        },
        ta: {
            invalidArea: "சரியான பண்ணை பரப்பளவை உள்ளிடவும்."
        }
    };

    const soil = document.getElementById("soil").value;
    const season = document.getElementById("season").value;
    const area = parseFloat(document.getElementById("area").value);

    if (isNaN(area) || area <= 0) {
        alert(messages[language].invalidArea);
        return;
    }

    let crop = "";
    let yieldValue = "";
    let water = "";
    let fertilizer = "";
    let profit = "";

    // Crop Recommendation Logic

    if (soil === "Black Soil" && season === "Kharif") {

        crop = "🌾 Paddy";
        yieldValue = (area * 2.8).toFixed(1) + " Tons";
        water = "High";
        fertilizer = "NPK 20:20:20";
        profit = "₹" + (area * 65000).toLocaleString();

    } else if (soil === "Black Soil" && season === "Rabi") {

        crop = "🌾 Wheat";
        yieldValue = (area * 2.3).toFixed(1) + " Tons";
        water = "Medium";
        fertilizer = "DAP + Urea";
        profit = "₹" + (area * 55000).toLocaleString();

    } else if (soil === "Red Soil" && season === "Kharif") {

        crop = "🌽 Maize";
        yieldValue = (area * 3.2).toFixed(1) + " Tons";
        water = "Medium";
        fertilizer = "NPK 19:19:19";
        profit = "₹" + (area * 60000).toLocaleString();

    } else if (soil === "Clay Soil") {

        crop = "🌾 Rice";
        yieldValue = (area * 3.0).toFixed(1) + " Tons";
        water = "High";
        fertilizer = "Organic Compost";
        profit = "₹" + (area * 70000).toLocaleString();

    } else if (soil === "Loamy Soil") {

        crop = "🥔 Potato";
        yieldValue = (area * 8.5).toFixed(1) + " Tons";
        water = "Medium";
        fertilizer = "Potash + Compost";
        profit = "₹" + (area * 85000).toLocaleString();

    } else {

        crop = "🥜 Groundnut";
        yieldValue = (area * 1.8).toFixed(1) + " Tons";
        water = "Low";
        fertilizer = "Organic Fertilizer";
        profit = "₹" + (area * 45000).toLocaleString();

    }

    // Show Results

    document.getElementById("cropName").textContent = crop;
    document.getElementById("yield").textContent = yieldValue;
    document.getElementById("water").textContent = water;
    document.getElementById("fertilizer").textContent = fertilizer;
    document.getElementById("profit").textContent = profit;
}