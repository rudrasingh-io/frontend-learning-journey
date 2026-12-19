console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║       JAVASCRIPT ARRAY OF OBJECTS - COMPREHENSIVE GUIDE      ║");
console.log("╚══════════════════════════════════════════════════════════════╝");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📚 SECTION 1: WHAT IS AN ARRAY OF OBJECTS?
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📌 1. WHAT IS AN ARRAY OF OBJECTS?");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 Definition:");
console.log("   An array of objects is a data structure where each element");
console.log("   in the array is an object with properties and values.");
console.log("");

console.log("📦 Structure:");
console.log("   const array = [");
console.log("       { property1: value1, property2: value2 },");
console.log("       { property1: value3, property2: value4 },");
console.log("       { property1: value5, property2: value6 }");
console.log("   ];");
console.log("");

console.log("✨ Benefits:");
console.log("   • Store structured data collections");
console.log("   • Represent lists of items with multiple properties");
console.log("   • Easy to iterate and manipulate");
console.log("   • Perfect for API data and databases");
console.log("   • Use powerful array methods (map, filter, reduce)");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🍎 SECTION 2: CREATING AN ARRAY OF OBJECTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🍎 2. CREATING AN ARRAY OF OBJECTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Example: Creating a fruits array");
console.log("");

const fruits = [
    { name: "Apple", color: "red", calories: 95 },
    { name: "Banana", color: "yellow", calories: 105 },
    { name: "Cherry", color: "red", calories: 50 }
];

console.log("Fruits Array Created:");
console.log("─────────────────────────────────────");
console.log(JSON.stringify(fruits, null, 2));
console.log("─────────────────────────────────────");
console.log("");

console.log("📊 Array Properties:");
console.log("   Length:", fruits.length);
console.log("   Type:", typeof fruits);
console.log("   Is Array?", Array.isArray(fruits));
console.log("");

console.log("🔍 Accessing Elements:");
console.log("   fruits[0] =", JSON.stringify(fruits[0]));
console.log("   fruits[1] =", JSON.stringify(fruits[1]));
console.log("   fruits[2] =", JSON.stringify(fruits[2]));
console.log("");

console.log("🔍 Accessing Object Properties:");
console.log("   fruits[0].name =", fruits[0].name);
console.log("   fruits[0].color =", fruits[0].color);
console.log("   fruits[0].calories =", fruits[0].calories);
console.log("");

console.log("   fruits[1].name =", fruits[1].name);
console.log("   fruits[1].color =", fruits[1].color);
console.log("   fruits[1].calories =", fruits[1].calories);
console.log("");

console.log("   fruits[2].name =", fruits[2].name);
console.log("   fruits[2].color =", fruits[2].color);
console.log("   fruits[2].calories =", fruits[2].calories);
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔧 SECTION 3: ARRAY MANIPULATION METHODS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔧 3. ARRAY MANIPULATION METHODS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("─────────────────────────────────────");
console.log("Method 1: push() - Add to End");
console.log("─────────────────────────────────────");
console.log("Before push():", fruits.map(f => f.name));

fruits.push({ name: "Grape", color: "purple", calories: 70 });

console.log("After push(Grape):", fruits.map(f => f.name));
console.log("New length:", fruits.length);
console.log("");

console.log("─────────────────────────────────────");
console.log("Method 2: pop() - Remove from End");
console.log("─────────────────────────────────────");
console.log("Before pop():", fruits.map(f => f.name));

const poppedItem = fruits.pop();

console.log("After pop():", fruits.map(f => f.name));
console.log("Removed item:", JSON.stringify(poppedItem));
console.log("");

console.log("─────────────────────────────────────");
console.log("Method 3: unshift() - Add to Start");
console.log("─────────────────────────────────────");
console.log("Before unshift():", fruits.map(f => f.name));

fruits.unshift({ name: "Mango", color: "orange", calories: 60 });

