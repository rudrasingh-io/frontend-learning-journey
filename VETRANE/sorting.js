// ============================================
// 📚 JAVASCRIPT SORTING & SHUFFLING GUIDE
// ============================================
// Understanding sort() method and shuffling arrays
// Author: JavaScript Learning Series
// Topic: Array Sorting and Randomization
// ============================================


console.log("\n" + "=".repeat(60));
console.log("📚 JAVASCRIPT SORTING & SHUFFLING");
console.log("=".repeat(60) + "\n");


// ============================================
// 📌 SECTION 1: What is sort()?
// ============================================
console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║           📌 SECTION 1: What is sort()?                  ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📖 DEFINITION:");
console.log("   sort() is a method used to sort elements of an array in place.");
console.log("   By default, it sorts elements as strings in LEXICOGRAPHIC order.\n");

console.log("💡 KEY CONCEPTS:");
console.log("   ✓ Lexicographic order = Alphabet + Numbers + Symbols (as strings)");
console.log("   ✓ Mutates the original array (changes it directly)");
console.log("   ✓ Treats all elements as strings by default");
console.log("   ✓ Accepts a comparison function for custom sorting\n");

console.log("⚙️  SYNTAX:");
console.log("   array.sort()                     // Default lexicographic");
console.log("   array.sort((a, b) => { ... })    // Custom comparison\n");


// ============================================
// 🔤 SECTION 2: Sorting Strings (Default)
// ============================================
console.log("\n" + "─".repeat(60));
console.log("🔤 SECTION 2: Sorting Strings (Default)");
console.log("─".repeat(60) + "\n");

let fruits = ["apple", "orange", "banana", "coconut", "pineapple"];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(fruits));
console.log("\n🔧 OPERATION:");
console.log("   fruits.sort();\n");

fruits.sort();

console.log("✅ RESULT:");
console.log("   " + JSON.stringify(fruits));
console.log("\n💬 EXPLANATION:");
console.log("   Default sort() works perfectly for strings!");
console.log("   Sorts alphabetically: apple → banana → coconut → orange → pineapple\n");


// ============================================
// ❌ SECTION 3: The Problem with Numbers
// ============================================
console.log("\n" + "─".repeat(60));
console.log("❌ SECTION 3: The Problem with Numbers");
console.log("─".repeat(60) + "\n");

let numbers = [10, 5, 100, 1, 25];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(numbers));
console.log("\n🔧 OPERATION (Default sort):");
console.log("   numbers.sort();\n");

// Create a copy to show the problem
let numbersCopy = numbers.slice();
numbersCopy.sort();

console.log("❌ WRONG RESULT:");
console.log("   " + JSON.stringify(numbersCopy));
console.log("\n⚠️  WHY THIS IS WRONG:");
console.log("   JavaScript converts numbers to strings and compares:");
console.log("   \"1\" < \"10\" < \"100\" < \"25\" < \"5\"");
console.log("\n   Character-by-character comparison:");
console.log("   • \"1\" vs \"10\" → \"1\" == \"1\", but \"1\" < \"10\"");
console.log("   • \"10\" vs \"100\" → \"10\" == \"10\", but \"10\" < \"100\"");
console.log("   • \"100\" vs \"25\" → \"1\" < \"2\", so \"100\" < \"25\"");
console.log("   • \"25\" vs \"5\" → \"2\" < \"5\", so \"25\" < \"5\"\n");

console.log("💡 SOLUTION:");
console.log("   We need a COMPARISON FUNCTION to sort numbers correctly!\n");


// ============================================
// 🎯 SECTION 4: Sorting Numbers Correctly
// ============================================
console.log("\n" + "─".repeat(60));
console.log("🎯 SECTION 4: Sorting Numbers Correctly");
console.log("─".repeat(60) + "\n");

let nums = [10, 5, 100, 1, 25];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(nums));
console.log("\n🔧 OPERATION (Ascending):");
console.log("   nums.sort((a, b) => a - b);\n");

nums.sort((a, b) => a - b);

