// ============================================
// JAVASCRIPT ARROW FUNCTIONS GUIDE
// ============================================
/*
    ARROW FUNCTIONS (ES6+)
    
    Definition:
    - A concise way to write function expressions
    - Introduced in ECMAScript 6 (ES2015)
    - Good for simple functions that you use only once
    
    Syntax: (parameters) => expression
    
    Key Features:
    1. Shorter syntax than traditional functions
    2. Implicit return for single expressions
    3. Lexical 'this' binding (inherits from parent scope)
    4. Cannot be used as constructors
    5. No 'arguments' object
    6. Perfect for callbacks and array methods
    
    When to Use:
    ✓ Array methods (map, filter, reduce, forEach)
    ✓ Callbacks (setTimeout, promises)
    ✓ Short utility functions
    ✓ When you need to preserve outer 'this'
    
    When NOT to Use:
    ✗ Object methods (need their own 'this')
    ✗ Constructor functions
    ✗ When you need 'arguments' object
    ✗ When you need dynamic 'this' binding
*/

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║         JAVASCRIPT ARROW FUNCTIONS - EXAMPLES             ║");
console.log("╚════════════════════════════════════════════════════════════╝");

// ============================================
// 1. BASIC ARROW FUNCTION SYNTAX
// ============================================

console.log("\n📌 1. BASIC ARROW FUNCTION SYNTAX");
console.log("=".repeat(70));

// Traditional function expression
console.log("\n1.1 Traditional vs Arrow Function:");
console.log("-".repeat(50));

const traditionalGreet = function(name) {
    return `Hello, ${name}!`;
};
console.log("Traditional:", traditionalGreet("Rudra"));

// Arrow function with block body
const arrowGreet = (name) => {
    return `Hello, ${name}!`;
};
console.log("Arrow (block):", arrowGreet("Rudra"));

// Arrow function with implicit return
const shortGreet = name => `Hello, ${name}!`;
console.log("Arrow (short):", shortGreet("Rudra"));
console.log("✓ All three produce the same result!");

// ============================================
// 2. SYNTAX VARIATIONS
// ============================================

console.log("\n📌 2. SYNTAX VARIATIONS");
console.log("=".repeat(70));

// Multiple parameters with block body
console.log("\n2.1 Multiple Parameters + Block Body:");
console.log("-".repeat(50));
const add1 = (a, b) => {
    return a + b;
};
console.log("add(3, 4) =", add1(3, 4));

// Multiple parameters with implicit return
console.log("\n2.2 Multiple Parameters + Implicit Return:");
console.log("-".repeat(50));
const add2 = (a, b) => a + b;
console.log("add(5, 7) =", add2(5, 7));
console.log("✓ No curly braces, no return keyword needed!");

// Single parameter (parentheses optional)
console.log("\n2.3 Single Parameter (Parentheses Optional):");
console.log("-".repeat(50));
const square = x => x * x;
console.log("square(5) =", square(5));
console.log("✓ Single parameter doesn't need parentheses!");

// No parameters (parentheses required)
console.log("\n2.4 No Parameters (Parentheses Required):");
console.log("-".repeat(50));
const greetWorld = () => "Hello, World!";
console.log("greetWorld() =", greetWorld());
console.log("✓ Empty parentheses required for no parameters!");

// ============================================
// 3. ARROW FUNCTIONS WITH ARRAY METHODS
// ============================================

console.log("\n📌 3. ARROW FUNCTIONS WITH ARRAY METHODS");
console.log("=".repeat(70));

const numbers = [1, 2, 3, 4, 5];
console.log("\nOriginal Array:", numbers);

// 3.1 map() - Transform elements
console.log("\n3.1 Using map() with Arrow Function:");
console.log("-".repeat(50));
const squares = numbers.map(n => n * n);
console.log("Squares:", squares);
console.log("✓ Syntax: numbers.map(n => n * n)");

// 3.2 filter() - Select elements
console.log("\n3.2 Using filter() with Arrow Function:");
console.log("-".repeat(50));
const evenNumbers = numbers.filter(n => n % 2 === 0);
const oddNumbers = numbers.filter(n => n % 2 !== 0);
console.log("Even Numbers:", evenNumbers);
console.log("Odd Numbers:", oddNumbers);
console.log("✓ Syntax: numbers.filter(n => n % 2 === 0)");

// 3.3 reduce() - Calculate single value
console.log("\n3.3 Using reduce() with Arrow Function:");
console.log("-".repeat(50));
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Sum:", sum);
console.log("✓ Syntax: numbers.reduce((acc, curr) => acc + curr, 0)");

// 3.4 Sum of squares
console.log("\n3.4 Sum of Squares (Combining Methods):");
console.log("-".repeat(50));
const sumOfSquares = squares.reduce((acc, curr) => acc + curr, 0);
console.log("Sum of Squares:", sumOfSquares);
console.log("✓ Calculation: 1 + 4 + 9 + 16 + 25 = 55");

// 3.5 Chaining methods
console.log("\n3.5 Method Chaining:");
console.log("-".repeat(50));
const result = numbers
    .map(n => n * n)           // Square each number
    .filter(n => n % 2 === 0)  // Keep only even squares
    .reduce((acc, curr) => acc + curr, 0);  // Sum them
console.log("Chained result:", result);
console.log("✓ Steps: square → filter evens → sum = 4 + 16 = 20");

// ============================================
// 4. LEXICAL 'THIS' BINDING
// ============================================

console.log("\n📌 4. LEXICAL 'THIS' BINDING");
console.log("=".repeat(70));

console.log("\n4.1 Arrow Function Inherits 'this':");
console.log("-".repeat(50));

const obj = {
    value: 42,
    getValue: function() {
        // Regular function, so 'this' refers to obj
        return () => this.value; // Arrow function inherits 'this' from getValue
    }
};