console.log("After unshift(Mango):", fruits.map(f => f.name));
console.log("New length:", fruits.length);
console.log("");

console.log("─────────────────────────────────────");
console.log("Method 4: shift() - Remove from Start");
console.log("─────────────────────────────────────");
console.log("Before shift():", fruits.map(f => f.name));

const shiftedItem = fruits.shift();

console.log("After shift():", fruits.map(f => f.name));
console.log("Removed item:", JSON.stringify(shiftedItem));
console.log("");

console.log("─────────────────────────────────────");
console.log("Method 5: splice() - Add/Remove at Position");
console.log("─────────────────────────────────────");
console.log("Before splice():", fruits.map(f => f.name));

// Remove 1 element at index 1
const removedItems = fruits.splice(1, 1);

console.log("After splice(1, 1):", fruits.map(f => f.name));
console.log("Removed items:", removedItems.map(f => f.name));
console.log("");

// Add elements at index 1
fruits.splice(1, 0, 
    { name: "Kiwi", color: "green", calories: 42 },
    { name: "Orange", color: "orange", calories: 62 }
);

console.log("After splice(1, 0, Kiwi, Orange):", fruits.map(f => f.name));
console.log("");

console.log("Final Array After Manipulations:");
console.log("─────────────────────────────────────");
console.log(JSON.stringify(fruits, null, 2));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🎯 SECTION 4: MAP() METHOD - TRANSFORM ELEMENTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🎯 4. MAP() METHOD - TRANSFORM ELEMENTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 map() creates a new array by transforming each element");
console.log("");

console.log("Example 1: Extract all names");
console.log("─────────────────────────────────────");
const fruitNames = fruits.map(fruit => fruit.name);
console.log("Names:", fruitNames);
console.log("");

console.log("Example 2: Extract all colors");
console.log("─────────────────────────────────────");
const colors = fruits.map(fruit => fruit.color);
console.log("Colors:", colors);
console.log("");

console.log("Example 3: Extract all calories");
console.log("─────────────────────────────────────");
const calorieValues = fruits.map(fruit => fruit.calories);
console.log("Calories:", calorieValues);
console.log("");

console.log("Example 4: Create formatted strings");
console.log("─────────────────────────────────────");
const descriptions = fruits.map(fruit => 
    `${fruit.name} is ${fruit.color} and has ${fruit.calories} calories`
);
descriptions.forEach(desc => console.log("   " + desc));
console.log("");

console.log("Example 5: Create new objects with calculations");
console.log("─────────────────────────────────────");
const withKilojoules = fruits.map(fruit => ({
    ...fruit,
    kilojoules: Math.round(fruit.calories * 4.184)
}));
console.log(JSON.stringify(withKilojoules, null, 2));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔍 SECTION 5: FILTER() METHOD - FIND MATCHING ELEMENTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔍 5. FILTER() METHOD - FIND MATCHING ELEMENTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 filter() creates a new array with elements that pass a test");
console.log("");

console.log("Example 1: Get all red fruits");
console.log("─────────────────────────────────────");
const redFruits = fruits.filter(fruit => fruit.color === "red");
console.log("Red fruits:", redFruits.map(f => f.name));
console.log("Count:", redFruits.length);
console.log("Details:", JSON.stringify(redFruits, null, 2));
console.log("");

console.log("Example 2: Get low-calorie fruits (< 80)");
console.log("─────────────────────────────────────");
const lowCalFruits = fruits.filter(fruit => fruit.calories < 80);
console.log("Low-calorie fruits:", lowCalFruits.map(f => f.name));
console.log("Count:", lowCalFruits.length);
console.log("");

console.log("Example 3: Get high-calorie fruits (>= 80)");
console.log("─────────────────────────────────────");
const highCalFruits = fruits.filter(fruit => fruit.calories >= 80);
console.log("High-calorie fruits:", highCalFruits.map(f => f.name));
console.log("Count:", highCalFruits.length);
console.log("");

