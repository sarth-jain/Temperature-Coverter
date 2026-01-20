// 1. Select DOM elements
const tempInput = document.getElementById("tempInput");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resultText = document.getElementById("resultText");
const errorMsg = document.getElementById("error-msg");

// 2. Add Event Listener to the button
convertBtn.addEventListener("click", convertTemperature);

// 3. Define the conversion function
function convertTemperature() {
    const inputValue = tempInput.value;
    
    // VALIDATION: Check if input is empty or not a number
    if (inputValue === "" || isNaN(inputValue)) {
        errorMsg.style.display = "block"; // Show error message
        tempInput.style.borderColor = "red"; // Highlight input red
        resultText.innerText = "--";
        return; // Stop the function here
    } else {
        // Clear errors if input is valid
        errorMsg.style.display = "none";
        tempInput.style.borderColor = "#ddd";
    }

    // Convert string input to a number
    const temp = parseFloat(inputValue);
    const from = fromUnit.value;
    const to = toUnit.value;
    let result;

    // CONVERSION LOGIC
    // If units are the same, no conversion needed
    if (from === to) {
        result = temp;
    } 
    // Celsius to others
    else if (from === "C") {
        if (to === "F") result = (temp * 9/5) + 32;
        if (to === "K") result = temp + 273.15;
    } 
    // Fahrenheit to others
    else if (from === "F") {
        if (to === "C") result = (temp - 32) * 5/9;
        if (to === "K") result = (temp - 32) * 5/9 + 273.15;
    } 
    // Kelvin to others
    else if (from === "K") {
        if (to === "C") result = temp - 273.15;
        if (to === "F") result = (temp - 273.15) * 9/5 + 32;
    }
}