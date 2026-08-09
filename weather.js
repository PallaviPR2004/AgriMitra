// =======================================
// AgriMitra Weather Page
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // Demo Weather Data
    const weatherData = {
        temperature: "29°C",
        humidity: "78%",
        wind: "12 km/h"
    };

    // Update Dynamic Weather Values
    document.getElementById("temp").innerText = weatherData.temperature;
    document.getElementById("humidity").innerText = weatherData.humidity;
    document.getElementById("wind").innerText = weatherData.wind;

    // Weather Icon
    const icon = document.querySelector(".weather-icon");

    icon.className = "fa-solid fa-cloud-sun weather-icon";
    icon.style.color = "#f9a825";

    // Future API Logs
    console.log("OpenWeather API Ready");
    console.log("GPS Location Support Ready");
    console.log("Rain Alerts Ready");

});