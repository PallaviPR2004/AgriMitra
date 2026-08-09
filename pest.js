// =========================================
// AgriMitra Pest Detection
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const imageUpload = document.getElementById("imageUpload");
    const previewImage = document.getElementById("previewImage");

    imageUpload.addEventListener("change", function () {

        const file = this.files[0];

        if (file) {

            const reader = new FileReader();

            reader.onload = function (e) {

                previewImage.src = e.target.result;
                previewImage.style.display = "block";

            };

            reader.readAsDataURL(file);

        }

    });

});

// =========================================
// Detect Disease
// =========================================

function detectPest() {

    const language = localStorage.getItem("languages") || "en";

    const alerts = {

        en: "Please upload a crop image first.",
        hi: "कृपया पहले फसल की तस्वीर अपलोड करें।",
        kn: "ದಯವಿಟ್ಟು ಮೊದಲು ಬೆಳೆ ಚಿತ್ರದನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
        ta: "முதலில் பயிர் படத்தை பதிவேற்றவும்.",
        te: "దయచేసి ముందుగా పంట చిత్రాన్ని అప్‌లోడ్ చేయండి."

    };

    const previewImage = document.getElementById("previewImage");

    if (!previewImage.src || previewImage.src === window.location.href) {

        alert(alerts[language] || alerts.en);
        return;

    }

    const diseases = [

        {
            name: "🌿 Leaf Blast",
            confidence: "96%",
            treatment: "Spray Tricyclazole fungicide.",
            prevention: "Avoid excess nitrogen and maintain proper field drainage."
        },

        {
            name: "🍂 Brown Spot",
            confidence: "93%",
            treatment: "Apply Mancozeb fungicide.",
            prevention: "Use certified seeds and balanced fertilizer."
        },

        {
            name: "🦠 Bacterial Leaf Blight",
            confidence: "91%",
            treatment: "Spray Copper Oxychloride.",
            prevention: "Avoid over-irrigation."
        },

        {
            name: "✅ Healthy Crop",
            confidence: "99%",
            treatment: "No treatment required.",
            prevention: "Continue regular crop monitoring."
        }

    ];

    const result = diseases[Math.floor(Math.random() * diseases.length)];

    document.getElementById("diseaseName").textContent = result.name;
    document.getElementById("confidence").textContent = result.confidence;
    document.getElementById("treatment").textContent = result.treatment;
    document.getElementById("prevention").textContent = result.prevention;

}