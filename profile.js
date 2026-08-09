// =======================================
// AgriMitra Profile
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("✅ Profile Loaded Successfully");

});

// =======================================
// Edit Profile
// =======================================

function editProfile() {

    const fullname = prompt(
        "Enter Full Name",
        document.getElementById("fullname").innerText
    );

    if (fullname === null || fullname.trim() === "") return;

    const state = prompt(
        "Enter State",
        document.getElementById("state").innerText
    );

    if (state === null || state.trim() === "") return;

    const language = prompt(
        "Preferred Language (English / Kannada / Hindi / Telugu / Tamil)",
        document.getElementById("language").innerText
    );

    if (language === null || language.trim() === "") return;

    fetch("/update-profile", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            fullname: fullname,
            state: state,
            language: language

        })

    })
    .then(response => response.json())
    .then(data => {

        if (data.success) {

            alert("✅ Profile Updated Successfully");

            location.reload();

        } else {

            alert(data.message || "Update Failed");

        }

    })
    .catch(error => {

        console.error(error);

        alert("Server Error!");

    });

}


// =======================================
// Logout
// =======================================

function logoutUser() {

    if (confirm("Are you sure you want to logout?")) {

        window.location.href = "/logout";

    }

}