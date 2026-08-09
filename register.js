// ====================================
// AgriMitra Register Page
// ====================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".register-box");

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const togglePassword = document.querySelector(".togglePassword");
    const toggleConfirm = document.querySelector(".toggleConfirm");

    const stateInput = document.getElementById("state");
    const stateResults = document.getElementById("stateResults");


    // ====================================
    // Show / Hide Password
    // ====================================

    if (togglePassword) {

        togglePassword.addEventListener("click", () => {

            const icon = togglePassword.querySelector("i");

            if (password.type === "password") {

                password.type = "text";

                icon.classList.replace(
                    "fa-eye",
                    "fa-eye-slash"
                );

            } else {

                password.type = "password";

                icon.classList.replace(
                    "fa-eye-slash",
                    "fa-eye"
                );

            }

        });

    }


    // ====================================
    // Show / Hide Confirm Password
    // ====================================

    if (toggleConfirm) {

        toggleConfirm.addEventListener("click", () => {

            const icon = toggleConfirm.querySelector("i");

            if (confirmPassword.type === "password") {

                confirmPassword.type = "text";

                icon.classList.replace(
                    "fa-eye",
                    "fa-eye-slash"
                );

            } else {

                confirmPassword.type = "password";

                icon.classList.replace(
                    "fa-eye-slash",
                    "fa-eye"
                );

            }

        });

    }


    // ====================================
    // OpenStreetMap State Search
    // ====================================

    let searchTimer = null;


    stateInput.addEventListener("input", () => {

        const query = stateInput.value.trim();

        clearTimeout(searchTimer);

        if (query.length < 2) {

            stateResults.innerHTML = "";

            stateResults.style.display = "none";

            return;

        }


        searchTimer = setTimeout(() => {

            searchState(query);

        }, 500);

    });


    // ====================================
    // Search State Using OpenStreetMap
    // ====================================

    async function searchState(query) {

        try {

            stateResults.innerHTML = `
                <div class="state-loading">
                    Searching...
                </div>
            `;

            stateResults.style.display = "block";


            const url =
                "https://nominatim.openstreetmap.org/search" +
                "?format=json" +
                "&addressdetails=1" +
                "&limit=8" +
                "&countrycodes=in" +
                "&q=" +
                encodeURIComponent(query + ", India");


            const response = await fetch(url, {

                headers: {
                    "Accept": "application/json"
                }

            });


            if (!response.ok) {

                throw new Error(
                    "Unable to search location"
                );

            }


            const results = await response.json();


            displayStateResults(results);


        } catch (error) {

            console.error(
                "OpenStreetMap Search Error:",
                error
            );

            stateResults.innerHTML = `
                <div class="state-error">
                    Unable to search location
                </div>
            `;

            stateResults.style.display = "block";

        }

    }


    // ====================================
    // Display State Results
    // ====================================

    function displayStateResults(results) {

        stateResults.innerHTML = "";


        const states = [];

        results.forEach(place => {

            let stateName = "";

            if (place.address) {

                stateName =
                    place.address.state ||
                    "";

            }


            // Avoid duplicate states

            if (
                stateName &&
                !states.includes(stateName)
            ) {

                states.push(stateName);

            }

        });


        // No result

        if (states.length === 0) {

            stateResults.innerHTML = `
                <div class="state-error">
                    State not found
                </div>
            `;

            stateResults.style.display = "block";

            return;

        }


        // Create result items

        states.forEach(stateName => {

            const item =
                document.createElement("div");

            item.className = "state-result-item";


            item.innerHTML = `
                <i class="fa fa-location-dot"></i>
                <span>${stateName}</span>
            `;


            item.addEventListener(
                "click",
                () => {

                    stateInput.value = stateName;

                    stateResults.innerHTML = "";

                    stateResults.style.display =
                        "none";

                }
            );


            stateResults.appendChild(item);

        });


        stateResults.style.display = "block";

    }


    // ====================================
    // Hide Suggestions When Clicking Outside
    // ====================================

    document.addEventListener("click", (event) => {

        if (
            !stateInput.contains(event.target) &&
            !stateResults.contains(event.target)
        ) {

            stateResults.innerHTML = "";

            stateResults.style.display = "none";

        }

    });


    // ====================================
    // Register Form
    // ====================================

    form.addEventListener("submit", async function (e) {

        e.preventDefault();


        const fullname =
            document
                .querySelector(
                    'input[name="fullname"]'
                )
                .value
                .trim();


        const mobile =
            document
                .querySelector(
                    'input[name="mobile"]'
                )
                .value
                .trim();


        const state =
            document
                .querySelector(
                    'input[name="state"]'
                )
                .value
                .trim();


        const language =
            document
                .querySelector(
                    'select[name="language"]'
                )
                .value;


        // ====================================
        // Validate Fields
        // ====================================

        if (
            !fullname ||
            !mobile ||
            !state ||
            !password.value ||
            !confirmPassword.value ||
            !language
        ) {

            alert("Please fill all fields.");

            return;

        }


        // ====================================
        // Validate Mobile
        // ====================================

        const mobileRegex =
            /^[6-9]\d{9}$/;


        if (!mobileRegex.test(mobile)) {

            alert(
                "Enter a valid 10-digit mobile number."
            );

            return;

        }


        // ====================================
        // Validate Password
        // ====================================

        if (password.value.length < 6) {

            alert(
                "Password must contain at least 6 characters."
            );

            return;

        }


        // ====================================
        // Confirm Password
        // ====================================

        if (
            password.value !==
            confirmPassword.value
        ) {

            alert(
                "Passwords do not match."
            );

            return;

        }


        // ====================================
        // Disable Button
        // ====================================

        const button =
            document.querySelector(
                ".register-box button"
            );


        button.innerHTML =
            '<i class="fa fa-spinner fa-spin"></i> Registering...';

        button.disabled = true;


        // ====================================
        // Send Registration Request
        // ====================================

        try {

            const response =
                await fetch("/register", {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        fullname: fullname,

                        mobile: mobile,

                        state: state,

                        language: language,

                        password:
                            password.value

                    })

                });


            // ====================================
            // Server Error
            // ====================================

            if (!response.ok) {

                const errorText =
                    await response.text();

                console.error(errorText);

                alert(errorText);

                button.innerHTML =
                    "Register";

                button.disabled = false;

                return;

            }


            // ====================================
            // Read Response
            // ====================================

            const result =
                await response.json();


            // ====================================
            // Registration Successful
            // ====================================

            if (result.success) {

                window.location.href =
                    "/login?registered=true";

            }

            // ====================================
            // Registration Failed
            // ====================================

            else {

                alert(
                    result.message
                );

                button.innerHTML =
                    "Register";

                button.disabled = false;

            }


        } catch (err) {

            console.error(
                "Registration Error:",
                err
            );

            alert(
                "Error: " + err.message
            );

            button.innerHTML =
                "Register";

            button.disabled = false;

        }

    });

});