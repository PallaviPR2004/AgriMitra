// ========================================
// AgriMitra Government Schemes
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Government Schemes Loaded");

});

// ========================================
// View Scheme Details
// ========================================

function showScheme(scheme) {

    const language = localStorage.getItem("languages") || "en";

    const details = {

        en: {

            "PM-KISAN":
                "PM-KISAN provides ₹6,000 every year in three installments directly to eligible farmers.",

            "PMFBY":
                "PM Fasal Bima Yojana protects farmers against crop loss caused by natural disasters.",

            "PMKSY":
                "PM Krishi Sinchai Yojana promotes efficient irrigation and water conservation.",

            "Soil Health Card":
                "Provides free soil testing and fertilizer recommendations for better crop yield.",

            "KCC":
                "Kisan Credit Card offers low-interest agricultural loans to farmers."

        },

        hi: {

            "PM-KISAN":
                "पीएम-किसान योजना पात्र किसानों को हर वर्ष ₹6,000 की वित्तीय सहायता प्रदान करती है।",

            "PMFBY":
                "प्रधानमंत्री फसल बीमा योजना प्राकृतिक आपदाओं से फसल की सुरक्षा करती है।",

            "PMKSY":
                "प्रधानमंत्री कृषि सिंचाई योजना सिंचाई और जल संरक्षण को बढ़ावा देती है।",

            "Soil Health Card":
                "यह योजना मुफ्त मिट्टी परीक्षण और उर्वरक सलाह प्रदान करती है।",

            "KCC":
                "किसान क्रेडिट कार्ड कम ब्याज पर कृषि ऋण प्रदान करता है।"

        },

        kn: {

            "PM-KISAN":
                "ಪಿಎಂ-ಕಿಸಾನ್ ಯೋಜನೆ ಅರ್ಹ ರೈತರಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ನೀಡುತ್ತದೆ.",

            "PMFBY":
                "ಬೆಳೆ ವಿಮೆ ಯೋಜನೆ ಪ್ರಕೃತಿ ವಿಕೋಪಗಳಿಂದ ರೈತರನ್ನು ರಕ್ಷಿಸುತ್ತದೆ.",

            "PMKSY":
                "ಕೃಷಿ ಸಿಂಚಾಯಿ ಯೋಜನೆ ನೀರಾವರಿ ಮತ್ತು ನೀರಿನ ಸಂರಕ್ಷಣೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.",

            "Soil Health Card":
                "ಉಚಿತ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ರಸಗೊಬ್ಬರ ಸಲಹೆ ನೀಡಲಾಗುತ್ತದೆ.",

            "KCC":
                "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಕಡಿಮೆ ಬಡ್ಡಿದರದಲ್ಲಿ ಕೃಷಿ ಸಾಲ ನೀಡುತ್ತದೆ."

        },

        ta: {

            "PM-KISAN":
                "பிஎம்-கிசான் திட்டம் தகுதியான விவசாயிகளுக்கு ஆண்டுக்கு ₹6,000 வழங்குகிறது.",

            "PMFBY":
                "பிரதமர் பயிர் காப்பீட்டு திட்டம் இயற்கை பேரழிவுகளிலிருந்து பாதுகாக்கிறது.",

            "PMKSY":
                "இந்த திட்டம் நீர்ப்பாசனத்தையும் நீர் பாதுகாப்பையும் ஊக்குவிக்கிறது.",

            "Soil Health Card":
                "இலவச மண் பரிசோதனை மற்றும் உர ஆலோசனை வழங்கப்படுகிறது.",

            "KCC":
                "கிசான் கிரெடிட் கார்டு குறைந்த வட்டியில் விவசாயக் கடன் வழங்குகிறது."

        },

        te: {

            "PM-KISAN":
                "పీఎం కిసాన్ పథకం అర్హులైన రైతులకు సంవత్సరానికి ₹6,000 అందిస్తుంది.",

            "PMFBY":
                "పంట బీమా పథకం ప్రకృతి విపత్తుల వల్ల కలిగే నష్టాల నుంచి రక్షిస్తుంది.",

            "PMKSY":
                "వ్యవసాయ సాగునీరు మరియు నీటి సంరక్షణను ప్రోత్సహిస్తుంది.",

            "Soil Health Card":
                "ఉచిత నేల పరీక్ష మరియు ఎరువుల సూచనలు అందిస్తుంది.",

            "KCC":
                "కిసాన్ క్రెడిట్ కార్డు తక్కువ వడ్డీతో వ్యవసాయ రుణాలను అందిస్తుంది."

        }

    };

    const message =
        details[language][scheme] || details.en[scheme];

    alert(message);

}