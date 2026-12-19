// ============================================
// JAVASCRIPT ARRAYS - COMPREHENSIVE EXAMPLES
// ============================================
// Arrays are ordered collections that can store multiple values
// Each element has a numeric index starting from 0

console.log("=".repeat(70));
console.log("📚 JAVASCRIPT ARRAYS - CONSOLE EXAMPLES");
console.log("=".repeat(70));

// ============================================
// CREATING ARRAYS
// ============================================

console.log("\n📌 1. CREATING ARRAYS");
console.log("-".repeat(70));

// Method 1: Array literal (most common and recommended)
let fruits = ["Apple", "Banana", "Cherry"];
console.log("Fruits array:", fruits);

// Method 2: Array constructor
let numbers = new Array(1, 2, 3, 4, 5);
console.log("Numbers array:", numbers);

// Method 3: Empty array
let emptyArray = [];
console.log("Empty array:", emptyArray);

// Mixed data types (arrays can hold different types)
let mixedArray = [1, "Hello", true, null, {name: "John"}, [1, 2, 3]];
console.log("Mixed array:", mixedArray);

// ============================================
// ACCESSING ARRAY ELEMENTS
// ============================================

console.log("\n📌 2. ACCESSING ELEMENTS");
console.log("-".repeat(70));

// Create a fresh array for this section
let fruits_access = ["Apple", "Banana", "Cherry"];
console.log("Array:", fruits_access);

console.log("First element (index 0):", fruits_access[0]);     // Apple
console.log("Second element (index 1):", fruits_access[1]);    // Banana
console.log("Third element (index 2):", fruits_access[2]);     // Cherry
console.log("Last element:", fruits_access[fruits_access.length - 1]); // Cherry

// Accessing non-existent index returns undefined
console.log("Index 10:", fruits_access[10]);  // undefined

// ============================================
// ARRAY LENGTH PROPERTY
// ============================================

console.log("\n📌 3. ARRAY LENGTH");
console.log("-".repeat(70));

// Create a fresh array for this section
let fruits_length = ["Apple", "Banana", "Cherry"];
console.log("Initial array:", fruits_length);
console.log("Array length:", fruits_length.length);  // 3
console.log("Empty array length:", emptyArray.length);  // 0

// Length is dynamic
fruits_length.push("Orange");
console.log("After push, length:", fruits_length.length);  // 4

// ============================================
// ADDING ELEMENTS
// ============================================

console.log("\n📌 4. ADDING ELEMENTS");
console.log("-".repeat(70));

// push() - Add to end
let colors = ["Red", "Green"];
console.log("Original:", colors);

colors.push("Blue");
console.log("After push('Blue'):", colors);  // ["Red", "Green", "Blue"]

colors.push("Yellow", "Purple");  // Can add multiple
console.log("After push multiple:", colors);

// unshift() - Add to beginning
colors.unshift("Orange");
console.log("After unshift('Orange'):", colors);  // ["Orange", "Red", ...]

// ============================================
// REMOVING ELEMENTS
// ============================================

console.log("\n📌 5. REMOVING ELEMENTS");
console.log("-".repeat(70));

// Create a fresh array for this section
let fruits_remove = ["Apple", "Banana", "Cherry", "Date"];
console.log("Original:", fruits_remove);

// pop() - Remove from end
let removed = fruits_remove.pop();
console.log("Removed with pop():", removed);  // Date
console.log("After pop():", fruits_remove);

// shift() - Remove from beginning
let firstRemoved = fruits_remove.shift();
console.log("Removed with shift():", firstRemoved);  // Apple
console.log("After shift():", fruits_remove);

// ============================================
// PRINTING ARRAYS USING LOOPS
// ============================================

console.log("\n🔁 6. PRINTING ARRAYS USING LOOPS");
console.log("=".repeat(70));
console.log("Different ways to iterate and print array elements");
console.log("=".repeat(70));

let fruits_loops = ["Apple", "Banana", "Cherry", "Orange"];

// 1. Traditional for Loop (Without Shortcut)
console.log("\n1️⃣ Traditional for Loop (Without Shortcut):");
console.log("-".repeat(50));
for (let i = 0; i < fruits_loops.length; i++) {
    console.log(`  ${i}: ${fruits_loops[i]}`);
}
console.log("✓ Full control, access to index, can break/continue");

// 2. for...of Loop (Shortcut - Modern)
console.log("\n2️⃣ for...of Loop (Shortcut - Modern ES6):");
console.log("-".repeat(50));
for (let fruit of fruits_loops) {
    console.log(`  ${fruit}`);
}
console.log("✓ Clean, readable, no need for index management");

