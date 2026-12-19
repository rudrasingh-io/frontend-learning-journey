//function declaration = define a reusable block of code that performs a specific task

// function expressions = way to define functions as values or variables

// function expressions can be stored in variables, passed as arguments, or returned from other functions

// function expressions are often used for callbacks or when functions need to be treated as first-class citizens

// function expressions can be anonymous (without a name) or named

// function expressions are not hoisted, so they must be defined before use

// ============================================
// JAVASCRIPT FUNCTION EXPRESSIONS GUIDE
// ============================================
/*
    FUNCTION DECLARATION vs FUNCTION EXPRESSION
    
    Function Declaration:
    - Defines a reusable block of code that performs a specific task
    - Hoisted (can be called before definition)
    - Must have a name
    - Syntax: function name() { ... }
    
    Function Expression:
    - A way to define functions as values or variables
    - NOT hoisted (must be defined before use)
    - Can be anonymous (without a name) or named
    - Can be stored in variables
    - Can be passed as arguments to other functions
    - Can be returned from other functions
    - Often used for callbacks or when functions need to be treated as first-class citizens
    
    Common Use Cases:
    1. Callbacks in asynchronous operations
    2. Higher-Order Functions (map, filter, reduce)
    3. Closures
    4. Event Listeners
*/
console.log("╔════════════════════════════════════════════════════════════╗");
// ============================================
console.log("║       JAVASCRIPT FUNCTION EXPRESSIONS - EXAMPLES          ║");
console.log("╚════════════════════════════════════════════════════════════╝");

// ============================================
// 1. BASIC FUNCTION EXPRESSIONS


// setTimeout(callback, 3000); will execute the callback function after 3 seconds

// will pass an anonymous function as a argument to setTimeout

setTimeout(function() {
    console.log("⏰ This message is shown after 3 seconds");
}, 3000); // 3000 milliseconds = 3 seconds
// ============================================
// FUNCTION EXPRESSIONS EXAMPLES
// ============================================
console.log("\n📌 1. BASIC FUNCTION EXPRESSIONS");
console.log("-".repeat(40));
// Example 1: Anonymous Function Expression
const greet = function(name) {
    return `Hello, ${name}!`;
};
console.log(greet("Alice")); // Output: Hello, Alice!

// Example 2: Named Function Expression
const farewell = function goodbye(name) {
    return `Goodbye, ${name}!`;
};
console.log(farewell("Bob")); // Output: Goodbye, Bob!

const number =[1,2,3,4,5];
console.log("Original Raw Array:", number); // Output: [1, 2, 3, 4, 5]

// Example 3: Function Expression as Callback
console.log("\n📌 Example 3: Using Function Expression");
const doubled = number.map(function(num) {
    return num * 2;
});
console.log(doubled); // Output: [2, 4, 6, 8, 10]
console.log("By using function declaration we can not store the function in a variable but by using function expression we can store the function in a variable");

console.log("Using function declaration");
const doubled1 = number.map(doubled3 );
console.log(doubled1); // Output: [2, 4, 6, 8, 10]
function doubled3(num) {
    return num * 2;
}

const evennumber = number.filter(function(num) {
    return num % 2 === 0;
});
console.log("Even Numbers:", evennumber); // Output: [2, 4]

const sum = number.reduce(function(accumulator, current) {
    return accumulator + current;
}, 0);
console.log("Sum of Numbers:", sum); // Output: 15

// ============================================
// 4. KEY DIFFERENCES SUMMARY
// ============================================

console.log("\n📌 4. KEY DIFFERENCES: EXPRESSION vs DECLARATION");
console.log("=".repeat(70));

console.log("\n🔹 Function Expression Advantages:");
console.log("  ✓ Can be anonymous");
console.log("  ✓ Can be stored in variables");
console.log("  ✓ Perfect for callbacks");
console.log("  ✓ Can be conditionally defined");
console.log("  ✓ Great for closures");

console.log("\n🔹 Function Expression Limitations:");
console.log("  ✗ NOT hoisted (must define before use)");
console.log("  ✗ Cannot be called before definition");

console.log("\n🔹 Function Declaration Advantages:");
console.log("  ✓ Hoisted (can call before definition)");
console.log("  ✓ Clearer for top-level functions");
console.log("  ✓ Better for public API functions");

console.log("\n🔹 Function Declaration Limitations:");
console.log("  ✗ Must have a name");
console.log("  ✗ Cannot be stored directly in variables");
console.log("  ✗ Less flexible for callbacks");

// ============================================
// 5. BEST PRACTICES
// ============================================

console.log("\n📌 5. BEST PRACTICES");
console.log("=".repeat(70));

console.log("\n✅ Use Function Expressions when:");
console.log("  • Passing callbacks to array methods (map, filter, reduce)");
console.log("  • Handling asynchronous operations (setTimeout, promises)");
console.log("  • Creating closures");
console.log("  • Conditionally defining functions");
console.log("  • Using Immediately Invoked Function Expressions (IIFEs)");

console.log("\n✅ Use Function Declarations when:");
console.log("  • Defining top-level, reusable functions");
console.log("  • Creating utility functions");
console.log("  • When hoisting is beneficial");
console.log("  • Building public API functions");

console.log("\n⚠️ Common Mistakes to Avoid:");
console.log("  ❌ Calling function expression before definition");
console.log("  ❌ Forgetting to use const/let when assigning");
console.log("  ❌ Calling function when passing as callback: map(func()) ❌");
console.log("  ✅ Pass function reference: map(func) ✅");

console.log("\n💡 Modern JavaScript (ES6+):");
console.log("  • Arrow functions are the modern way to write function expressions");
console.log("  • Syntax: const func = (params) => { ... }");
console.log("  • More concise, especially for callbacks");
console.log("  • Example: const doubled = numbers.map(num => num * 2);");

// ============================================
// END OF DEMONSTRATION
// ============================================

console.log("\n╔════════════════════════════════════════════════════════════╗");
console.log("║            END OF FUNCTION EXPRESSIONS GUIDE               ║");
console.log("╚════════════════════════════════════════════════════════════╝");
console.log("\n✨ Master both approaches and choose wisely based on your use case!");
console.log("🚀 Next: Explore Arrow Functions for even cleaner syntax!\n");
