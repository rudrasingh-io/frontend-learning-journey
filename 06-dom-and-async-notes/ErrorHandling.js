/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                    ERROR HANDLING IN JAVASCRIPT                              ║
║                  Comprehensive Error Management Guide                        ║
╚══════════════════════════════════════════════════════════════════════════════╝

Error = An Object that is created to represent a problem that occurs
       Commonly occurs with:
       - User input validation
       - Network requests
       - Database connections
       - File operations
       - Mathematical operations
       - Type mismatches

try {}      = Encloses code that might potentially cause an error
catch {}    = Catches and handles any thrown errors from try block
finally {}  = (Optional) Always executes, used for cleanup operations
              Examples: Close files, close connections, release resources
*/

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 1: BASIC TRY-CATCH-FINALLY DEMONSTRATION
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
console.log("%c SECTION 1: Basic Try-Catch-Finally", "color: #667eea; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");

try {
    console.log("%c✅ Entering try block", "color: #28a745;");
    console.log("Hello from try block!");
    
    // These comments show where different types of errors might occur:
    // NETWORK ERRORS - fetch(), XMLHttpRequest
    // PROMISE REJECTION - Rejected promises
    // SECURITY ERRORS - CORS, permission issues
    // TYPE ERRORS - Accessing properties of null/undefined
    
    console.log("%c✅ Try block executed successfully", "color: #28a745;");
} 
catch (error) {
    // Multiple ways to handle errors:
    
    console.error(error); // ✅ Preferred for logging errors (shows full error object)
    
    console.log("An error occurred: " + error.message); // Access error message
    
    // Other options (commented out):
    // alert("An error occurred: " + error.message); // ❌ Not preferred for logging
    // throw new Error("Custom error message"); // Re-throw a custom error if needed
    // console.log(error); // ⚠️ Less informative than console.error()
} 
finally {
    // This block ALWAYS executes, regardless of success or error
    // Perfect for cleanup operations:
    // - CLOSE FILES
    // - CLOSE CONNECTIONS
    // - RELEASE RESOURCES
    // - RESET FLAGS
    // - LOG COMPLETION
    
    console.log("%c🎬 Finally block: This always executes", "color: #ffc107; font-weight: bold;");
}

console.log("%c✅ Execution continues after try-catch-finally\n", "color: #28a745;");


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 2: ERROR OBJECT PROPERTIES
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #764ba2; font-weight: bold;");
console.log("%c SECTION 2: Understanding the Error Object", "color: #764ba2; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #764ba2; font-weight: bold;");

try {
    // Intentionally cause an error
    const undefinedVariable = null;
    undefinedVariable.someMethod(); // This will throw a TypeError
} catch (error) {
    console.log("%c📦 Error Object Properties:", "color: #667eea; font-weight: bold;");
    console.log("  • Name:", error.name);           // Type of error (e.g., "TypeError")
    console.log("  • Message:", error.message);     // Human-readable description
    console.log("  • Stack:", error.stack);         // Stack trace (full call stack)
    console.log("\n%c🔍 Full Error Object:", "color: #667eea; font-weight: bold;");
    console.error(error); // Shows complete error with styling
}
console.log("");


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 3: BUILT-IN ERROR TYPES
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #dc3545; font-weight: bold;");
console.log("%c SECTION 3: Built-in Error Types", "color: #dc3545; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #dc3545; font-weight: bold;");

// 1. ReferenceError - Variable doesn't exist
try {
    console.log(nonExistentVariable);
} catch (error) {
    console.log("%c❌ ReferenceError:", "color: #dc3545; font-weight: bold;", error.message);
}

// 2. TypeError - Value is not of expected type
try {
    const num = 42;
    num.toUpperCase(); // Numbers don't have toUpperCase method
} catch (error) {
    console.log("%c❌ TypeError:", "color: #dc3545; font-weight: bold;", error.message);
}

// 3. RangeError - Value is outside valid range
try {
    const arr = new Array(-1); // Negative array length
} catch (error) {
    console.log("%c❌ RangeError:", "color: #dc3545; font-weight: bold;", error.message);
}