// 3. while Loop (Without Shortcut)
console.log("\n3️⃣ while Loop (Without Shortcut):");
console.log("-".repeat(50));
let i = 0;
while (i < fruits_loops.length) {
    console.log(`  ${i}: ${fruits_loops[i]}`);
    i++;
}
console.log("✓ Good when iteration count is unknown");

// 4. forEach() Method (Shortcut - Array Method)
console.log("\n4️⃣ forEach() Method (Shortcut):");
console.log("-".repeat(50));
fruits_loops.forEach(function(fruit, index) {
    console.log(`  ${index}: ${fruit}`);
});
console.log("✓ Most readable, provides element, index, and array");

// 4b. forEach with Arrow Function
console.log("\n4️⃣b. forEach() with Arrow Function (Even Shorter!):");
console.log("-".repeat(50));
fruits_loops.forEach((fruit, index) => {
    console.log(`  ${index}: ${fruit}`);
});
console.log("✓ Concise modern syntax");

// 5. do...while Loop (Without Shortcut)
console.log("\n5️⃣ do...while Loop (Without Shortcut):");
console.log("-".repeat(50));
let j = 0;
do {
    console.log(`  ${j}: ${fruits_loops[j]}`);
    j++;
} while (j < fruits_loops.length);
console.log("✓ Executes at least once");

// 6. for...in Loop (Not Recommended for Arrays)
console.log("\n6️⃣ for...in Loop (Not Recommended for Arrays):");
console.log("-".repeat(50));
for (let index in fruits_loops) {
    console.log(`  ${index}: ${fruits_loops[index]} (index is type: ${typeof index})`);
}
console.log("⚠️ Returns index as STRING, use for objects instead");

// 7. Advanced Techniques
console.log("\n7️⃣ Advanced Loop Techniques:");
console.log("-".repeat(50));

// Reverse iteration
console.log("\n  Reverse Iteration:");
for (let i = fruits_loops.length - 1; i >= 0; i--) {
    console.log(`    ${i}: ${fruits_loops[i]}`);
}

// Skip elements (step by 2)
let numbers_loop = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("\n  Skip Elements (Every 2nd Element):");
for (let i = 0; i < numbers_loop.length; i += 2) {
    console.log(`    ${numbers_loop[i]}`);
}

// Break and Continue examples
console.log("\n  Using break (stop at 'Cherry'):");
for (let fruit of fruits_loops) {
    if (fruit === "Cherry") {
        console.log(`    Found Cherry! Stopping...`);
        break;
    }
    console.log(`    ${fruit}`);
}

console.log("\n  Using continue (skip 'Banana'):");
for (let fruit of fruits_loops) {
    if (fruit === "Banana") {
        continue;  // Skip this iteration
    }
    console.log(`    ${fruit}`);
}

// Performance comparison
console.log("\n8️⃣ Performance Test (1 million iterations):");
console.log("-".repeat(50));
let largeArray = Array.from({length: 1000000}, (_, i) => i);

console.time("Traditional for loop");
for (let i = 0; i < largeArray.length; i++) {
    largeArray[i];
}
console.timeEnd("Traditional for loop");

console.time("for...of loop");
for (let item of largeArray) {
    item;
}
console.timeEnd("for...of loop");

console.time("forEach method");
largeArray.forEach(item => item);
console.timeEnd("forEach method");

console.log("\n💡 Summary:");
console.log("• Use 'for...of' for simple, readable iteration");
console.log("• Use 'forEach()' for functional programming style");
console.log("• Use traditional 'for' loop when you need index control");
console.log("• Avoid 'for...in' for arrays (use it for objects)");
console.log("• All shortcuts make code cleaner and less error-prone");

// ============================================
// FINDING ELEMENTS
// ============================================

console.log("\n📌 7. FINDING ELEMENTS");
console.log("-".repeat(70));

let animals = ["Dog", "Cat", "Bird", "Cat", "Fish"];
console.log("Animals:", animals);

// indexOf() - Returns first index of element, -1 if not found
console.log("Index of 'Cat':", animals.indexOf("Cat"));  // 1
console.log("Index of 'Fish':", animals.indexOf("Fish"));  // 4
console.log("Index of 'Lion':", animals.indexOf("Lion"));  // -1 (not found)

// lastIndexOf() - Returns last index
console.log("Last index of 'Cat':", animals.lastIndexOf("Cat"));  // 3

