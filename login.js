// ================================
// AgriMitra Login Page
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const password = document.getElementById("password");
    const toggle = document.getElementById("togglePassword");
    const form = document.querySelector(".login-box");

    // ================================
    // Show / Hide Password
    // ================================

    toggle.addEventListener("click", () => {

        const icon = toggle.querySelector("i");

        if (password.type === "password") {
            password.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            password.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }

    });

    // ================================
    // Login Form
    // ================================

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        const mobile = document.querySelector('input[name="mobile"]').value.trim();
        const passwordValue = password.value.trim();

        if (!mobile || !passwordValue) {
            alert("Please enter Mobile Number and Password.");
            return;
        }

        const button = document.querySelector("button");

        button.innerHTML =
            '<i class="fa fa-spinner fa-spin"></i> Logging in...';

        button.disabled = true;

        try {

            const response = await fetch("/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    mobile: mobile,
                    password: passwordValue
                })

            });

            const result = await response.json();

            if (result.success) {

                window.location.href = "/dashboard";

            } else {

                alert(result.message);

                button.innerHTML = "Login";
                button.disabled = false;

            }

        } catch (err) {

            console.error(err);

            alert("Server Error!");

            button.innerHTML = "Login";
            button.disabled = false;

        }

    });

    // ================================
    // Registration Success Message
    // ================================

    const params = new URLSearchParams(window.location.search);

    if (params.get("registered") === "true") {

        const message = document.createElement("div");

        message.innerHTML = "✅ Registration Successful! Please login.";

        message.style.position = "fixed";
        message.style.top = "20px";
        message.style.right = "20px";
        message.style.background = "#2e7d32";
        message.style.color = "#fff";
        message.style.padding = "12px 20px";
        message.style.borderRadius = "10px";
        message.style.boxShadow = "0 5px 15px rgba(0,0,0,.2)";
        message.style.zIndex = "9999";

        document.body.appendChild(message);

        setTimeout(() => {

            message.remove();
            history.replaceState({}, "", "/login");

        }, 3000);

    }

    console.log("✅ Login Page Loaded Successfully");

});