console.log("✅ RESULT (Ascending):");
console.log("   " + JSON.stringify(nums));
console.log("\n💬 HOW IT WORKS:");
console.log("   The comparison function (a, b) => a - b returns:");
console.log("   • NEGATIVE number (a < b) → a comes BEFORE b");
console.log("   • ZERO (a == b) → order stays the same");
console.log("   • POSITIVE number (a > b) → a comes AFTER b\n");

console.log("📊 STEP-BY-STEP COMPARISON:");
console.log("   Compare 10 and 5:");
console.log("     10 - 5 = 5 (positive) → 5 comes first → [5, 10, 100, 1, 25]");
console.log("\n   Compare 10 and 100:");
console.log("     10 - 100 = -90 (negative) → 10 stays first → [5, 10, 100, 1, 25]");
console.log("\n   Compare 100 and 1:");
console.log("     100 - 1 = 99 (positive) → 1 comes first → [5, 10, 1, 100, 25]");
console.log("\n   Compare 10 and 1:");
console.log("     10 - 1 = 9 (positive) → 1 comes first → [5, 1, 10, 100, 25]");
console.log("\n   ... continues until sorted → [1, 5, 10, 25, 100]\n");


// ============================================
// 🔄 SECTION 5: Descending Order
// ============================================
console.log("\n" + "─".repeat(60));
console.log("🔄 SECTION 5: Descending Order");
console.log("─".repeat(60) + "\n");

let nums2 = [10, 5, 100, 1, 25];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(nums2));
console.log("\n🔧 OPERATION (Descending):");
console.log("   nums.sort((a, b) => b - a);\n");

nums2.sort((a, b) => b - a);

console.log("✅ RESULT (Descending):");
console.log("   " + JSON.stringify(nums2));
console.log("\n💬 EXPLANATION:");
console.log("   b - a reverses the logic:");
console.log("   • If b > a, return positive → b comes first (larger first)");
console.log("   • If b < a, return negative → a comes first\n");


// ============================================
// 👤 SECTION 6: Sorting Arrays of Objects
// ============================================
console.log("\n" + "─".repeat(60));
console.log("👤 SECTION 6: Sorting Arrays of Objects");
console.log("─".repeat(60) + "\n");

const people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];

console.log("📝 ORIGINAL ARRAY:");
console.log(JSON.stringify(people, null, 2));

console.log("\n🔧 OPERATION 1: Sort by age (numbers)");
console.log("   people.sort((a, b) => a.age - b.age);\n");

// Create a copy for age sorting
let peopleByAge = people.slice().sort((a, b) => a.age - b.age);

console.log("✅ RESULT (Sorted by age):");
console.log(JSON.stringify(peopleByAge, null, 2));

console.log("\n🔧 OPERATION 2: Sort by name (strings)");
console.log("   people.sort((a, b) => a.name.localeCompare(b.name));\n");

// Create a copy for name sorting
let peopleByName = people.slice().sort((a, b) => a.name.localeCompare(b.name));

console.log("✅ RESULT (Sorted by name):");
console.log(JSON.stringify(peopleByName, null, 2));

console.log("\n💡 KEY POINTS:");
console.log("   ✓ For numbers: use a.property - b.property");
console.log("   ✓ For strings: use a.property.localeCompare(b.property)");
console.log("   ✓ localeCompare() handles international characters correctly\n");


// ============================================
// 🔡 SECTION 7: localeCompare() for Strings
// ============================================
console.log("\n" + "─".repeat(60));
console.log("🔡 SECTION 7: localeCompare() for Strings");
console.log("─".repeat(60) + "\n");

let names = ["Zoe", "alice", "Bob", "CHARLIE", "david"];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(names));
console.log("\n🔧 OPERATION:");
console.log("   names.sort((a, b) => a.localeCompare(b));\n");

names.sort((a, b) => a.localeCompare(b));

console.log("✅ RESULT:");
console.log("   " + JSON.stringify(names));
console.log("\n💬 EXPLANATION:");
console.log("   localeCompare() provides:");
console.log("   ✓ Case-insensitive sorting");
console.log("   ✓ Proper handling of accented characters");
console.log("   ✓ Returns -1, 0, or 1 (like comparison function)\n");

console.log("📊 COMPARISON:");
console.log("   a.localeCompare(b) returns:");
console.log("   • -1 if a comes before b");
console.log("   •  0 if a equals b");
console.log("   •  1 if a comes after b\n");


