// ============================================
// 🎲 ARRAY SHUFFLING METHODS
// ============================================
// Comparing different shuffle approaches
// ============================================


console.log("\n" + "=".repeat(70));
console.log("🎲 ARRAY SHUFFLING: Math.random() vs Fisher-Yates");
console.log("=".repeat(70) + "\n");


// ============================================
// ❌ METHOD 1: Math.random() - 0.5 (NOT RECOMMENDED)
// ============================================
console.log("╔══════════════════════════════════════════════════════════════════╗");
console.log("║  ❌ METHOD 1: Using Math.random() - 0.5 (NOT RECOMMENDED)      ║");
console.log("╚══════════════════════════════════════════════════════════════════╝\n");

const cards = [`A`, 2, 3, 4, 5, 6, 7, 8, 9, 10, `J`, `Q`, `K`];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(cards));

console.log("\n🔧 OPERATION:");
console.log("   cards.sort(() => Math.random() - 0.5);\n");

cards.sort(() => Math.random() - 0.5);

console.log("✅ RESULT:");
console.log("   " + JSON.stringify(cards));

console.log("\n⚠️  PROBLEMS WITH THIS METHOD:");
console.log("   ❌ NOT CONSISTENT - Biased distribution");
console.log("   ❌ NOT EFFICIENT - O(n log n) time complexity");
console.log("   ❌ NOT UNBIASED - Not all permutations equally likely");
console.log("   ❌ NOT RECOMMENDED - Depends on sort implementation\n");

console.log("💡 WHY IT'S BIASED:");
console.log("   • Math.random() - 0.5 returns values from -0.5 to +0.5");
console.log("   • Sort algorithms aren't designed for random comparisons");
console.log("   • Some permutations are more likely than others");
console.log("   • Not suitable for production code!\n");


// ============================================
// ✅ METHOD 2: Fisher-Yates Algorithm (RECOMMENDED)
// ============================================
console.log("\n" + "─".repeat(70));
console.log("✅ METHOD 2: Fisher-Yates Algorithm (RECOMMENDED)");
console.log("─".repeat(70) + "\n");

console.log("📖 WHAT IS FISHER-YATES?");
console.log("   The Fisher-Yates algorithm is the industry-standard method");
console.log("   for shuffling arrays. It guarantees:\n");
console.log("   ✓ UNBIASED - Every permutation equally likely");
console.log("   ✓ EFFICIENT - O(n) time complexity");
console.log("   ✓ IN-PLACE - No extra memory needed");
console.log("   ✓ CONSISTENT - Predictable performance\n");


const card = [`A`, 2, 3, 4, 5, 6, 7, 8, 9, 10, `J`, `Q`, `K`];

console.log("📝 ORIGINAL ARRAY:");
console.log("   " + JSON.stringify(card));

console.log("\n🔧 OPERATION:");
console.log("   shuffle(card);\n");

shuffle(card);

console.log("✅ RESULT:");
console.log("   " + JSON.stringify(card));
console.log("\n   🎰 Each run produces a truly random, unbiased shuffle!\n");


// ============================================
// 📚 FISHER-YATES ALGORITHM IMPLEMENTATION
// ============================================
function shuffle(array) {
    // Loop backwards from last element to first
    for (let i = array.length - 1; i > 0; i--) {
        // Pick random index from 0 to i (inclusive)
        const j = Math.floor(Math.random() * (i + 1));
        
        // Swap elements at positions i and j
        [array[i], array[j]] = [array[j], array[i]];
    }
}


// ============================================
// 💡 DETAILED EXPLANATION
// ============================================
console.log("\n" + "─".repeat(70));
console.log("💡 HOW FISHER-YATES WORKS (Step-by-Step)");
console.log("─".repeat(70) + "\n");

console.log("📌 THE CODE:");
console.log("   function shuffle(array) {");
console.log("       for (let i = array.length - 1; i > 0; i--) {");
console.log("           const j = Math.floor(Math.random() * (i + 1));");
console.log("           [array[i], array[j]] = [array[j], array[i]];");
console.log("       }");
console.log("   }\n");

console.log("🔍 BREAKING IT DOWN:\n");

console.log("1️⃣  LOOP BACKWARDS:");
console.log("   • for (let i = array.length - 1; i > 0; i--)");
console.log("   • Start from LAST element (index = length - 1)");
console.log("   • Move backwards towards first element");
console.log("   • Stop at index 1 (no need to shuffle index 0 alone)\n");

console.log("2️⃣  PICK RANDOM INDEX:");
console.log("   • const j = Math.floor(Math.random() * (i + 1))");
console.log("   • Math.random() generates 0 to 0.999...");
console.log("   • Multiply by (i + 1) to scale to range [0, i+1)");
console.log("   • Math.floor() rounds down to get integer from 0 to i");
console.log("   • j is a random position in the UNSHUFFLED portion\n");

console.log("3️⃣  SWAP ELEMENTS:");
console.log("   • [array[i], array[j]] = [array[j], array[i]]");
console.log("   • Uses DESTRUCTURING for efficient swap");
console.log("   • No temporary variable needed");
console.log("   • Element at i trades places with element at j\n");


// ============================================
// 📊 VISUAL EXAMPLE
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📊 VISUAL EXAMPLE: Shuffling [A, 2, 3, 4, 5]");
console.log("─".repeat(70) + "\n");

console.log("Initial: [A, 2, 3, 4, 5]");
console.log("         └─ i=4 (start from last)\n");