// includes() - Returns true/false
console.log("Includes 'Bird':", animals.includes("Bird"));  // true
console.log("Includes 'Lion':", animals.includes("Lion"));  // false

// ============================================
// ARRAY ITERATION - forEach()
// ============================================

console.log("\n📌 8. ITERATION WITH forEach()");
console.log("-".repeat(70));

// Create a fresh array for this section
let fruits_iterate = ["Apple", "Banana", "Cherry"];
console.log("Array:", fruits_iterate);

// forEach() executes a function for each element
console.log("Using forEach():");
fruits_iterate.forEach(function(item, index, array) {
    console.log(`  ${index}: ${item} (from array of ${array.length} items)`);
});

// Modern arrow function syntax
console.log("\nUsing forEach() with arrow function:");
fruits_iterate.forEach((item, index) => {
    console.log(`  [${index}] = ${item}`);
});

// ============================================
// ARRAY TRANSFORMATION - map()
// ============================================

console.log("\n📌 9. TRANSFORMATION WITH map()");
console.log("-".repeat(70));

// Create a fresh array for this section
let numbers_map = [1, 2, 3, 4, 5];
console.log("Original numbers:", numbers_map);

// map() creates a NEW array with transformed values
let doubled = numbers_map.map(function(num) {
    return num * 2;
});
console.log("Doubled:", doubled);  // [2, 4, 6, 8, 10]

// Original array unchanged
console.log("Original (unchanged):", numbers_map);

// With arrow function
let squared = numbers_map.map(num => num * num);
console.log("Squared:", squared);  // [1, 4, 9, 16, 25]

// Transform strings
let names_map = ["alice", "bob", "charlie"];
let uppercased = names_map.map(name => name.toUpperCase());
console.log("Uppercased names:", uppercased);  // ["ALICE", "BOB", "CHARLIE"]

// ============================================
// ARRAY FILTERING - filter()
// ============================================

console.log("\n📌 10. FILTERING WITH filter()");
console.log("-".repeat(70));

// Create a fresh array for this section
let numbers_filter = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Original numbers:", numbers_filter);

// filter() creates a NEW array with elements that pass the test
let evenNumbers = numbers_filter.filter(function(num) {
    return num % 2 === 0;
});
console.log("Even numbers:", evenNumbers);  // [2, 4, 6, 8, 10]

let oddNumbers = numbers_filter.filter(num => num % 2 !== 0);
console.log("Odd numbers:", oddNumbers);  // [1, 3, 5, 7, 9]

let greaterThan5 = numbers_filter.filter(num => num > 5);
console.log("Numbers > 5:", greaterThan5);  // [6, 7, 8, 9, 10]

// Filter strings
let fruits_filter = ["Apple", "Banana", "Blueberry", "Cherry", "Blackberry"];
let startsWithB = fruits_filter.filter(fruit => fruit.startsWith("B"));
console.log("Fruits starting with 'B':", startsWithB);

// ============================================
// ARRAY MANIPULATION - splice()
// ============================================

console.log("\n📌 11. MANIPULATION WITH splice()");
console.log("-".repeat(70));

// splice() MODIFIES the original array
// Syntax: array.splice(startIndex, deleteCount, item1, item2, ...)

// Create a fresh array for this section
let fruits_splice = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
console.log("Original:", fruits_splice);

// Remove 2 elements starting at index 1
let removed2 = fruits_splice.splice(1, 2);
console.log("Removed:", removed2);  // ["Banana", "Cherry"]
console.log("After removal:", fruits_splice);  // ["Apple", "Date", "Elderberry"]

// Insert without removing (deleteCount = 0)
fruits_splice.splice(1, 0, "Blueberry", "Cranberry");
console.log("After insertion:", fruits_splice);

// Replace elements
fruits_splice.splice(2, 1, "Coconut");
console.log("After replacement:", fruits_splice);

// ============================================
// ARRAY COPYING - slice()
// ============================================

console.log("\n📌 12. COPYING WITH slice()");
console.log("-".repeat(70));

// slice() does NOT modify original array
// Create a fresh array for this section
let fruits_slice = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
console.log("Original:", fruits_slice);

// Get portion from index 1 to 3 (not including 3)
let portion = fruits_slice.slice(1, 3);
console.log("Slice(1, 3):", portion);  // ["Banana", "Cherry"]
console.log("Original (unchanged):", fruits_slice);

// Get last 2 elements
let lastTwo = fruits_slice.slice(-2);
console.log("Last 2 elements:", lastTwo);  // ["Date", "Elderberry"]