console.log("Example 4: Get fruits with names starting with 'A'");
console.log("─────────────────────────────────────");
const aFruits = fruits.filter(fruit => fruit.name.startsWith("A"));
console.log("Fruits starting with 'A':", aFruits.map(f => f.name));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔎 SECTION 6: FIND() METHOD - FIND FIRST MATCH
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔎 6. FIND() METHOD - FIND FIRST MATCH");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 find() returns the first element that matches the condition");
console.log("");

console.log("Example 1: Find Cherry");
console.log("─────────────────────────────────────");
const cherry = fruits.find(fruit => fruit.name === "Cherry");
console.log("Found:", JSON.stringify(cherry, null, 2));
console.log("");

console.log("Example 2: Find first red fruit");
console.log("─────────────────────────────────────");
const firstRed = fruits.find(fruit => fruit.color === "red");
console.log("Found:", JSON.stringify(firstRed, null, 2));
console.log("");

console.log("Example 3: Find fruit with exactly 62 calories");
console.log("─────────────────────────────────────");
const specific = fruits.find(fruit => fruit.calories === 62);
console.log("Found:", JSON.stringify(specific, null, 2));
console.log("");

console.log("Example 4: Find non-existent fruit");
console.log("─────────────────────────────────────");
const notFound = fruits.find(fruit => fruit.name === "Dragon Fruit");
console.log("Found:", notFound, "(undefined - not found)");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔁 SECTION 7: FOREACH() METHOD - ITERATE THROUGH ALL
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔁 7. FOREACH() METHOD - ITERATE THROUGH ALL");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 forEach() executes a function for each array element");
console.log("");

console.log("Example: Loop through all fruits");
console.log("─────────────────────────────────────");
fruits.forEach((fruit, index) => {
    console.log(`   ${index + 1}. ${fruit.name} (${fruit.color}, ${fruit.calories} cal)`);
});
console.log("");

console.log("Example 2: Display detailed information");
console.log("─────────────────────────────────────");
fruits.forEach(fruit => {
    console.log(`╔════════════════════════════╗`);
    console.log(`║ Name:     ${fruit.name.padEnd(17)}║`);
    console.log(`║ Color:    ${fruit.color.padEnd(17)}║`);
    console.log(`║ Calories: ${String(fruit.calories).padEnd(17)}║`);
    console.log(`╚════════════════════════════╝`);
});
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔢 SECTION 8: REDUCE() METHOD - AGGREGATE DATA
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔢 8. REDUCE() METHOD - AGGREGATE DATA");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 reduce() aggregates array elements into a single value");
console.log("");

console.log("Example 1: Find maximum calories");
console.log("─────────────────────────────────────");
const maxCalories = fruits.reduce((max, fruit) => {
    return Math.max(max, fruit.calories);
}, 0);
console.log("Maximum calories:", maxCalories);
console.log("");

console.log("Example 2: Find minimum calories");
console.log("─────────────────────────────────────");
const minCalories = fruits.reduce((min, fruit) => {
    return Math.min(min, fruit.calories);
}, Infinity);
console.log("Minimum calories:", minCalories);
console.log("");

console.log("Example 3: Calculate total calories");
console.log("─────────────────────────────────────");
const totalCalories = fruits.reduce((sum, fruit) => {
    return sum + fruit.calories;
}, 0);
console.log("Total calories:", totalCalories);
console.log("");

console.log("Example 4: Calculate average calories");
console.log("─────────────────────────────────────");
const averageCalories = totalCalories / fruits.length;
console.log("Average calories:", averageCalories.toFixed(1));
console.log("");

console.log("Example 5: Count fruits by color");
console.log("─────────────────────────────────────");
const colorCount = fruits.reduce((counts, fruit) => {
    counts[fruit.color] = (counts[fruit.color] || 0) + 1;
    return counts;
}, {});
console.log("Color counts:", JSON.stringify(colorCount, null, 2));
console.log("");

