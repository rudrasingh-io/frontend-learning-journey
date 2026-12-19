// ============================================
// JAVASCRIPT FUNCTIONS - PRACTICAL EXAMPLES
// ============================================
// This file demonstrates various function concepts with real-world examples

console.log("=".repeat(60));
console.log("⚡ JAVASCRIPT FUNCTIONS - CONSOLE OUTPUT ⚡");
console.log("=".repeat(60));

// ============================================
// EXAMPLE 1: ADDITION FUNCTION
// ============================================
// Purpose: Adds two numbers and returns the result
// Parameters: a (number), b (number)
// Returns: Sum of a and b

function addNumbers(a, b) {
    return a + b;  // Return the sum of the two parameters
}

console.log("\n📌 Example 1: Addition Function");
console.log("-".repeat(40));
console.log("addNumbers(5, 10) =", addNumbers(5, 10));     // Outputs: 15
console.log("addNumbers(-3, 7) =", addNumbers(-3, 7));     // Outputs: 4
console.log("addNumbers(100, 250) =", addNumbers(100, 250)); // Outputs: 350

// Why use a function?
// Instead of writing a + b every time, we can reuse addNumbers()
// This makes code more readable and maintainable

// ============================================
// EXAMPLE 2: EVEN NUMBER CHECKER
// ============================================
// Purpose: Checks if a number is even or odd
// Parameters: num (number) - The number to check
// Returns: true if even, false if odd
// Logic: Uses modulo operator (%) - if num % 2 equals 0, it's even

function evennum(num) {
    // % (modulo) gives remainder after division
    // Even numbers divided by 2 have remainder 0
    if (num % 2 === 0) {
        return true;  // Number is even
    } else {
        return false; // Number is odd
    }
}

// Simplified version (same logic, cleaner code):
// function evennum(num) {
//     return num % 2 === 0;  // Returns boolean directly
// }

console.log("\n📌 Example 2: Even Number Checker");
console.log("-".repeat(40));
console.log("evennum(4) =", evennum(4));   // true - 4 is even
console.log("evennum(7) =", evennum(7));   // false - 7 is odd
console.log("evennum(0) =", evennum(0));   // true - 0 is even
console.log("evennum(100) =", evennum(100)); // true - 100 is even
console.log("evennum(-5) =", evennum(-5));  // false - -5 is odd

// ============================================
// EXAMPLE 3: PRIME NUMBER CHECKER
// ============================================
// Purpose: Determines if a number is prime
// Parameters: n (number) - The number to check
// Returns: true if prime, false if not prime
// 
// What is a Prime Number?
// A number greater than 1 that has no positive divisors other than 1 and itself
// Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29...

function primeCheck(n) {
    // Step 1: Check if number is 1 or less
    // Numbers <= 1 are not prime by definition
    if (n <= 1) return false;
    
    // Step 2: Check for divisors from 2 to √n
    // Why √n? If n has a divisor greater than √n, 
    // it must also have a corresponding divisor less than √n
    // This optimization makes the function much faster!
    
    // Example: For n=36, √36=6
    // We only need to check 2,3,4,5,6 instead of 2-35
    for (let i = 2; i <= Math.sqrt(n); i++) {
        // If n is divisible by i (remainder is 0), it's not prime
        if (n % i === 0) return false;
    }
    
    // Step 3: If no divisors found, number is prime
    return true;
}

console.log("\n📌 Example 3: Prime Number Checker");
console.log("-".repeat(40));
console.log("primeCheck(11) =", primeCheck(11));   // true - 11 is prime
console.log("primeCheck(15) =", primeCheck(15));   // false - 15 = 3 × 5
console.log("primeCheck(2) =", primeCheck(2));     // true - 2 is prime (smallest)
console.log("primeCheck(1) =", primeCheck(1));     // false - 1 is not prime
console.log("primeCheck(29) =", primeCheck(29));   // true - 29 is prime
console.log("primeCheck(100) =", primeCheck(100)); // false - 100 = 4 × 25

// ============================================
// ADDITIONAL EXAMPLES
// ============================================

// Example 4: Function with multiple return statements
console.log("\n📌 Example 4: Grade Calculator");
console.log("-".repeat(40));

function getGrade(score) {
    // Multiple return statements - function exits when first return is hit
    if (score >= 90) return "A - Excellent!";
    if (score >= 80) return "B - Great!";
    if (score >= 70) return "C - Good!";
    if (score >= 60) return "D - Pass";
    return "F - Fail";  // Default return if no condition is met
}

console.log("getGrade(95) =", getGrade(95));   // A - Excellent!
console.log("getGrade(82) =", getGrade(82));   // B - Great!
console.log("getGrade(55) =", getGrade(55));   // F - Fail

// ============================================
// FUNCTION BEST PRACTICES DEMONSTRATED
// ============================================
console.log("\n💡 Key Takeaways:");
console.log("-".repeat(40));
console.log("✓ Functions make code reusable");
console.log("✓ Use descriptive names (addNumbers, not add)");
console.log("✓ Keep functions focused on one task");
console.log("✓ Add comments to explain complex logic");
console.log("✓ Use return to send values back");
console.log("✓ Test with different inputs");

console.log("\n" + "=".repeat(60));
console.log("✨ End of Function Examples ✨");
console.log("=".repeat(60));