// ============================================
// 🎲 SECTION 8: Shuffling Arrays (Fisher-Yates)
// ============================================
console.log("\n" + "─".repeat(60));
console.log("🎲 SECTION 8: Shuffling Arrays (Fisher-Yates)");
console.log("─".repeat(60) + "\n");

console.log("📖 FISHER-YATES SHUFFLE ALGORITHM:");
console.log("   Industry-standard method for random array shuffling\n");

function shuffleArray(array) {
    // Create a copy to avoid mutating the original
    const shuffled = array.slice();
    
    // Fisher-Yates shuffle algorithm
    for (let i = shuffled.length - 1; i > 0; i--) {
        // Generate random index from 0 to i
        const j = Math.floor(Math.random() * (i + 1));
        
        // Swap elements at positions i and j
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    return shuffled;
}

let cards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(cards));

console.log("\n🔧 SHUFFLING 5 TIMES:\n");

for (let i = 1; i <= 5; i++) {
    const shuffled = shuffleArray(cards);
    console.log(`   ${i}. ${JSON.stringify(shuffled)}`);
}

console.log("\n💡 HOW IT WORKS:");
console.log("   Step 1: Start from the last element (index = length - 1)");
console.log("   Step 2: Pick a random index j from 0 to current index i");
console.log("   Step 3: Swap elements at positions i and j");
console.log("   Step 4: Move to previous element and repeat");
console.log("   Step 5: Continue until reaching the first element\n");

console.log("✅ ADVANTAGES:");
console.log("   ✓ Efficient: O(n) time complexity");
console.log("   ✓ Unbiased: Every permutation equally likely");
console.log("   ✓ In-place: No extra memory needed");
console.log("   ✓ Industry standard: Used in production code\n");


// ============================================
// 🎯 SECTION 9: Advanced Sorting Examples
// ============================================
console.log("\n" + "─".repeat(60));
console.log("🎯 SECTION 9: Advanced Sorting Examples");
console.log("─".repeat(60) + "\n");

// Example 1: Sort by multiple criteria
console.log("📌 EXAMPLE 1: Sort by multiple criteria\n");

const students = [
    { name: "Alice", grade: 85, age: 20 },
    { name: "Bob", grade: 92, age: 19 },
    { name: "Charlie", grade: 85, age: 21 },
    { name: "David", grade: 92, age: 20 }
];

console.log("📝 ORIGINAL:");
console.log(JSON.stringify(students, null, 2));

console.log("\n🔧 OPERATION: Sort by grade (desc), then by age (asc)");
console.log("   students.sort((a, b) => {");
console.log("     if (b.grade !== a.grade) return b.grade - a.grade;");
console.log("     return a.age - b.age;");
console.log("   });\n");

let sortedStudents = students.slice().sort((a, b) => {
    if (b.grade !== a.grade) return b.grade - a.grade;
    return a.age - b.age;
});

console.log("✅ RESULT:");
console.log(JSON.stringify(sortedStudents, null, 2));


// Example 2: Reverse alphabetical order
console.log("\n\n📌 EXAMPLE 2: Reverse alphabetical order\n");

let cities = ["Paris", "London", "Tokyo", "New York", "Sydney"];

console.log("📝 ORIGINAL:");
console.log("   " + JSON.stringify(cities));

console.log("\n🔧 OPERATION:");
console.log("   cities.sort((a, b) => b.localeCompare(a));\n");

cities.sort((a, b) => b.localeCompare(a));

console.log("✅ RESULT:");
console.log("   " + JSON.stringify(cities));


// Example 3: Sort by string length
console.log("\n\n📌 EXAMPLE 3: Sort by string length\n");

let words = ["elephant", "cat", "dog", "butterfly", "ant"];

console.log("📝 ORIGINAL:");
console.log("   " + JSON.stringify(words));

console.log("\n🔧 OPERATION:");
console.log("   words.sort((a, b) => a.length - b.length);\n");

words.sort((a, b) => a.length - b.length);

console.log("✅ RESULT:");
console.log("   " + JSON.stringify(words));
console.log("\n💬 Sorted from shortest to longest!\n");