// Copy entire array
let copy = fruits_slice.slice();
console.log("Full copy:", copy);

// ============================================
// MERGING ARRAYS - concat()
// ============================================

console.log("\n📌 12. MERGING WITH concat()");
console.log("-".repeat(70));

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8, 9];

// Merge two arrays
let merged = arr1.concat(arr2);
console.log("Merged:", merged);  // [1, 2, 3, 4, 5, 6]

// Merge multiple arrays
let allMerged = arr1.concat(arr2, arr3);
console.log("All merged:", allMerged);  // [1, 2, 3, 4, 5, 6, 7, 8, 9]

// Original arrays unchanged
console.log("arr1 (unchanged):", arr1);

// Modern alternative: spread operator
let modernMerge = [...arr1, ...arr2, ...arr3];
console.log("Modern merge (spread):", modernMerge);

// ============================================
// SPREAD OPERATOR (...)
// ============================================

console.log("\n📌 14. SPREAD OPERATOR (...)");
console.log("-".repeat(70));

// The spread operator (...) expands an array into individual elements
// It's a modern, elegant way to work with arrays

console.log("\n🔹 1. COPYING ARRAYS");
console.log("-".repeat(70));

let original = ["Apple", "Banana", "Cherry"];
console.log("Original array:", original);

// Spread creates a shallow copy
let copy_spread = [...original];
console.log("Spread copy:", copy_spread);
console.log("Spread copy:", copy_spread.join("- "));
//using join operator to display elements with a separator

// Modifying copy doesn't affect original
copy_spread.push("Orange");
console.log("After modifying copy:", copy_spread);
console.log("Original (unchanged):", original);

console.log("\n🔹 2. MERGING ARRAYS");
console.log("-".repeat(70));

let fruits_spread = ["Apple", "Banana"];
let berries = ["Strawberry", "Blueberry"];
let citrus = ["Orange", "Lemon"];

// Merge with spread (more elegant than concat)
let allFruits_spread = [...fruits_spread, ...berries];
console.log("Merged two arrays:", allFruits_spread);

// Merge multiple arrays
let allTypes_spread = [...fruits_spread, ...berries, ...citrus];
console.log("Merged three arrays:", allTypes_spread);

// Add elements while merging
let mixed = ["START", ...fruits_spread, "MIDDLE", ...berries, "END"];
console.log("Mixed with strings:", mixed);

console.log("\n🔹 3. FUNCTION ARGUMENTS");
console.log("-".repeat(70));

// Spread array elements as function arguments
function addThreeNumbers(a, b, c) {
    return a + b + c;
}

let nums_spread = [5, 10, 15];
console.log("Numbers array:", nums_spread);

// Traditional way
let result_old = addThreeNumbers(nums_spread[0], nums_spread[1], nums_spread[2]);
console.log("Traditional way result:", result_old);

// Spread way (much cleaner!)
let result_spread = addThreeNumbers(...nums_spread);
console.log("Spread way result:", result_spread);

// Practical example with Math functions
let numbers_math = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5];
console.log("\nNumbers:", numbers_math);
console.log("Max value:", Math.max(...numbers_math));
console.log("Min value:", Math.min(...numbers_math));

console.log("\n🔹 4. ADDING ELEMENTS");
console.log("-".repeat(70));

let base = ["Banana", "Cherry"];
console.log("Base array:", base);

// Add to beginning (instead of unshift)
let addStart = ["Apple", ...base];
console.log("Added to start:", addStart);

// Add to end (instead of push)
let addEnd = [...base, "Orange"];
console.log("Added to end:", addEnd);

// Add to both ends
let addBoth = ["Apple", ...base, "Orange"];
console.log("Added to both ends:", addBoth);

// Insert in the middle
let addMiddle = [...base.slice(0, 1), "Mango", ...base.slice(1)];
console.log("Inserted in middle:", addMiddle);

console.log("\n🔹 5. CONVERTING ITERABLES");
console.log("-".repeat(70));

// String to array of characters
let word = "Hello";
let letters = [...word];
console.log("Word:", word);
console.log("Letters array:", letters);

// String with spaces
let sentence = "Hi there";
let chars = [...sentence];
console.log("\nSentence:", sentence);
console.log("Characters:", chars);

console.log("\n🔹 6. REMOVING DUPLICATES");
console.log("-".repeat(70));

// Combine Set (removes duplicates) with spread
let duplicates = [1, 2, 3, 2, 4, 3, 5, 1, 6, 5, 4];
console.log("Array with duplicates:", duplicates);

