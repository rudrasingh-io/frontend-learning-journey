// ============================================
// TEMPERATURE CONVERTER
// ============================================
// This script provides functions to convert temperatures between 
// Celsius and Fahrenheit with input validation and error handling

console.log("=".repeat(60));
console.log("🌡️ TEMPERATURE CONVERTER LOADED");
console.log("=".repeat(60));

// ============================================
// FUNCTION: CONVERT CELSIUS TO FAHRENHEIT
// ============================================
// Formula: °F = (°C × 9/5) + 32
// Example: 25°C = (25 × 9/5) + 32 = 77°F
//
// Parameters: None (reads from input field)
// Returns: Nothing (updates result div)

function convertToFahrenheit() {
    // Get the value from the Celsius input field
    const celsiusInput = document.getElementById('celsius').value;
    
    // ============================================
    // INPUT VALIDATION
    // ============================================
    // Check if input is empty or not a valid number
    if (celsiusInput === '' || isNaN(celsiusInput)) {
        document.getElementById('result').innerText = '⚠️ Please enter a valid number in Celsius!';
        document.getElementById('result').style.color = '#f44336';
        document.getElementById('result').style.background = '#ffebee';
        document.getElementById('result').style.borderLeftColor = '#f44336';
        console.log("❌ Invalid Celsius input");
        return; // Exit function if input is invalid
    }
    
    // Convert string to number
    const celsius = Number(celsiusInput);
    
    // ============================================
    // CONVERSION CALCULATION
    // ============================================
    // Apply the Celsius to Fahrenheit formula
    // Multiply by 9/5 (or 1.8), then add 32
    const fahrenheit = (celsius * 9/5) + 32;
    
    // ============================================
    // DISPLAY RESULT
    // ============================================
    // toFixed(2) rounds the result to 2 decimal places
    // Example: 25.456789 becomes 25.46
    document.getElementById('result').innerText = `${celsius}°C = ${fahrenheit.toFixed(2)}°F`;
    
    // Reset styling to success colors
    document.getElementById('result').style.color = '#667eea';
    document.getElementById('result').style.background = 'linear-gradient(120deg, #e3f2fd 0%, #f3e5f5 100%)';
    document.getElementById('result').style.borderLeftColor = '#667eea';
    
    // Log conversion to console for debugging
    console.log(`✅ Conversion: ${celsius}°C → ${fahrenheit.toFixed(2)}°F`);
    
    // Optional: Clear the Fahrenheit input to avoid confusion
    document.getElementById('fahrenheit').value = '';
}

// ============================================
// FUNCTION: CONVERT FAHRENHEIT TO CELSIUS
// ============================================
// Formula: °C = (°F - 32) × 5/9
// Example: 77°F = (77 - 32) × 5/9 = 25°C
//
// Parameters: None (reads from input field)
// Returns: Nothing (updates result div)

function convertToCelsius() {
    // Get the value from the Fahrenheit input field
    const fahrenheitInput = document.getElementById('fahrenheit').value;
    
    // ============================================
    // INPUT VALIDATION
    // ============================================
    // Check if input is empty or not a valid number
    if (fahrenheitInput === '' || isNaN(fahrenheitInput)) {
        document.getElementById('result').innerText = '⚠️ Please enter a valid number in Fahrenheit!';
        document.getElementById('result').style.color = '#f44336';
        document.getElementById('result').style.background = '#ffebee';
        document.getElementById('result').style.borderLeftColor = '#f44336';
        console.log("❌ Invalid Fahrenheit input");
        return; // Exit function if input is invalid
    }
    
    // Convert string to number
    const fahrenheit = Number(fahrenheitInput);
    
    // ============================================
    // CONVERSION CALCULATION
    // ============================================
    // Apply the Fahrenheit to Celsius formula
    // Subtract 32, then multiply by 5/9 (or divide by 1.8)
    const celsius = (fahrenheit - 32) * 5/9;
    
    // ============================================
    // DISPLAY RESULT
    // ============================================
    // toFixed(2) rounds the result to 2 decimal places
    // Example: 25.456789 becomes 25.46
    document.getElementById('result').innerText = `${fahrenheit}°F = ${celsius.toFixed(2)}°C`;
    
    // Reset styling to success colors
    document.getElementById('result').style.color = '#667eea';
    document.getElementById('result').style.background = 'linear-gradient(120deg, #e3f2fd 0%, #f3e5f5 100%)';
    document.getElementById('result').style.borderLeftColor = '#667eea';
    
    // Log conversion to console for debugging
    console.log(`✅ Conversion: ${fahrenheit}°F → ${celsius.toFixed(2)}°C`);
    
    // Optional: Clear the Celsius input to avoid confusion
    document.getElementById('celsius').value = '';
}

// ============================================
// OPTIONAL: ADD ENTER KEY SUPPORT
// ============================================
// Allow users to press Enter key to convert

document.getElementById('celsius').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent form submission
        convertToFahrenheit();
    }
});

document.getElementById('fahrenheit').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent form submission
        convertToCelsius();
    }
});

// ============================================
// INTERESTING TEMPERATURE FACTS
// ============================================
console.log("\n💡 Temperature Facts:");
console.log("-".repeat(60));
console.log("❄️  Absolute Zero: -273.15°C = -459.67°F (coldest possible)");
console.log("🧊 Water Freezes: 0°C = 32°F");
console.log("🏠 Room Temperature: ~20-25°C = 68-77°F");
console.log("🌡️  Body Temperature: 37°C = 98.6°F");
console.log("💧 Water Boils: 100°C = 212°F");
console.log("🔥 Same Temperature: -40°C = -40°F (they meet!)");
console.log("=".repeat(60));