// 4. URIError - Invalid URI handling
try {
    decodeURIComponent('%'); // Invalid URI component
} catch (error) {
    console.log("%c❌ URIError:", "color: #dc3545; font-weight: bold;", error.message);
}

console.log("");


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 4: THROWING CUSTOM ERRORS
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #ffc107; font-weight: bold;");
console.log("%c SECTION 4: Custom Error Throwing", "color: #ffc107; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #ffc107; font-weight: bold;");

/**
 * Validates user age
 * @param {number} age - The age to validate
 * @returns {string} Success message
 * @throws {Error} If age is invalid
 */
function validateAge(age) {
    if (typeof age !== 'number') {
        throw new Error("Invalid type: Age must be a number");
    }
    if (age < 0) {
        throw new Error("Invalid value: Age must be positive");
    }
    if (age < 18) {
        throw new Error("Access denied: Must be 18 or older");
    }
    return "✅ Access granted";
}

// Test with valid age
try {
    console.log("%c Testing age validation:", "color: #667eea; font-weight: bold;");
    console.log("  Age 25:", validateAge(25));
} catch (error) {
    console.error("  ❌ Validation failed:", error.message);
}

// Test with invalid age
try {
    console.log("  Age -5:", validateAge(-5));
} catch (error) {
    console.error("  ❌ Validation failed:", error.message);
}

// Test with invalid type
try {
    console.log("  Age 'twenty':", validateAge("twenty"));
} catch (error) {
    console.error("  ❌ Validation failed:", error.message);
}

console.log("");


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 5: CUSTOM ERROR CLASSES
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
console.log("%c SECTION 5: Custom Error Classes", "color: #667eea; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");

/**
 * Custom error class for validation errors
 * @extends Error
 */
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
        this.timestamp = new Date();
    }
}

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 * @throws {ValidationError} If email is invalid
 */
function validateEmail(email) {
    if (!email || typeof email !== 'string') {
        throw new ValidationError("Email is required and must be a string");
    }
    if (!email.includes("@")) {
        throw new ValidationError("Invalid email format: Missing @ symbol");
    }
    if (!email.includes(".")) {
        throw new ValidationError("Invalid email format: Missing domain");
    }
    return true;
}

// Test custom error class
try {
    console.log("%c Testing email validation:", "color: #667eea; font-weight: bold;");
    validateEmail("invalid-email");
} catch (error) {
    if (error instanceof ValidationError) {
        console.error("  ❌ Custom ValidationError:", error.message);
        console.log("  • Error name:", error.name);
        console.log("  • Timestamp:", error.timestamp.toLocaleString());
    } else {
        console.error("  ❌ Unknown error:", error);
    }
}

// Test with valid email
try {
    validateEmail("user@example.com");
    console.log("  ✅ Valid email: user@example.com");
} catch (error) {
    console.error("  ❌", error.message);
}

console.log("");


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 6: PROMISE ERROR HANDLING
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #28a745; font-weight: bold;");
console.log("%c SECTION 6: Promise Error Handling", "color: #28a745; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #28a745; font-weight: bold;");

/**
 * Simulates an asynchronous operation that might fail
 * @param {boolean} shouldSucceed - Whether the operation should succeed
 * @returns {Promise} Promise that resolves or rejects
 */
function simulateAsyncOperation(shouldSucceed = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldSucceed) {
                resolve("✅ Operation completed successfully!");
            } else {
                reject(new Error("❌ Operation failed!"));
            }
        }, 1000);
    });
}

// Example 1: Using .catch() method
console.log("%c⏳ Starting Promise with .catch()...", "color: #667eea;");
simulateAsyncOperation(false)
    .then(result => {
        console.log("  Success:", result);
    })
    .catch(error => {
        console.error("  Promise error caught:", error.message);
    })
    .finally(() => {
        console.log("  🎬 Promise completed (finally block)\n");
    });


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 7: ASYNC/AWAIT ERROR HANDLING
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #764ba2; font-weight: bold;");
console.log("%c SECTION 7: Async/Await Error Handling", "color: #764ba2; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #764ba2; font-weight: bold;");