let unique = [...new Set(duplicates)];
console.log("Unique values:", unique);

// Works with strings too
let fruits_dup = ["Apple", "Banana", "Apple", "Cherry", "Banana", "Apple"];
console.log("\nFruits with duplicates:", fruits_dup);

let uniqueFruits = [...new Set(fruits_dup)];
console.log("Unique fruits:", uniqueFruits);

console.log("\n🔹 7. COMBINING WITH REST PARAMETER");
console.log("-".repeat(70));

// Spread in function calls vs rest in function parameters
function showFruits(first, second, ...rest) {
    console.log("First fruit:", first);
    console.log("Second fruit:", second);
    console.log("Remaining fruits:", rest);
}

let myFruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
showFruits(...myFruits);  // Spread: expands array

console.log("\n🔹 8. ARRAY CONCATENATION COMPARISON");
console.log("-".repeat(70));

let arr_a = [1, 2, 3];
let arr_b = [4, 5, 6];
let arr_c = [7, 8, 9];

// Old way with concat
let oldWay = arr_a.concat(arr_b).concat(arr_c);
console.log("Old way (concat):", oldWay);

// New way with spread
let newWay = [...arr_a, ...arr_b, ...arr_c];
console.log("New way (spread):", newWay);

// Spread allows inserting elements
let flexible = [0, ...arr_a, 3.5, ...arr_b, 6.5, ...arr_c, 10];
console.log("Flexible insertion:", flexible);

console.log("\n🔹 9. SHALLOW VS DEEP COPY");
console.log("-".repeat(70));

// Shallow copy with primitives (works perfectly)
let primitives = [1, 2, 3];
let primCopy = [...primitives];
primCopy[0] = 999;
console.log("Original primitives:", primitives);     // [1, 2, 3]
console.log("Modified copy:", primCopy);              // [999, 2, 3]

// Shallow copy with nested arrays (be careful!)
let nested = [[1, 2], [3, 4]];
let nestedCopy = [...nested];
nestedCopy[0][0] = 999;  // This affects BOTH arrays!
console.log("\nOriginal nested (affected!):", nested);       // [[999, 2], [3, 4]]
console.log("Nested copy:", nestedCopy);                     // [[999, 2], [3, 4]]

// For deep copy, use JSON or structuredClone
let deepOriginal = [[1, 2], [3, 4]];
let deepCopy = JSON.parse(JSON.stringify(deepOriginal));
deepCopy[0][0] = 999;
console.log("\nOriginal (not affected):", deepOriginal);     // [[1, 2], [3, 4]]
console.log("Deep copy:", deepCopy);                         // [[999, 2], [3, 4]]

console.log("\n🔹 10. PRACTICAL USE CASES");
console.log("-".repeat(70));

// Use case 1: Building an array conditionally
let includeOptional = true;
let items = [
    "Always1",
    "Always2",
    ...(includeOptional ? ["Optional1", "Optional2"] : []),
    "Always3"
];
console.log("Conditional array:", items);

// Use case 2: Cloning and modifying
let originalScores = [85, 90, 78, 92];
let bonusScores = [...originalScores].map(score => score + 5);
console.log("\nOriginal scores:", originalScores);
console.log("Bonus scores:", bonusScores);

// Use case 3: Combining object arrays
let team1 = [{name: "Alice"}, {name: "Bob"}];
let team2 = [{name: "Charlie"}, {name: "David"}];
let allTeams = [...team1, ...team2];
console.log("\nAll teams:", allTeams);

// ============================================
// SPREAD OPERATOR - KEY TAKEAWAYS
// ============================================

console.log("\n" + "-".repeat(70));
console.log("💡 SPREAD OPERATOR KEY POINTS");
console.log("-".repeat(70));
console.log("✓ Syntax: ...arrayName");
console.log("✓ Expands array elements into individual values");
console.log("✓ Perfect for: copying, merging, function arguments");
console.log("✓ Creates SHALLOW copies (be careful with nested arrays)");
console.log("✓ More readable than traditional methods");
console.log("✓ Works with any iterable (arrays, strings, Sets, etc.)");
console.log("✓ Can be combined with regular elements in array literals");
console.log("-".repeat(70));

// ============================================
// REST PARAMETER (...)
// ============================================

console.log("\n📌 15. REST PARAMETER (...)");
console.log("-".repeat(70));

// REST parameter collects multiple elements INTO an array
// OPPOSITE of spread: spread = OUT (expands), rest = IN (collects)