console.log("Example 6: Find fruit with most calories");
console.log("─────────────────────────────────────");
const mostCalories = fruits.reduce((max, fruit) => {
    return fruit.calories > max.calories ? fruit : max;
});
console.log("Highest calorie fruit:", mostCalories.name, "-", mostCalories.calories, "cal");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// ↕️ SECTION 9: SORT() METHOD - SORTING ARRAYS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("↕️ 9. SORT() METHOD - SORTING ARRAYS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 sort() arranges array elements in order");
console.log("⚠️  sort() mutates the original array - use .slice() to copy first");
console.log("");

console.log("Original order:");
console.log("─────────────────────────────────────");
console.log(fruits.map(f => `${f.name} (${f.calories} cal)`).join(", "));
console.log("");

console.log("Example 1: Sort by calories (ascending)");
console.log("─────────────────────────────────────");
const sortedByCalories = fruits.slice().sort((a, b) => a.calories - b.calories);
console.log(sortedByCalories.map(f => `${f.name} (${f.calories} cal)`).join(" → "));
console.log("");

console.log("Example 2: Sort by calories (descending)");
console.log("─────────────────────────────────────");
const sortedByCaloriesDesc = fruits.slice().sort((a, b) => b.calories - a.calories);
console.log(sortedByCaloriesDesc.map(f => `${f.name} (${f.calories} cal)`).join(" → "));
console.log("");

console.log("Example 3: Sort by name (alphabetically)");
console.log("─────────────────────────────────────");
const sortedByName = fruits.slice().sort((a, b) => a.name.localeCompare(b.name));
console.log(sortedByName.map(f => f.name).join(" → "));
console.log("");

console.log("Example 4: Sort by color (alphabetically)");
console.log("─────────────────────────────────────");
const sortedByColor = fruits.slice().sort((a, b) => a.color.localeCompare(b.color));
console.log(sortedByColor.map(f => `${f.name} (${f.color})`).join(" → "));
console.log("");

console.log("Original array unchanged:");
console.log("─────────────────────────────────────");
console.log(fruits.map(f => f.name).join(", "));
console.log("✅ Original preserved because we used .slice()");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// ⚡ SECTION 10: COMBINING ARRAY METHODS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("⚡ 10. COMBINING ARRAY METHODS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 Chain multiple methods for powerful data transformations");
console.log("");

console.log("Example 1: Filter + Map + Sort");
console.log("─────────────────────────────────────");
console.log("Get names of low-calorie fruits, sorted alphabetically:");
const lowCalNames = fruits
    .filter(fruit => fruit.calories < 80)
    .map(fruit => fruit.name)
    .sort();
console.log("Result:", lowCalNames);
console.log("");

console.log("Example 2: Filter + Reduce");
console.log("─────────────────────────────────────");
console.log("Calculate total calories of red fruits:");
const redCalories = fruits
    .filter(fruit => fruit.color === "red")
    .reduce((sum, fruit) => sum + fruit.calories, 0);
console.log("Red fruits total calories:", redCalories);
console.log("");

console.log("Example 3: Map + Filter");
console.log("─────────────────────────────────────");
console.log("Get uppercase names of fruits with > 50 calories:");
const upperHighCal = fruits
    .filter(fruit => fruit.calories > 50)
    .map(fruit => fruit.name.toUpperCase());
console.log("Result:", upperHighCal);
console.log("");

console.log("Example 4: Unique Colors");
console.log("─────────────────────────────────────");
const uniqueColors = [...new Set(fruits.map(fruit => fruit.color))];
console.log("Unique colors:", uniqueColors);
console.log("");