// ============================================
// 📊 SECTION 10: Comparison Table
// ============================================
console.log("\n" + "─".repeat(60));
console.log("📊 SECTION 10: Comparison Table");
console.log("─".repeat(60) + "\n");

console.log("╔═══════════════════════════════════════════════════════════════╗");
console.log("║                    SORTING METHODS                            ║");
console.log("╠═══════════════════════════════════════════════════════════════╣");
console.log("║ Method              │ Code                │ Use Case         ║");
console.log("╠═══════════════════════════════════════════════════════════════╣");
console.log("║ Default sort        │ arr.sort()          │ Strings only     ║");
console.log("║ Ascending numbers   │ arr.sort((a,b)=>a-b)│ Numbers ↑        ║");
console.log("║ Descending numbers  │ arr.sort((a,b)=>b-a)│ Numbers ↓        ║");
console.log("║ String compare      │ a.localeCompare(b)  │ Alphabetical     ║");
console.log("║ Object property     │ a.prop - b.prop     │ Sort by property ║");
console.log("║ Fisher-Yates        │ Custom function     │ Random shuffle   ║");
console.log("║ Preserve original   │ arr.slice().sort()  │ Keep original    ║");
console.log("╚═══════════════════════════════════════════════════════════════╝\n");


// ============================================
// 🎓 SECTION 11: Best Practices
// ============================================
console.log("\n" + "─".repeat(60));
console.log("🎓 SECTION 11: Best Practices");
console.log("─".repeat(60) + "\n");

console.log("✅ DO:");
console.log("   ✓ Use comparison function (a, b) => a - b for numbers");
console.log("   ✓ Use localeCompare() for string comparisons");
console.log("   ✓ Use .slice() to create a copy before sorting");
console.log("   ✓ Use Fisher-Yates algorithm for shuffling");
console.log("   ✓ Return consistent values (-1, 0, 1) in comparison");
console.log("   ✓ Test with edge cases (empty array, single element)\n");

console.log("❌ DON'T:");
console.log("   ✗ Don't use default sort() for numbers");
console.log("   ✗ Don't use Math.random() - 0.5 for shuffling (biased!)");
console.log("   ✗ Don't forget that sort() mutates the original array");
console.log("   ✗ Don't use a - b for string comparisons");
console.log("   ✗ Don't assume sort() is stable across all browsers\n");

console.log("💡 TIPS:");
console.log("   • Understand the comparison function return values");
console.log("   • Consider performance for large arrays");
console.log("   • Use stable sort when order matters for equal elements");
console.log("   • Document custom comparison logic clearly");
console.log("   • Always test your sorting logic\n");


// ============================================
// 📋 SECTION 12: Summary
// ============================================
console.log("\n" + "─".repeat(60));
console.log("📋 SECTION 12: Summary");
console.log("─".repeat(60) + "\n");

console.log("🎯 KEY TAKEAWAYS:\n");
console.log("   1️⃣  Default sort() treats elements as strings (lexicographic)");
console.log("   2️⃣  Use comparison function for numbers: (a, b) => a - b");
console.log("   3️⃣  Use localeCompare() for proper string sorting");
console.log("   4️⃣  sort() mutates the original array - use .slice() to copy");
console.log("   5️⃣  Fisher-Yates is the standard shuffle algorithm");
console.log("   6️⃣  Comparison function returns: negative, 0, or positive");
console.log("   7️⃣  Sort objects by properties using a.prop - b.prop");
console.log("   8️⃣  Always test edge cases and complex scenarios\n");

console.log("🚀 COMMON USE CASES:");
console.log("   • Sort product prices (low to high)");
console.log("   • Sort names alphabetically");
console.log("   • Sort dates chronologically");
console.log("   • Shuffle deck of cards");
console.log("   • Sort search results by relevance");
console.log("   • Randomize quiz questions\n");


console.log("\n" + "=".repeat(60));
console.log("✅ SORTING & SHUFFLING GUIDE COMPLETE!");
console.log("=".repeat(60) + "\n");

console.log("💡 Practice sorting different data types to master these concepts!");
console.log("🎯 Check the HTML file for interactive demos!\n");