console.log("\n🔹 1. BASIC REST PARAMETER IN FUNCTIONS");
console.log("-".repeat(70));

// Rest parameter collects all arguments into an array
function sumAll(...numbers) {
    console.log("Received:", numbers);
    console.log("Type:", typeof numbers);
    console.log("Is Array?", Array.isArray(numbers));
    
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

console.log("\nCalling sumAll(1, 2, 3):");
let sum1 = sumAll(1, 2, 3);
console.log("Result:", sum1);

console.log("\nCalling sumAll(10, 20, 30, 40, 50):");
let sum2 = sumAll(10, 20, 30, 40, 50);
console.log("Result:", sum2);

console.log("\nCalling sumAll(5):");
let sum3 = sumAll(5);
console.log("Result:", sum3);

console.log("\n🔹 2. REST WITH NAMED PARAMETERS");
console.log("-".repeat(70));

// First parameters are named, rest collects remaining arguments
function greetPeople(greeting, ...names) {
    console.log("Greeting:", greeting);
    console.log("Names collected (rest):", names);
    
    names.forEach(name => {
        console.log(`  ${greeting}, ${name}!`);
    });
}

console.log("\nGreeting multiple people:");
greetPeople("Hello", "Alice", "Bob", "Charlie", "David");

console.log("\nGreeting one person:");
greetPeople("Hi", "John");

console.log("\n🔹 3. FLEXIBLE FUNCTION PARAMETERS");
console.log("-".repeat(70));

// Function that accepts any number of items
function createShoppingList(store, ...items) {
    console.log(`\nShopping at: ${store}`);
    console.log(`Items to buy (${items.length} total):`);
    
    if (items.length === 0) {
        console.log("  (empty list)");
    } else {
        items.forEach((item, index) => {
            console.log(`  ${index + 1}. ${item}`);
        });
    }
}

createShoppingList("Walmart", "Milk", "Bread", "Eggs", "Butter", "Cheese");
createShoppingList("Target", "Shirt", "Pants");
createShoppingList("Amazon");  // Empty list

console.log("\n🔹 4. REST IN ARRAY DESTRUCTURING");
console.log("-".repeat(70));

let numbers_rest = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Original array:", numbers_rest);

// Rest collects remaining elements
let [first, second, ...remaining] = numbers_rest;
console.log("\nDestructured:");
console.log("First:", first);
console.log("Second:", second);
console.log("Remaining (rest):", remaining);
console.log("Remaining length:", remaining.length);

// Rest with skipping elements
let [a, , c, ...rest] = numbers_rest;
console.log("\nWith skipping:");
console.log("a (index 0):", a);
console.log("c (index 2):", c);
console.log("rest (index 3+):", rest);

console.log("\n🔹 5. REST IN OBJECT DESTRUCTURING");
console.log("-".repeat(70));

let person = {
    firstName: "Alice",
    lastName: "Johnson",
    age: 28,
    city: "New York",
    country: "USA",
    occupation: "Developer",
    company: "Tech Corp"
};

console.log("Person object:", person);

// Rest collects remaining properties
let { firstName, lastName, age, ...otherDetails } = person;
console.log("\nDestructured:");
console.log("First Name:", firstName);
console.log("Last Name:", lastName);
console.log("Age:", age);
console.log("Other Details (rest):", otherDetails);

// Practical: Separating sensitive data
let userAccount = {
    username: "alice123",
    password: "secret123",
    email: "alice@example.com",
    phone: "555-1234",
    avatar: "profile.jpg",
    bio: "Developer and tech enthusiast"
};

let { password: pwd, ...publicProfile } = userAccount;
console.log("\nPublic profile (without password):", publicProfile);
console.log("Password stored separately:", pwd);

console.log("\n🔹 6. AVERAGE CALCULATOR WITH REST");
console.log("-".repeat(70));

function calculateAverage(...scores) {
    if (scores.length === 0) {
        console.log("No scores provided!");
        return 0;
    }
    
    console.log("Scores:", scores);
    
    let sum = scores.reduce((total, score) => total + score, 0);
    let average = sum / scores.length;
    
    console.log("Sum:", sum);
    console.log("Count:", scores.length);
    console.log("Average:", average.toFixed(2));
    
    return average;
}

console.log("\nTest scores:");
calculateAverage(85, 92, 78, 95, 88);

console.log("\nGrade scores:");
calculateAverage(90, 85, 95);

console.log("\n🔹 7. REST PARAMETER RULES");
console.log("-".repeat(70));

console.log("RULE 1: Rest parameter must be LAST parameter");
console.log("  ✅ Correct:   function(a, b, ...rest) { }");
console.log("  ❌ Wrong:     function(...rest, a, b) { }  // Error!");

console.log("\nRULE 2: Only ONE rest parameter allowed");
console.log("  ✅ Correct:   function(a, ...rest) { }");
console.log("  ❌ Wrong:     function(...rest1, ...rest2) { }  // Error!");

console.log("\nRULE 3: Rest collects into an ARRAY");
console.log("  You get an array, not individual values");

console.log("\n🔹 8. SPREAD VS REST - COMPARISON");
console.log("-".repeat(70));

// DEMONSTRATION: Same syntax, different behavior!

// REST: Collects arguments INTO an array (function parameter)
function restExample(...items) {
    console.log("REST collected:", items);  // It's an array
    return items;
}

// SPREAD: Expands array INTO individual arguments (function call)
let myArray = [1, 2, 3];
console.log("\nOriginal array:", myArray);
console.log("Using SPREAD to pass arguments:");
let collected = restExample(...myArray);  // Spread out, then rest collects
console.log("Result:", collected);

console.log("\n🔹 9. COMBINING SPREAD AND REST");
console.log("-".repeat(70));

// Rest collects, then we can spread and manipulate
function filterNumbers(minValue, ...numbers) {
    console.log("Minimum value:", minValue);
    console.log("Numbers (rest collected):", numbers);
    
    // Filter and return
    let filtered = numbers.filter(num => num >= minValue);
    console.log("Filtered (>= min):", filtered);
    
    return filtered;
}

console.log("\nFiltering with min value 50:");
let myNumbers = [10, 25, 50, 75, 100, 30, 60];
console.log("Original array:", myNumbers);
let filtered = filterNumbers(50, ...myNumbers);  // Spread array, rest collects
console.log("Final result:", filtered);

console.log("\n🔹 10. PRACTICAL USE CASES");
console.log("-".repeat(70));

// Use case 1: Logger with variable arguments
function log(level, ...messages) {
    let timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${level}]`, ...messages);  // Spread messages back
}

console.log("\nLogging examples:");
log("INFO", "Application started");
log("WARNING", "Low memory:", "45%", "remaining");
log("ERROR", "Connection failed", "to server", "at 192.168.1.1");

// Use case 2: Array operations
function removeFirst(...items) {
    let [, ...rest] = items;  // Destructure: skip first, rest gets remainder
    return rest;
}

console.log("\nRemoving first element:");
console.log("Original: [1, 2, 3, 4, 5]");
console.log("Result:", removeFirst(1, 2, 3, 4, 5));

// Use case 3: Concatenate strings with separator
function joinStrings(separator, ...strings) {
    return strings.join(separator);
}

console.log("\nJoining strings:");
console.log("With space:", joinStrings(" ", "Hello", "World", "from", "JavaScript"));
console.log("With dash:", joinStrings("-", "2024", "10", "11"));
console.log("With comma:", joinStrings(", ", "Apple", "Banana", "Cherry"));

console.log("\n🔹 11. REST WITH ARRAY METHODS");
console.log("-".repeat(70));

// Collecting, then using array methods
function processItems(operation, ...items) {
    console.log("Operation:", operation);
    console.log("Items:", items);
    
    switch(operation) {
        case "sum":
            return items.reduce((a, b) => a + b, 0);
        case "product":
            return items.reduce((a, b) => a * b, 1);
        case "max":
            return Math.max(...items);  // Spread back!
        case "min":
            return Math.min(...items);
        default:
            return items;
    }
}

console.log("\nSum:", processItems("sum", 1, 2, 3, 4, 5));
console.log("Product:", processItems("product", 2, 3, 4));
console.log("Max:", processItems("max", 45, 12, 89, 23, 67));
console.log("Min:", processItems("min", 45, 12, 89, 23, 67));

console.log("\n🔹 12. NESTED REST PATTERNS");
console.log("-".repeat(70));

// Complex destructuring with rest
let data = {
    id: 1,
    name: "Product",
    details: {
        price: 99.99,
        stock: 50,
        category: "Electronics"
    },
    tags: ["new", "featured", "sale"],
    reviews: [5, 4, 5, 4, 3]
};

console.log("Original data:", data);

// Extract specific fields, rest gets everything else
let { id, name, details: { price }, ...otherData } = data;
console.log("\nExtracted:");
console.log("ID:", id);
console.log("Name:", name);
console.log("Price:", price);
console.log("Other data (rest):", otherData);

// Array destructuring with rest
let [firstTag, secondTag, ...remainingTags] = data.tags;
console.log("\nTags:");
console.log("First two:", firstTag, secondTag);
console.log("Remaining (rest):", remainingTags);

// ============================================
// REST PARAMETER - KEY TAKEAWAYS
// ============================================

console.log("\n" + "-".repeat(70));
console.log("💡 REST PARAMETER KEY POINTS");
console.log("-".repeat(70));
console.log("✓ Syntax: ...parameterName");
console.log("✓ Collects multiple elements INTO an array");
console.log("✓ Used in: function parameters, destructuring");
console.log("✓ Direction: IN (gathers/collects)");
console.log("✓ MUST be the LAST parameter in functions");
console.log("✓ Only ONE rest parameter per function");
console.log("✓ Result is always an ARRAY");
console.log("✓ Opposite of spread: REST = collect IN, SPREAD = expand OUT");
console.log("-".repeat(70));

// ============================================
// SPREAD vs REST - VISUAL COMPARISON
// ============================================

console.log("\n" + "=".repeat(70));
console.log("🎯 SPREAD vs REST - SIDE BY SIDE");
console.log("=".repeat(70));

console.log("\n┌────────────────────────────────────────────────────────────────────┐");
console.log("│                    SPREAD (...) vs REST (...)                      │");
console.log("├────────────────────────────────────────────────────────────────────┤");
console.log("│ SPREAD OPERATOR              │ REST PARAMETER                      │");
console.log("├──────────────────────────────┼─────────────────────────────────────┤");
console.log("│ Expands/Unpacks elements     │ Collects/Packs elements             │");
console.log("│ Array → Individual items     │ Individual items → Array            │");
console.log("│ Direction: OUT (explosion)   │ Direction: IN (collection)          │");
console.log("│ Used in function CALLS       │ Used in function PARAMETERS         │");
console.log("│ Used in array/object literals│ Used in destructuring               │");
console.log("│ Can use multiple times       │ Must be LAST parameter              │");
console.log("│ Example: func(...arr)        │ Example: function(...args)          │");
console.log("│ Example: [...arr1, ...arr2]  │ Example: [a, b, ...rest] = arr      │");
console.log("│ Result: Separate values      │ Result: Array of values             │");
console.log("└──────────────────────────────┴─────────────────────────────────────┘");

console.log("\n💡 REMEMBER: Same (...) syntax, different PURPOSE based on CONTEXT!");
console.log("   🎯 SPREAD = When you CALL/USE → Expands OUT");
console.log("   📦 REST = When you DEFINE/RECEIVE → Collects IN");

// ============================================
// ARRAY SORTING
// ============================================

console.log("\n📌 13. SORTING ARRAYS");
console.log("-".repeat(70));

// Sorting strings
let names_sort = ["Charlie", "Alice", "David", "Bob"];
console.log("Original names:", names_sort);

names_sort.sort();
console.log("Sorted alphabetically:", names_sort);

names_sort.reverse();
console.log("Reversed:", names_sort);

// Sorting numbers (IMPORTANT: Use compare function!)
let numbers_sort = [40, 100, 1, 5, 25, 10];
console.log("\nOriginal numbers:", numbers_sort);

// WRONG way (converts to strings)
let wrongSort = [...numbers_sort].sort();
console.log("Wrong sort (default):", wrongSort);  // [1, 10, 100, 25, 40, 5]

// CORRECT way - Ascending
numbers_sort.sort(function(a, b) {
    return a - b;
});
console.log("Correct sort (ascending):", numbers_sort);

// Descending
numbers_sort.sort(function(a, b) {
    return b - a;
});
console.log("Sorted descending:", numbers_sort);

// With arrow function
numbers_sort.sort((a, b) => a - b);
console.log("Sorted ascending (arrow):", numbers_sort);

// ============================================
// SUMMARY
// ============================================

console.log("\n" + "=".repeat(70));
console.log("💡 KEY TAKEAWAYS");
console.log("=".repeat(70));
console.log("✓ Arrays store ordered collections with numeric indexes (0-based)");
console.log("✓ Mutating methods: push, pop, shift, unshift, splice, sort, reverse");
console.log("✓ Non-mutating methods: slice, concat, map, filter");
console.log("✓ Iteration methods: forEach, map, filter, reduce, every, some");
console.log("✓ Use map() for transformations, filter() for selections");
console.log("✓ Always use compare function when sorting numbers!");
console.log("✓ Arrays can hold mixed data types and nested arrays");
console.log("=".repeat(70));