/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                      INTERACTIVE CALCULATOR                                  ║
║              Professional Calculator with Error Handling                     ║
╚══════════════════════════════════════════════════════════════════════════════╝
*/

// ═══════════════════════════════════════════════════════════════════════════
// GLOBAL VARIABLES
// ═══════════════════════════════════════════════════════════════════════════

const display = document.getElementById("display");
let currentValue = "";
let previousValue = "";
let operator = "";
let shouldResetDisplay = false;

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 1: DISPLAY FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Appends a character to the display
 * @param {string} value - The character to append (number, operator, or decimal)
 */
function appendToDisplay(value) {
    try {
        // If we just calculated a result, start fresh with new number
        if (shouldResetDisplay && !isOperator(value)) {
            display.value = "";
            shouldResetDisplay = false;
        }

        // Prevent multiple decimal points
        if (value === "." && display.value.includes(".")) {
            console.warn("⚠️ Multiple decimal points not allowed");
            return;
        }

        // Prevent multiple operators in a row
        if (isOperator(value) && isOperator(display.value.slice(-1))) {
            display.value = display.value.slice(0, -1);
        }

        // Append the value to display
        display.value += value;
        
        // Add visual feedback
        addButtonFeedback();
        
        console.log(`✅ Added: ${value} | Display: ${display.value}`);
        
    } catch (error) {
        console.error("❌ Error in appendToDisplay:", error.message);
        showError("Input Error");
    }
}

/**
 * Clears the calculator display and resets all values
 */
function clearDisplay() {
    try {
        display.value = "";
        currentValue = "";
        previousValue = "";
        operator = "";
        shouldResetDisplay = false;
        
        // Visual feedback
        display.classList.add("clearing");
        setTimeout(() => {
            display.classList.remove("clearing");
        }, 200);
        
        console.log("%c🗑️ Display cleared", "color: #ffc107; font-weight: bold;");
        
    } catch (error) {
        console.error("❌ Error in clearDisplay:", error.message);
    }
}

/**
 * Deletes the last character from display (Backspace functionality)
 */
