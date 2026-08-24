const temperatureInput = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");
const error = document.getElementById("error");

convertBtn.addEventListener("click", convertTemperature);

function convertTemperature() {
    const value = parseFloat(temperatureInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    error.textContent = "";

    // Check empty or invalid input
    if (temperatureInput.value.trim() === "" || isNaN(value)) {
        result.textContent = "Result will appear here";
        error.textContent = "⚠️ Please enter a valid temperature.";
        return;
    }

    // Kelvin cannot be negative
    if (from === "kelvin" && value < 0) {
        result.textContent = "Result will appear here";
        error.textContent = "⚠️ Kelvin temperature cannot be below 0 K.";
        return;
    }

    // Convert input to Celsius first
    let celsius;

    if (from === "celsius") {
        celsius = value;
    } else if (from === "fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else if (from === "kelvin") {
        celsius = value - 273.15;
    }

    // Convert Celsius to target unit
    let converted;

    if (to === "celsius") {
        converted = celsius;
    } else if (to === "fahrenheit") {
        converted = (celsius * 9 / 5) + 32;
    } else if (to === "kelvin") {
        converted = celsius + 273.15;
    }

    // Prevent impossible Kelvin result
    if (to === "kelvin" && converted < 0) {
        error.textContent = "⚠️ Temperature cannot be below absolute zero.";
        result.textContent = "Invalid temperature";
        return;
    }

    result.textContent = `🌡️ ${converted.toFixed(2)}° ${getUnitSymbol(to)}`;
}

function getUnitSymbol(unit) {
    if (unit === "celsius") {
        return "C";
    }

    if (unit === "fahrenheit") {
        return "F";
    }

    if (unit === "kelvin") {
        return "K";
    }
}