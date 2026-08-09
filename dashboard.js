// =======================================
// AgriMitra Dashboard
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // Welcome Message Based on Time
    // ======================================

    const welcomeTitle = document.querySelector(".welcome h1");

    if (welcomeTitle) {

        const language = localStorage.getItem("languages") || "en";

        const hour = new Date().getHours();

        const greetings = {

            en: {
                morning: "🌞 Good Morning, Farmer 👨‍🌾",
                afternoon: "☀️ Good Afternoon, Farmer 👨‍🌾",
                evening: "🌙 Good Evening, Farmer 👨‍🌾"
            },

            hi: {
                morning: "🌞 सुप्रभात किसान 👨‍🌾",
                afternoon: "☀️ शुभ दोपहर किसान 👨‍🌾",
                evening: "🌙 शुभ संध्या किसान 👨‍🌾"
            },

            kn: {
                morning: "🌞 ಶುಭೋದಯ ರೈತರೆ 👨‍🌾",
                afternoon: "☀️ ಶುಭ ಮಧ್ಯಾಹ್ನ ರೈತರೆ 👨‍🌾",
                evening: "🌙 ಶುಭ ಸಂಜೆ ರೈತರೆ 👨‍🌾"
            },

            te: {
                morning: "🌞 శుభోదయం రైతు 👨‍🌾",
                afternoon: "☀️ శుభ మధ్యాహ్నం రైతు 👨‍🌾",
                evening: "🌙 శుభ సాయంత్రం రైతు 👨‍🌾"
            },

            ta: {
                morning: "🌞 காலை வணக்கம் விவசாயி 👨‍🌾",
                afternoon: "☀️ மதிய வணக்கம் விவசாயி 👨‍🌾",
                evening: "🌙 மாலை வணக்கம் விவசாயி 👨‍🌾"
            }

        };

        const text = greetings[language] || greetings.en;

        if (hour < 12) {

            welcomeTitle.innerHTML = text.morning;

        } else if (hour < 17) {

            welcomeTitle.innerHTML = text.afternoon;

        } else {

            welcomeTitle.innerHTML = text.evening;

        }

    }

    // ======================================
    // Card Animation
    // ======================================

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px) scale(1.03)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0) scale(1)";

        });

    });

    // ======================================
    // Welcome Toast
    // ======================================

    const toast = document.getElementById("welcomeToast");

    if (toast) {

        setTimeout(() => {

            toast.classList.add("hide-toast");

        }, 3000);

    }

    // ======================================
    // Bottom Navigation
    // ======================================

    const navLinks = document.querySelectorAll(".bottom-nav a");

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => item.classList.remove("active"));

            this.classList.add("active");

        });

    });

    // ======================================
    // Profile Dropdown
    // ======================================

    const profileIcon = document.querySelector(".profile-icon");
    const profileDropdown = document.getElementById("profileDropdown");

    if (profileIcon && profileDropdown) {

        profileIcon.addEventListener("click", function (e) {

            e.stopPropagation();

            profileDropdown.classList.toggle("active");

        });

        document.addEventListener("click", function (e) {

            if (!document.getElementById("profileMenu").contains(e.target)) {

                profileDropdown.classList.remove("active");

            }

        });

    }

    // ======================================
    // Demo User Details
    // ======================================

    const userName = document.getElementById("userName");
    const userPhone = document.getElementById("userPhone");

    if (userName) {

        userName.innerHTML = "Farmer";

    }

    if (userPhone) {

        userPhone.innerHTML = "+91 9876543210";

    }

    // ======================================
    // Logout
    // ======================================

    const logoutBtn = document.querySelector(".logout-btn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (e) {

            e.preventDefault();

            const logout = confirm("Are you sure you want to Sign Out?");

            if (logout) {

                window.location.href = "/login";

            }

        });

    }

});

console.log("🌾 AgriMitra Dashboard Loaded Successfully");