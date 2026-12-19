// ============================================
// WHILE LOOP EXAMPLE
// ============================================
// While loop checks condition BEFORE executing
// If condition is false initially, it won't run at all

let i = 0;
console.log("=== While Loop Example ===");
while (i < 5) {
    // Check conditions BEFORE printing to control flow properly
    if (i === 2) {
        console.log("Skipping iteration when i is 2");
        i++; // Increment before continue
        continue; // Skip the rest of the loop when i is 2
    }
    if (i === 3) {
        console.log("Breaking loop when i reaches 3");
        break; // Exit loop when i is 3
    }
    
    console.log("While loop iteration:", i);
    i++; // Increment after processing
}
// Output: 0, 1, "Skipping iteration when i is 2", "Breaking loop when i reaches 3"
// Actual values printed: 0, 1 (then skips 2, then breaks at 3)

console.log("i is now", i, "after the while loop");

// ============================================
// DO...WHILE LOOP EXAMPLE
// ============================================
// Do...while executes code FIRST, then checks condition
// Guarantees at least ONE execution, even if condition is false

console.log("\n=== Do...While Loop Example ===");
console.log("Note: i is now", i, "but do...while will still run once!");
    console.log("Condition (i < 2): False i=", i);
do {
    console.log("\nDo...while loop iteration:", i);
    i += 2;
    console.log("increment i+=2:", i);
} while (i < 2); // Condition is false initially, but runs once!
// Output: Current value of i (runs once even though condition is false)
// If i=3, prints 3, then i becomes 5, condition false, loop ends

// ============================================
// FOR LOOP EXAMPLE
// ============================================
// For loop is compact and best when you know the iteration count

console.log("\n=== For Loop Example ===");
for (let j = 0; j < 5; j++) {
    console.log("For loop iteration:", j);
}
// Output: 0, 1, 2, 3, 4

// ============================================
// PRACTICAL EXAMPLE: LOGIN SYSTEM
// ============================================
// Using do...while for user login - guarantees at least one attempt

console.log("\n=== Practical Login Example ===");

let loggedIn = false;
let username;
let password;

// Do...while is perfect for login systems because:
// 1. User must be prompted at least once
// 2. Loop continues until successful login
// 3. Condition checked after each attempt

do {
    username = prompt("Enter your username:");
    password = prompt("Enter your password:");
    
    if (username === "admin" && password === "1234") {
        loggedIn = true;
        console.log("✅ Login successful!");
    } else {
        console.log("❌ Invalid username or password. Please try again.");
    }
} while (!loggedIn); // Continues looping while NOT logged in

// ============================================
// KEY DIFFERENCE: WHILE vs DO...WHILE
// ============================================

/* 
EXAMPLE: What happens with undefined variables?

// WITH DO...WHILE:
let loggedIn1; // undefined
let username1;
let password1;

// Will execute at least once even if loggedIn1 is undefined
do {
    username1 = prompt("Enter your username:");
    password1 = prompt("Enter your password:");
    if (username1 === "admin" && password1 === "1234") {
        loggedIn1 = true;
        console.log("Login successful!");
    } else {
        console.log("Invalid username or password. Please try again.");
    }
} while (!loggedIn1); // Checks condition AFTER first execution

// WITH WHILE:
let loggedIn2 = true; // Already logged in
let username2;
let password2;

// Will NOT execute because condition is false from the start
while (!loggedIn2) {
    username2 = prompt("Enter your username:");
    password2 = prompt("Enter your password:");
    // This code never runs!
}

KEY TAKEAWAY:
- do...while = Execute FIRST, then check (minimum 1 iteration)
- while = Check FIRST, then execute (minimum 0 iterations)
*/