/**
 * Async function demonstrating error handling with try-catch
 */
async function fetchDataDemo() {
    try {
        console.log("%c⏳ Fetching data with async/await...", "color: #667eea;");
        
        // Simulate async operation
        const result = await simulateAsyncOperation(true);
        console.log("  ✅", result);
        
    } catch (error) {
        console.error("  ❌ Async error caught:", error.message);
        
        // Handle specific error types
        if (error instanceof TypeError) {
            console.error("  → This is a TypeError");
        } else if (error instanceof ReferenceError) {
            console.error("  → This is a ReferenceError");
        }
        
    } finally {
        console.log("  🎬 Async operation completed\n");
    }
}

// Execute async function
fetchDataDemo();


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 8: INTERACTIVE DIVISION CALCULATOR
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #dc3545; font-weight: bold;");
console.log("%c SECTION 8: Interactive Division Calculator", "color: #dc3545; font-size: 16px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #dc3545; font-weight: bold;");

try {
    console.log("%c🧮 Division Calculator Demo", "color: #667eea; font-weight: bold;");
    
    // Get user input
    const dividend = window.prompt("Enter the dividend (number to be divided):");
    const divisor = window.prompt("Enter the divisor (number to divide by):");
    
    // Convert to numbers
    const numDividend = Number(dividend);
    const numDivisor = Number(divisor);
    
    // Validation: Check if inputs are valid numbers
    if (isNaN(numDividend) || isNaN(numDivisor)) {
        throw new Error("Invalid input: Please enter numeric values only.");
    }
    
    // Validation: Check if divisor is zero
    if (numDivisor === 0) {
        throw new Error("Math error: Division by zero is not allowed.");
    }
    
    // Validation: Check if result is finite
    const result = numDividend / numDivisor;
    if (!isFinite(result)) {
        throw new Error("Math error: Result is not a finite number.");
    }
    
    // Success!
    console.log("%c✅ Calculation successful!", "color: #28a745; font-weight: bold;");
    console.log(`  ${numDividend} ÷ ${numDivisor} = ${result}`);
    console.log(`  Result: ${result.toFixed(2)}`);
    
} catch (error) {
    // Handle errors
    console.error("%c❌ Error occurred:", "color: #dc3545; font-weight: bold;", error.message);
    alert("Error occurred: " + error.message);
    
    // Log error details
    console.log("  • Error name:", error.name);
    console.log("  • Error message:", error.message);
    
} finally {
    // Cleanup and logging
    console.log("%c🎬 Division operation completed.", "color: #ffc107; font-weight: bold;");
    console.log("  → Inputs validated");
    console.log("  → Calculation attempted");
    console.log("  → Error handling applied");
}

console.log("\n%c✅ Script execution continues after error handling...", "color: #28a745; font-weight: bold;");


// ═══════════════════════════════════════════════════════════════════════════
// SECTION 9: BEST PRACTICES SUMMARY
// ═══════════════════════════════════════════════════════════════════════════

setTimeout(() => {
    console.log("\n%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
    console.log("%c ERROR HANDLING BEST PRACTICES", "color: #667eea; font-size: 18px; font-weight: bold;");
    console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
    
    console.log(`
%c✅ DO:
  • Use try-catch for operations that might fail
  • Provide specific, helpful error messages
  • Log errors with console.error()
  • Use finally for cleanup operations
  • Create custom error classes for domain-specific errors
  • Validate input before processing
  • Handle async errors with try-catch or .catch()
  
%c❌ DON'T:
  • Leave catch blocks empty
  • Use console.log() for errors (use console.error())
  • Ignore errors silently
  • Forget cleanup in finally blocks
  • Use generic error messages
  • Catch errors you can't handle
    `, "color: #28a745;", "color: #dc3545;");
    
    console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
    console.log("%c🎓 You've completed the Error Handling tutorial!", "color: #28a745; font-size: 16px; font-weight: bold;");
    console.log("%c═══════════════════════════════════════════════════════\n", "color: #667eea; font-weight: bold;");
}, 2000);