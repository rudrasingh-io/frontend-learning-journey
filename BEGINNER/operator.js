// ===== JAVASCRIPT OPERATORS DEMONSTRATION =====
// This file demonstrates the difference between equality operators in JavaScript

// ===== VARIABLE DECLARATION =====
const pi = 3.14;
console.log("Original pi value:", pi);
console.log("Type of pi:", typeof pi); // Output: number
console.log("\n===== COMPARISON OPERATORS =====\n");

// ===== 1. STRICT EQUALITY (===) - Compares VALUE and TYPE =====
// The === operator checks if both VALUE and DATA TYPE are the same
// It does NOT perform type conversion
// Syntax: value1 === value2

console.log("--- Test 1: Strict Equality with Number ---");
if (pi === 3.14) {
    console.log("✅ pi is equal(===) to 3.14");
    console.log("   Explanation: Both are numbers with the same value");
} else {
    console.log("❌ pi is not equal(===) to 3.14");
}

console.log("\n--- Test 2: Strict Equality with String ---");
// Comparing number 3.14 with string "3.14"
if (pi === "3.14") {
    console.log("✅ pi is equal(===) to (\"3.14\") ");
} else {
    console.log("❌ pi is not equal(===) to (\"3.14\")");
    console.log("   Explanation: pi is a NUMBER (3.14) but \"3.14\" is a STRING");
    console.log("   Types are different: number !== string");
}

// ===== 2. STRICT INEQUALITY (!==) - Opposite of === =====
// The !== operator checks if VALUE or TYPE are different
// Returns true if they are NOT strictly equal
// Syntax: value1 !== value2

console.log("\n--- Test 3: Strict Inequality (!==) ---");
if (pi !== 3.14) {
    console.log("❌ pi is not equal(!==) to (3.14)");
} else {
    console.log("✅ pi is equal(===) to (3.14)");
    console.log("   Explanation: Since pi === 3.14 is true, pi !== 3.14 is false");
    console.log("   Both have the same value AND type");
}

// ===== 3. LOOSE EQUALITY (==) - Compares VALUE only (with type conversion) =====
// The == operator performs TYPE CONVERSION before comparing
// It converts both values to the same type, then compares
// Also called "abstract equality" or "type-coercing equality"
// Syntax: value1 == value2

console.log("\n--- Test 4: Loose Equality with String (==) ---");
if (pi == "3.14") {
    console.log("✅ pi is equal(==) to (\"3.14\")");
    console.log("   Explanation: JavaScript converts \"3.14\" (string) to 3.14 (number)");
    console.log("   Then compares: 3.14 == 3.14 → true");
    console.log("   Type conversion: string \"3.14\" → number 3.14");
} else {
    console.log("❌ pi is not equal(==) to (\"3.14\")");
}

console.log("\n--- Test 5: Loose Equality with Number (==) ---");
if (pi == 3.14) {
    console.log("✅ pi is equal(==) to (3.14)");
    console.log("   Explanation: Both are already numbers, so no conversion needed");
    console.log("   Direct comparison: 3.14 == 3.14 → true");
} else {
    console.log("❌ pi is not equal(==) to (3.14)");
}

// ===== KEY DIFFERENCES SUMMARY =====
console.log("\n===== KEY DIFFERENCES SUMMARY =====");
console.log("📌 === (Strict Equality):");
console.log("   • Compares both VALUE and TYPE");
console.log("   • NO type conversion");
console.log("   • More predictable and recommended");
console.log("   • Example: 3.14 === \"3.14\" → false (different types)");

console.log("\n📌 == (Loose Equality):");
console.log("   • Compares VALUE only");
console.log("   • PERFORMS type conversion");
console.log("   • Can lead to unexpected results");
console.log("   • Example: 3.14 == \"3.14\" → true (after conversion)");

console.log("\n📌 !== (Strict Inequality):");
console.log("   • Opposite of ===");
console.log("   • Returns true if VALUE or TYPE are different");
console.log("   • NO type conversion");

console.log("\n📌 != (Loose Inequality):");
console.log("   • Opposite of ==");
console.log("   • Returns true if values are different (after type conversion)");
console.log("   • PERFORMS type conversion");

// ===== MORE EXAMPLES =====
console.log("\n===== ADDITIONAL EXAMPLES =====");

// Example 1: Comparing with zero
console.log("\n--- Example 1: Zero Comparisons ---");
console.log("0 == false:", 0 == false);    // true (0 converts to false)
console.log("0 === false:", 0 === false);  // false (different types)

// Example 2: Comparing with empty string
console.log("\n--- Example 2: Empty String Comparisons ---");
console.log("\"\" == false:", "" == false);    // true ("" converts to false)
console.log("\"\" === false:", "" === false);  // false (different types)

// Example 3: Null and undefined
console.log("\n--- Example 3: Null and Undefined ---");
console.log("null == undefined:", null == undefined);    // true (special case)
console.log("null === undefined:", null === undefined);  // false (different types)

// Example 4: Number comparisons
console.log("\n--- Example 4: Number Comparisons ---");
console.log("5 == \"5\":", 5 == "5");      // true (string converts to number)
console.log("5 === \"5\":", 5 === "5");    // false (different types)

// ===== BEST PRACTICES =====
console.log("\n===== BEST PRACTICES =====");
console.log("✅ ALWAYS use === and !== in your code");
console.log("✅ Avoid == and != to prevent unexpected behavior");
console.log("✅ If type conversion is needed, do it explicitly");
console.log("✅ Be explicit about your intentions");

console.log("\n===== END OF DEMONSTRATION =====");