function backspace() {
    try {
        if (display.value.length > 0) {
            display.value = display.value.slice(0, -1);
            console.log(`⬅️ Backspace | Display: ${display.value}`);
        }
    } catch (error) {
        console.error("❌ Error in backspace:", error.message);
    }
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 2: CALCULATION FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Calculates and displays the result of the expression
 */
function calculateResult() {
    try {
        console.log("%c📊 Calculating Result...", "color: #667eea; font-weight: bold;");
        
        const expression = display.value;
        
        // Validate expression
        if (!expression || expression.trim() === "") {
            console.warn("⚠️ Empty expression");
            return;
        }

        // Check for invalid expressions
        if (hasInvalidSyntax(expression)) {
            throw new Error("Invalid mathematical expression");
        }

        // Evaluate the expression safely
        //its an built in method
        const result = evaluateExpression(expression);
        
        // Check if result is valid
        if (!isFinite(result)) {
            throw new Error("Result is not a finite number");
        }

        // Format the result
        const formattedResult = formatResult(result);
        
        // Display the result
        display.value = formattedResult;
        shouldResetDisplay = true;
        
        // Add success animation
        display.classList.add("result-animation");
        setTimeout(() => {
            display.classList.remove("result-animation");
        }, 500);
        
        console.log(`%c✅ Result: ${expression} = ${formattedResult}`, "color: #28a745; font-weight: bold;");
        
    } catch (error) {
        console.error("❌ Calculation Error:", error.message);
        showError("Error");
        display.value = "";
    }
}

/**
 * Safely evaluates a mathematical expression
 * @param {string} expression - The expression to evaluate
 * @returns {number} The calculated result
 */
function evaluateExpression(expression) {
    try {
        // Remove any non-mathematical characters for security
        const sanitized = expression.replace(/[^0-9+\-*/.() ]/g, '');
        
        // Use Function constructor for safer evaluation than eval()
        const result = Function('"use strict"; return (' + sanitized + ')')();
        
        return result;
        
    } catch (error) {
        throw new Error("Invalid expression: " + error.message);
    }
}

/**
 * Formats the result for display
 * @param {number} num - The number to format
 * @returns {string} Formatted number string
 */
function formatResult(num) {
    // Handle very small or very large numbers
    if (Math.abs(num) < 0.000001 && num !== 0) {
        return num.toExponential(6);
    }
    if (Math.abs(num) > 999999999) {
        return num.toExponential(6);
    }
    
    // Round to 8 decimal places to avoid floating point errors
    const rounded = Math.round(num * 100000000) / 100000000;
    
    // Convert to string and remove trailing zeros
    return rounded.toString();
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 3: VALIDATION FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Checks if a character is an operator
 * @param {string} char - Character to check
 * @returns {boolean} True if character is an operator
 */
function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

/**
 * Checks if expression has invalid syntax
 * @param {string} expression - Expression to validate
 * @returns {boolean} True if syntax is invalid
 */
function hasInvalidSyntax(expression) {
    // Check for operators at start or end
    if (isOperator(expression[0]) && expression[0] !== '-') {
        return true;
    }
    if (isOperator(expression[expression.length - 1])) {
        return true;
    }
    
    // Check for consecutive operators
    for (let i = 0; i < expression.length - 1; i++) {
        if (isOperator(expression[i]) && isOperator(expression[i + 1])) {
            return true;
        }
    }
    
    // Check for multiple decimal points in a number
    const numbers = expression.split(/[+\-*/]/);
    for (let num of numbers) {
        if (num.split('.').length > 2) {
            return true;
        }
    }
    
    return false;
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 4: SPECIAL FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Calculates percentage
 */
function calculatePercentage() {
    try {
        const value = parseFloat(display.value);
        if (!isNaN(value)) {
            display.value = (value / 100).toString();
            console.log(`📊 Percentage: ${value}% = ${display.value}`);
        }
    } catch (error) {
        console.error("❌ Error in percentage:", error.message);
    }
}

/**
 * Toggles positive/negative sign
 */
function toggleSign() {
    try {
        const value = parseFloat(display.value);
        if (!isNaN(value)) {
            display.value = (-value).toString();
            console.log(`➕➖ Toggle sign: ${display.value}`);
        }
    } catch (error) {
        console.error("❌ Error in toggleSign:", error.message);
    }
}

/**
 * Calculates square root
 */
function calculateSquareRoot() {
    try {
        const value = parseFloat(display.value);
        if (value < 0) {
            throw new Error("Cannot calculate square root of negative number");
        }
        if (!isNaN(value)) {
            display.value = Math.sqrt(value).toString();
            shouldResetDisplay = true;
            console.log(`√ Square root calculated: ${display.value}`);
        }
    } catch (error) {
        console.error("❌ Error in square root:", error.message);
        showError("Math Error");
    }
}

/**
 * Calculates square (x²)
 */
function calculateSquare() {
    try {
        const value = parseFloat(display.value);
        if (!isNaN(value)) {
            display.value = (value * value).toString();
            shouldResetDisplay = true;
            console.log(`x² Square calculated: ${display.value}`);
        }
    } catch (error) {
        console.error("❌ Error in square:", error.message);
    }
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 5: UI FEEDBACK FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Shows error message in display
 * @param {string} message - Error message to show
 */
function showError(message) {
    display.value = message;
    display.classList.add("error");
    
    setTimeout(() => {
        display.classList.remove("error");
        display.value = "";
    }, 1500);
}

/**
 * Adds visual feedback for button press
 */
function addButtonFeedback() {
    display.classList.add("pulse");
    setTimeout(() => {
        display.classList.remove("pulse");
    }, 100);
}


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 6: KEYBOARD SUPPORT
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Handles keyboard input for calculator
 */
document.addEventListener('keydown', function(event) {
    try {
        const key = event.key;
        
        // Numbers and operators
        if (/^[0-9+\-*/.()]$/.test(key)) {
            event.preventDefault();
            appendToDisplay(key);
        }
        // Enter or Equals for calculation
        else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            calculateResult();
        }
        // Escape or Delete for clear
        else if (key === 'Escape' || key === 'Delete') {
            event.preventDefault();
            clearDisplay();
        }
        // Backspace
        else if (key === 'Backspace') {
            event.preventDefault();
            backspace();
        }
        // Percentage
        else if (key === '%') {
            event.preventDefault();
            calculatePercentage();
        }
        
        console.log(`⌨️ Key pressed: ${key}`);
        
    } catch (error) {
        console.error("❌ Keyboard error:", error.message);
    }
});


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 7: INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════

// Initialize calculator on page load
window.addEventListener('load', function() {
    console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
    console.log("%c🧮 CALCULATOR INITIALIZED", "color: #667eea; font-size: 18px; font-weight: bold;");
    console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
    console.log("%c✅ Display ready", "color: #28a745;");
    console.log("%c✅ Buttons active", "color: #28a745;");
    console.log("%c⌨️ Keyboard support enabled", "color: #28a745;");
    console.log("%c💡 TIP: You can use your keyboard for input!", "color: #ffc107; font-weight: bold;");
    console.log("%c   • Numbers: 0-9", "color: #666;");
    console.log("%c   • Operators: + - * /", "color: #666;");
    console.log("%c   • Enter/= : Calculate", "color: #666;");
    console.log("%c   • Escape/Delete : Clear", "color: #666;");
    console.log("%c   • Backspace : Delete last", "color: #666;");
    console.log("%c═══════════════════════════════════════════════════════\n", "color: #667eea; font-weight: bold;");
    
    // Focus on display
    display.focus();
});


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 8: ERROR HANDLING DEMONSTRATION
// ═══════════════════════════════════════════════════════════════════════════

// Example: Testing error handling
setTimeout(() => {
    console.log("%c🔍 Calculator Features:", "color: #764ba2; font-weight: bold; font-size: 14px;");
    console.log("  ✅ Basic operations: +, -, *, /");
    console.log("  ✅ Decimal support with validation");
    console.log("  ✅ Error handling for invalid expressions");
    console.log("  ✅ Division by zero protection");
    console.log("  ✅ Keyboard input support");
    console.log("  ✅ Visual feedback animations");
    console.log("  ✅ Responsive design");
    console.log("  ✅ Clear and backspace functions");
}, 1000);
