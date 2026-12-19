// ===== CONSTANT VARIABLE DEMONSTRATION =====
// Constants cannot be reassigned once declared

const PI = 3.14;
console.log("✅ Initial value of PI:", PI);

// Uncommenting the line below would cause an error:
// PI = 3.14159; // ❌ TypeError: Assignment to constant variable

console.log("✅ Value of PI remains:", PI);

// ===== INTERACTIVE CIRCLE CALCULATOR =====
// Wait for DOM to fully load before attaching event listeners
document.addEventListener('DOMContentLoaded', function() {
    
    // Get DOM elements
    const radiusInput = document.getElementById('radius');
    const submitButton = document.getElementById('mysubmit');
    const resultDisplay = document.getElementById('result');
    
    // Calculate button click handler
    submitButton.onclick = function() {
        // Get radius value from input
        const radius = parseFloat(radiusInput.value);
        
        // Validate input
        if (!radius || radius <= 0) {
            resultDisplay.textContent = '⚠️ Please enter a valid positive number for radius!';
            resultDisplay.classList.remove('active');
            resultDisplay.style.background = '#ffebee';
            resultDisplay.style.color = '#c62828';
            resultDisplay.style.borderColor = '#ef5350';
            console.log('❌ Invalid input: radius must be a positive number');
            return;
        }
        
        // Calculate area and circumference using the constant PI
        const area = PI * radius * radius;
        const circumference = 2 * PI * radius;
        
        // Display results with formatting
        resultDisplay.innerHTML = `
            <div style="text-align: left;">
                <strong>📊 Results for Radius = ${radius}:</strong><br>
                🔵 Area = <strong>${area.toFixed(2)}</strong> square units<br>
                ⭕ Circumference = <strong>${circumference.toFixed(2)}</strong> units
            </div>
        `;
        resultDisplay.classList.add('active');
        
        // Console output for debugging
        console.log('=====================================');
        console.log(`📏 Radius: ${radius}`);
        console.log(`🔵 Area: ${area.toFixed(2)} square units`);
        console.log(`⭕ Circumference: ${circumference.toFixed(2)} units`);
        console.log(`📐 Using constant PI = ${PI}`);
        console.log('=====================================');
    };
    
    // Allow Enter key to trigger calculation
    radiusInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            submitButton.click();
        }
    });
    
    // Clear error styling when user starts typing
    radiusInput.addEventListener('input', function() {
        if (resultDisplay.textContent.includes('⚠️')) {
            resultDisplay.textContent = 'Enter a radius and click Calculate!';
            resultDisplay.style.background = 'rgba(255, 255, 255, 0.95)';
            resultDisplay.style.color = '#667eea';
            resultDisplay.style.borderColor = 'transparent';
        }
    });
    
    console.log('✅ Circle Calculator initialized successfully!');
    console.log('💡 Try entering different radius values to see the calculations.');
});

// ===== DEMONSTRATION OF CONST BEHAVIOR =====
console.log('\n===== CONST vs LET vs VAR =====');
console.log('const: Cannot be reassigned, block-scoped, must be initialized');
console.log('let: Can be reassigned, block-scoped');
console.log('var: Can be reassigned, function-scoped (older, avoid using)');