console.log("Example 5: Group by Color");
console.log("─────────────────────────────────────");
const groupedByColor = fruits.reduce((groups, fruit) => {
    const color = fruit.color;
    if (!groups[color]) {
        groups[color] = [];
    }
    groups[color].push(fruit.name);
    return groups;
}, {});
console.log("Grouped:", JSON.stringify(groupedByColor, null, 2));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📊 SECTION 11: OTHER USEFUL ARRAY METHODS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📊 11. OTHER USEFUL ARRAY METHODS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("Method 1: reverse() - Reverse array order");
console.log("─────────────────────────────────────");
const reversed = fruits.slice().reverse();
console.log("Reversed:", reversed.map(f => f.name));
console.log("");

console.log("Method 2: slice() - Extract portion");
console.log("─────────────────────────────────────");
const firstTwo = fruits.slice(0, 2);
console.log("First 2 fruits:", firstTwo.map(f => f.name));
console.log("");

console.log("Method 3: some() - Test if any match");
console.log("─────────────────────────────────────");
const hasHighCal = fruits.some(fruit => fruit.calories > 100);
console.log("Has fruit with > 100 cal?", hasHighCal);
console.log("");

console.log("Method 4: every() - Test if all match");
console.log("─────────────────────────────────────");
const allHealthy = fruits.every(fruit => fruit.calories < 200);
console.log("All fruits < 200 cal?", allHealthy);
console.log("");

console.log("Method 5: findIndex() - Find position");
console.log("─────────────────────────────────────");
const cherryIndex = fruits.findIndex(fruit => fruit.name === "Cherry");
console.log("Cherry is at index:", cherryIndex);
console.log("");

console.log("Method 6: includes() - Check if value exists (for arrays of primitives)");
console.log("─────────────────────────────────────");
const names = fruits.map(f => f.name);
console.log("Names array:", names);
console.log("Includes 'Apple'?", names.includes("Apple"));
console.log("Includes 'Dragon Fruit'?", names.includes("Dragon Fruit"));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📋 SECTION 12: SUMMARY & BEST PRACTICES
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📋 12. SUMMARY & BEST PRACTICES");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("✅ DO:");
console.log("   ✓ Use map() for transformations");
console.log("   ✓ Use filter() for selections");
console.log("   ✓ Use reduce() for aggregations");
console.log("   ✓ Use find() instead of filter()[0]");
console.log("   ✓ Chain methods for clarity");
console.log("   ✓ Use .slice() before sort() to preserve original");
console.log("   ✓ Use consistent property names");
console.log("   ✓ Validate data structure");
console.log("");

console.log("❌ DON'T:");
console.log("   ✗ Don't modify objects during iteration");
console.log("   ✗ Don't use forEach() for transformations");
console.log("   ✗ Don't forget to return in map()");
console.log("   ✗ Don't mutate original array when not needed");
console.log("   ✗ Don't nest too many array methods");
console.log("");

console.log("💡 Method Quick Reference:");
console.log("   map()      → Transform each element → New array");
console.log("   filter()   → Keep matching elements → New array");
console.log("   find()     → Find first match → Element or undefined");
console.log("   forEach()  → Loop through all → undefined");
console.log("   reduce()   → Aggregate to single value → Any type");
console.log("   sort()     → Sort elements → Sorted array (MUTATES)");
console.log("   push()     → Add to end → New length (MUTATES)");
console.log("   pop()      → Remove from end → Removed element (MUTATES)");
console.log("   unshift()  → Add to start → New length (MUTATES)");
console.log("   shift()    → Remove from start → Removed element (MUTATES)");
console.log("   splice()   → Add/remove at position → Removed elements (MUTATES)");
console.log("");

console.log("🎯 Common Use Cases:");
console.log("   • API data processing");
console.log("   • Database query results");
console.log("   • Shopping cart items");
console.log("   • User lists");
console.log("   • Product catalogs");
console.log("   • Configuration options");
console.log("");

console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║        ✅ ARRAY OF OBJECTS GUIDE COMPLETE!                   ║");
console.log("║   Master arrays of objects for powerful data manipulation! 🚀║");
console.log("╚══════════════════════════════════════════════════════════════╝");