console.log("Object value:", obj.getValue()());
console.log("✓ Arrow function inside regular function inherits 'this'");
console.log("✓ 'this' in arrow function refers to obj");

console.log("\n4.2 Why This Matters:");
console.log("-".repeat(50));
console.log("• Arrow functions DON'T have their own 'this' context");
console.log("• They inherit 'this' from the surrounding scope");
console.log("• This is useful for preserving context in callbacks");
console.log("• Avoid using arrow functions as object methods!");

// ============================================
// 5. PRACTICAL EXAMPLES
// ============================================

console.log("\n📌 5. PRACTICAL EXAMPLES");
console.log("=".repeat(70));

// Example 5.1: Welcome message
console.log("\n5.1 Login System - Welcome Message:");
console.log("-".repeat(50));
const welcomeMessage = user => `Welcome, ${user}!`;
console.log(welcomeMessage("Rudra"));
console.log(welcomeMessage("Alice"));
console.log("✓ Simple, reusable arrow function");

// Example 5.2: Multiple users
console.log("\n5.2 Welcome Multiple Users:");
console.log("-".repeat(50));
const users = ["Rudra", "Alice", "Bob", "Charlie"];
const welcomeMessages = users.map(user => `Welcome, ${user}!`);
welcomeMessages.forEach(msg => console.log(`  ${msg}`));
console.log("✓ Using map() with arrow function");

// Example 5.3: Filter even numbers
console.log("\n5.3 Filter Even Numbers:");
console.log("-".repeat(50));
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evens = nums.filter(n => n % 2 === 0);
console.log("Input:", nums);
console.log("Evens:", evens);
console.log("✓ Clean one-liner filter");

// Example 5.4: Calculate total price
console.log("\n5.4 Shopping Cart - Calculate Total:");
console.log("-".repeat(50));
const prices = [19.99, 29.99, 9.99, 49.99];
const total = prices.reduce((acc, price) => acc + price, 0);
console.log("Prices:", prices);
console.log("Total: $" + total.toFixed(2));
console.log("✓ Arrow function in reduce for sum");

// ============================================
// 6. COMPARISON: TRADITIONAL VS ARROW
// ============================================

console.log("\n📌 6. TRADITIONAL VS ARROW COMPARISON");
console.log("=".repeat(70));

console.log("\n6.1 Syntax Comparison:");
console.log("-".repeat(50));
console.log("Traditional: numbers.map(function(n) { return n * 2; })");
console.log("Arrow:       numbers.map(n => n * 2)");
console.log("✓ Arrow function is much shorter!");

console.log("\n6.2 Character Count:");
console.log("-".repeat(50));
const traditional = "function(n) { return n * 2; }";
const arrow = "n => n * 2";
console.log(`Traditional: ${traditional.length} characters`);
console.log(`Arrow:       ${arrow.length} characters`);
console.log(`✓ Arrow function saves ${traditional.length - arrow.length} characters!`);

// ============================================
// 7. COMMON USE CASES
// ============================================

console.log("\n📌 7. COMMON USE CASES");
console.log("=".repeat(70));

console.log("\n✅ Best Used For:");
console.log("  • Array methods (map, filter, reduce, forEach, find, some, every)");
console.log("  • Event handlers and callbacks");
console.log("  • Short utility functions");
console.log("  • Promises and async operations");
console.log("  • Functional programming patterns");
console.log("  • When you need to preserve outer 'this'");

console.log("\n❌ Avoid Using For:");
console.log("  • Object methods (they need their own 'this')");
console.log("  • Constructor functions (cannot use 'new')");
console.log("  • When you need 'arguments' object");
console.log("  • When you need dynamic 'this' binding");
console.log("  • Prototype methods");

// ============================================
// 8. BEST PRACTICES
// ============================================

console.log("\n📌 8. BEST PRACTICES");
console.log("=".repeat(70));

console.log("\n💡 Tips:");
console.log("  1. Use implicit return for single expressions");
console.log("  2. Omit parentheses for single parameters");
console.log("  3. Use arrow functions for array method callbacks");
console.log("  4. Chain methods for powerful transformations");
console.log("  5. Remember: shorter isn't always better - prioritize readability!");
console.log("  6. Use traditional functions when you need 'this' binding");
console.log("  7. Practice makes perfect - use them in your projects!");

console.log("\n⚠️ Common Mistakes:");
console.log("  ✗ Using arrow functions as object methods");
console.log("  ✗ Trying to use arrow functions with 'new'");
console.log("  ✗ Expecting arrow functions to have their own 'this'");
console.log("  ✗ Making code less readable just to use arrow functions");

// ============================================
// 9. SUMMARY
// ============================================

console.log("\n📌 9. SUMMARY");
console.log("=".repeat(70));

console.log("\n🎯 Key Takeaways:");
console.log("  ✓ Concise syntax for function expressions");
console.log("  ✓ Implicit return for single expressions");
console.log("  ✓ Lexical 'this' binding (inherits from parent)");
console.log("  ✓ Perfect for callbacks and array methods");
console.log("  ✓ Cannot be used as constructors");
console.log("  ✓ No 'arguments' object");
console.log("  ✓ Makes functional programming cleaner");
console.log("  ✓ ES6+ standard - widely supported");
console.log("  ✓ Practice using them to write cleaner code!");

// ============================================
// END OF DEMONSTRATION
// ============================================

console.log("\n╔════════════════════════════════════════════════════════════╗");
console.log("║            END OF ARROW FUNCTIONS GUIDE                   ║");
console.log("╚════════════════════════════════════════════════════════════╝");
console.log("\n✨ Master arrow functions to write modern, clean JavaScript!");
console.log("🚀 Next: Explore async/await and promises with arrow functions!\n");