console.log("Step 1: i = 4");
console.log("  • Pick random j from [0, 1, 2, 3, 4]");
console.log("  • Let's say j = 1");
console.log("  • Swap array[4] with array[1]");
console.log("  • Result: [A, 5, 3, 4, 2]");
console.log("           └─────────────┘ swapped\n");

console.log("Step 2: i = 3");
console.log("  • Pick random j from [0, 1, 2, 3]");
console.log("  • Let's say j = 0");
console.log("  • Swap array[3] with array[0]");
console.log("  • Result: [4, 5, 3, A, 2]");
console.log("           └───────┘ swapped\n");

console.log("Step 3: i = 2");
console.log("  • Pick random j from [0, 1, 2]");
console.log("  • Let's say j = 2");
console.log("  • Swap array[2] with array[2] (itself)");
console.log("  • Result: [4, 5, 3, A, 2]");
console.log("                 └─ no change\n");

console.log("Step 4: i = 1");
console.log("  • Pick random j from [0, 1]");
console.log("  • Let's say j = 0");
console.log("  • Swap array[1] with array[0]");
console.log("  • Result: [5, 4, 3, A, 2]");
console.log("           └───┘ swapped\n");

console.log("✅ Final: [5, 4, 3, A, 2] - SHUFFLED!\n");


// ============================================
// 📋 COMPARISON TABLE
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📋 COMPARISON: Math.random() vs Fisher-Yates");
console.log("─".repeat(70) + "\n");

console.log("╔════════════════════════════════════════════════════════════════╗");
console.log("║ Feature          │ Fisher-Yates    │ Math.random() - 0.5     ║");
console.log("╠════════════════════════════════════════════════════════════════╣");
console.log("║ Unbiased         │ ✅ Yes          │ ❌ No (biased)          ║");
console.log("║ Time Complexity  │ ✅ O(n)         │ ❌ O(n log n)           ║");
console.log("║ Predictable      │ ✅ Consistent   │ ❌ Varies by browser    ║");
console.log("║ Fair Shuffle     │ ✅ Truly random │ ❌ Some permutations    ║");
console.log("║                  │                 │    more likely          ║");
console.log("║ Memory Usage     │ ✅ In-place     │ ✅ In-place             ║");
console.log("║ Production Ready │ ✅ Yes          │ ❌ No                   ║");
console.log("╚════════════════════════════════════════════════════════════════╝\n");


// ============================================
// 🎯 KEY INSIGHTS
// ============================================
console.log("\n" + "─".repeat(70));
console.log("🎯 KEY INSIGHTS");
console.log("─".repeat(70) + "\n");

console.log("❓ WHY LOOP BACKWARDS?");
console.log("   • Ensures each position gets a fair chance");
console.log("   • Already shuffled positions aren't reshuffled");
console.log("   • Maintains mathematical proof of fairness\n");

console.log("❓ WHY (i + 1)?");
console.log("   • Includes current position in random selection");
console.log("   • Element can 'stay in place' randomly");
console.log("   • Range is [0, i] inclusive\n");

console.log("❓ WHY IT'S UNBIASED:");
console.log("   • Each element has equal probability (1/n) of ending in any position");
console.log("   • Total permutations = n! (factorial)");
console.log("   • Each permutation has probability = 1/n!");
console.log("   • Mathematically proven to be fair\n");

console.log("❓ IN-PLACE SHUFFLING:");
console.log("   • Modifies original array directly");
console.log("   • No extra memory needed");
console.log("   • Very efficient for large arrays\n");


// ============================================
// 🚀 MULTIPLE SHUFFLE DEMO
// ============================================
console.log("\n" + "─".repeat(70));
console.log("🚀 DEMONSTRATION: 5 Different Shuffles");
console.log("─".repeat(70) + "\n");

const demoCards = [`A`, 2, 3, 4, 5, 6, 7, 8, 9, 10, `J`, `Q`, `K`];
console.log("📝 ORIGINAL: " + JSON.stringify(demoCards) + "\n");

console.log("🎲 Each shuffle produces different random order:\n");

for (let run = 1; run <= 5; run++) {
    const testDeck = [`A`, 2, 3, 4, 5, 6, 7, 8, 9, 10, `J`, `Q`, `K`];
    shuffle(testDeck);
    console.log(`   ${run}. ${JSON.stringify(testDeck)}`);
}

console.log("\n✅ Each result is TRULY RANDOM and UNBIASED! 🎰\n");


// ============================================
// 📖 SUMMARY
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📖 SUMMARY");
console.log("─".repeat(70) + "\n");

console.log("✅ DO:");
console.log("   ✓ Use Fisher-Yates algorithm for shuffling");
console.log("   ✓ Loop backwards from last to first");
console.log("   ✓ Use Math.floor(Math.random() * (i + 1))");
console.log("   ✓ Swap with destructuring assignment");
console.log("   ✓ Trust the mathematical proof\n");

console.log("❌ DON'T:");
console.log("   ✗ Don't use Math.random() - 0.5 with sort()");
console.log("   ✗ Don't assume all shuffle methods are equal");
console.log("   ✗ Don't use biased shuffling in production");
console.log("   ✗ Don't ignore time complexity\n");

console.log("🎯 USE CASES:");
console.log("   • Shuffle deck of cards");
console.log("   • Randomize quiz questions");
console.log("   • Random playlist order");
console.log("   • Shuffle game board");
console.log("   • Random sampling");
console.log("   • Any fair randomization needs\n");

console.log("\n" + "=".repeat(70));
console.log("✅ FISHER-YATES SHUFFLE GUIDE COMPLETE!");
console.log("=".repeat(70) + "\n");




