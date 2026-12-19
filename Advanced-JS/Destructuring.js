console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║       JAVASCRIPT DESTRUCTURING - COMPREHENSIVE GUIDE         ║");
console.log("╚══════════════════════════════════════════════════════════════╝");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📚 SECTION 1: WHAT IS DESTRUCTURING?
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📌 1. WHAT IS DESTRUCTURING?");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 Definition:");
console.log("   Destructuring is a JavaScript syntax that allows unpacking");
console.log("   values from arrays or properties from objects into distinct variables.");
console.log("");

console.log("📦 Two Types:");
console.log("   1. Array Destructuring  - Use [ ] brackets");
console.log("   2. Object Destructuring - Use { } curly braces");
console.log("");

console.log("✨ Key Benefits:");
console.log("   • Write less code - more concise syntax");
console.log("   • Improved readability");
console.log("   • Easy variable swapping");
console.log("   • Extract multiple values at once");
console.log("   • Set default values");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔄 SECTION 2: EXAMPLE 1 - SWAP VARIABLE VALUES
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔄 2. EXAMPLE 1: SWAP VARIABLE VALUES");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Swap the values of two variables elegantly");
console.log("");

let a = 1;
let b = 2;

console.log("Before swap:");
console.log("   a =", a);
console.log("   b =", b);
console.log("");

// Swap using destructuring - creates temporary array [b, a] then assigns to [a, b]
[a, b] = [b, a];

console.log("After swap:");
console.log("   a =", a, "← Now has b's original value");
console.log("   b =", b, "← Now has a's original value");
console.log("");

console.log("💡 How it works:");
console.log("   Step 1: Create new array [b, a] → [2, 1]");
console.log("   Step 2: Destructure into [a, b]");
console.log("   Step 3: Result: a = 2, b = 1");
console.log("");

console.log("🆚 Old way (before ES6):");
console.log("   let temp = a;");
console.log("   a = b;");
console.log("   b = temp;");
console.log("");

console.log("✅ Advantage: No temporary variable needed!");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🎨 SECTION 3: EXAMPLE 2 - SWAP ARRAY ELEMENTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🎨 3. EXAMPLE 2: SWAP ARRAY ELEMENTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Swap elements within an array");
console.log("");

const colours = ['red', 'green', 'blue'];

console.log("Original array:");
console.log("   Index 0:", colours[0], "← Will swap with index 2");
console.log("   Index 1:", colours[1]);
console.log("   Index 2:", colours[2], "← Will swap with index 0");
console.log("   Full:", colours);
console.log("");

// Swap first (index 0) and third (index 2) elements
[colours[0], colours[2]] = [colours[2], colours[0]];

console.log("After swapping first and third:");
console.log("   Index 0:", colours[0], "✓ Swapped!");
console.log("   Index 1:", colours[1], "← Unchanged");
console.log("   Index 2:", colours[2], "✓ Swapped!");
console.log("   Full:", colours);
console.log("");

console.log("💡 Use Case: Useful for sorting, randomizing, or rearranging arrays");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📊 SECTION 4: EXAMPLE 3 - ARRAY DESTRUCTURING WITH REST OPERATOR
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📊 4. EXAMPLE 3: ARRAY DESTRUCTURING WITH REST OPERATOR");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Extract first elements, collect the rest");
console.log("");

const numbers = [1, 2, 3, 4, 5];

console.log("Original array:", numbers);
console.log("");

// Extract first two elements, rest into array
const [first, second, ...rest] = numbers;

console.log("Destructured values:");
console.log("   first =", first, "← First element");
console.log("   second =", second, "← Second element");
console.log("   rest =", rest, "← Remaining elements as array");
console.log("");

console.log("💡 Rest Operator (...):");
console.log("   • Collects remaining elements into an array");
console.log("   • Must be the LAST element in destructuring");
console.log("   • Creates a new array with leftover values");
console.log("   • Can have any name: ...rest, ...others, ...remaining");
console.log("");

console.log("✅ Result:");
console.log("   first =", first);
console.log("   second =", second);
console.log("   rest = [" + rest.join(", ") + "]");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🍎 SECTION 5: EXAMPLE 4 - ASSIGN ARRAY ELEMENTS TO VARIABLES
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🍎 5. EXAMPLE 4: ASSIGN ARRAY ELEMENTS TO VARIABLES");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Extract all elements into separate variables");
console.log("");

const fruits = ['apple', 'banana', 'cherry'];

console.log("Original array:", fruits);
console.log("");

// Destructure all elements
const [fruit1, fruit2, fruit3] = fruits;

console.log("Individual variables created:");
console.log("   fruit1 = '" + fruit1 + "'");
console.log("   fruit2 = '" + fruit2 + "'");
console.log("   fruit3 = '" + fruit3 + "'");
console.log("");

console.log("💡 Traditional way would be:");
console.log("   const fruit1 = fruits[0];");
console.log("   const fruit2 = fruits[1];");
console.log("   const fruit3 = fruits[2];");
console.log("");

console.log("✅ Destructuring is much cleaner!");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🚗 SECTION 6: EXAMPLE 5 - OBJECT DESTRUCTURING WITH RENAMING
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🚗 6. EXAMPLE 5: OBJECT DESTRUCTURING WITH RENAMING");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Extract object properties with different variable names");
console.log("");

const car = {
    make: 'Toyota',
    model: 'Camry',
    year: 2020
};

console.log("Original object:");
console.log("   make:", car.make);
console.log("   model:", car.model);
console.log("   year:", car.year);
console.log("");

// Destructure with new variable names
const { make: carMake, model: carModel, year: carYear } = car;

console.log("Destructured with new variable names:");
console.log("   carMake = '" + carMake + "' ← Renamed from 'make'");
console.log("   carModel = '" + carModel + "' ← Renamed from 'model'");
console.log("   carYear = " + carYear + " ← Renamed from 'year'");
console.log("");

console.log("💡 Syntax for renaming:");
console.log("   { oldName: newName } = object");
console.log("   • oldName = property name in object");
console.log("   • newName = new variable name");
console.log("   • Useful to avoid naming conflicts");
console.log("");

console.log("✅ Use Case: Extracting API data with clearer variable names");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 👤 SECTION 7: EXAMPLE 6 - OBJECT DESTRUCTURING WITH DEFAULT VALUES
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("👤 7. EXAMPLE 6: OBJECT DESTRUCTURING WITH DEFAULT VALUES");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Provide default values for missing properties");
console.log("");

const person1 = {
    name: 'John',
    age: 30,
    city: 'New York'
};

const person2 = {
    name: 'Alice',
    age: 25,
    city: 'Los Angeles'
};

const person3 = {
    name: 'Bob',
    age: 35
    // No city property!
};

console.log("─────────────────────────────────────");
console.log("Person 1 (has all properties):");
console.log("─────────────────────────────────────");
console.log(person1);

const { name: name1, age: age1, city: city1 } = person1;
console.log("Destructured:");
console.log("   name:", name1);
console.log("   age:", age1);
console.log("   city:", city1, "✓ Property exists");
console.log("");

console.log("─────────────────────────────────────");
console.log("Person 2 (has all properties):");
console.log("─────────────────────────────────────");
console.log(person2);

const { name: name2, age: age2, city: city2 } = person2;
console.log("Destructured:");
console.log("   name:", name2);
console.log("   age:", age2);
console.log("   city:", city2, "✓ Property exists");
console.log("");

console.log("─────────────────────────────────────");
console.log("Person 3 (missing city property):");
console.log("─────────────────────────────────────");
console.log(person3);
console.log("");

// Destructure with default value for city
const { name: name3, age: age3, city: city3 = "Unknown" } = person3;

console.log("Destructured with default value:");
console.log("   name:", name3);
console.log("   age:", age3);
console.log("   city:", city3, "← DEFAULT VALUE USED (property missing)");
console.log("");

console.log("💡 How Default Values Work:");
console.log("   Syntax: { property = defaultValue } = object");
console.log("   • Applied when property is undefined");
console.log("   • NOT applied when property is null");
console.log("   • Useful for optional parameters");
console.log("");

console.log("⚠️ Important:");
console.log("   • Default only applies if property is undefined");
console.log("   • If property exists but is null, default is NOT used");
console.log("   • If property exists with any other value, that value is used");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// ⚙️ SECTION 8: EXAMPLE 7 - DESTRUCTURING IN FUNCTION PARAMETERS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("⚙️ 8. EXAMPLE 7: DESTRUCTURING IN FUNCTION PARAMETERS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Destructure object properties in function parameters");
console.log("");

// Function with destructured parameters
function displayPersonInfo({ name, age, city = "Unknown" }) {
    console.log("────────────────────────────────");
    console.log("   Name:", name);
    console.log("   Age:", age);
    console.log("   City:", city);
    console.log("────────────────────────────────");
}

console.log("💡 Function Definition:");
console.log("   function displayPersonInfo({ name, age, city = 'Unknown' }) {");
console.log("       // Properties automatically extracted!");
console.log("   }");
console.log("");

console.log("Calling with complete object:");
displayPersonInfo({
    name: 'Alice',
    age: 30,
    city: 'New York'
});
console.log("");

console.log("Calling with missing 'city' property:");
displayPersonInfo({
    name: 'Bob',
    age: 35
    // city defaults to "Unknown"
});
console.log("");

console.log("✅ Why Use This?");
console.log("   • No need to write person.name, person.age");
console.log("   • Clearer function signature");
console.log("   • Easy to see required parameters");
console.log("   • Built-in default values");
console.log("   • Common in modern frameworks (React, Vue)");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔗 SECTION 9: NESTED DESTRUCTURING
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔗 9. NESTED DESTRUCTURING");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Destructure deeply nested objects");
console.log("");

const user = {
    id: 1,
    profile: {
        name: 'Alice',
        age: 30,
        address: {
            city: 'New York',
            country: 'USA'
        }
    }
};

console.log("Nested object structure:");
console.log(JSON.stringify(user, null, 2));
console.log("");

// Nested destructuring - extract from multiple levels
const {
    id: userId,
    profile: {
        name: userName,
        age: userAge,
        address: { city: userCity, country: userCountry }
    }
} = user;

console.log("Extracted values from nested structure:");
console.log("   id =", userId, "← From root level");
console.log("   name = '" + userName + "' ← From profile level");
console.log("   age =", userAge, "← From profile level");
console.log("   city = '" + userCity + "' ← From address level");
console.log("   country = '" + userCountry + "' ← From address level");
console.log("");

console.log("💡 Nested Syntax:");
console.log("   const { property: { nestedProperty } } = object");
console.log("");

console.log("⚠️ Warning:");
console.log("   • Deeply nested destructuring can be hard to read");
console.log("   • Throws error if nested property doesn't exist");
console.log("   • Consider optional chaining (?.) for safety");
console.log("   • Keep nesting levels shallow (max 2-3 levels)");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📊 SECTION 10: ARRAY DESTRUCTURING - SKIPPING ELEMENTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📊 10. ARRAY DESTRUCTURING - SKIPPING ELEMENTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Scenario: Skip elements you don't need");
console.log("");

const moreNumbers = [10, 20, 30, 40, 50];

console.log("Original array:", moreNumbers);
console.log("");

// Skip second and fourth elements using empty slots
const [firstNum, , thirdNum, , fifthNum] = moreNumbers;

console.log("Destructured with skips:");
console.log("   firstNum =", firstNum, "← Index 0");
console.log("   (skipped 20)");
console.log("   thirdNum =", thirdNum, "← Index 2");
console.log("   (skipped 40)");
console.log("   fifthNum =", fifthNum, "← Index 4");
console.log("");

console.log("💡 Syntax: Leave empty spaces to skip:");
console.log("   const [a, , c] = [1, 2, 3]");
console.log("   Result: a = 1, c = 3 (2 is skipped)");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🎯 SECTION 11: SUMMARY & BEST PRACTICES
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🎯 11. SUMMARY & BEST PRACTICES");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📋 Destructuring Cheat Sheet:");
console.log("");

console.log("1. Array Basic:");
console.log("   [a, b] = array");
console.log("   Example: [x, y] = [1, 2]");
console.log("");

console.log("2. Array with Rest:");
console.log("   [a, ...rest] = array");
console.log("   Example: [first, ...others] = [1, 2, 3]");
console.log("");

console.log("3. Object Basic:");
console.log("   { a, b } = object");
console.log("   Example: { name, age } = person");
console.log("");

console.log("4. Object Rename:");
console.log("   { a: newName } = object");
console.log("   Example: { name: userName } = person");
console.log("");

console.log("5. Default Values:");
console.log("   { a = default } = object");
console.log("   Example: { city = 'Unknown' } = person");
console.log("");

console.log("6. Function Parameters:");
console.log("   function({ a, b }) { }");
console.log("   Example: function({ name, age }) { }");
console.log("");

console.log("7. Nested:");
console.log("   { a: { b } } = object");
console.log("   Example: { user: { name } } = data");
console.log("");

console.log("8. Swap Values:");
console.log("   [a, b] = [b, a]");
console.log("   Example: [x, y] = [y, x]");
console.log("");

console.log("✅ DO:");
console.log("   ✓ Use for multiple value extraction");
console.log("   ✓ Destructure in function parameters");
console.log("   ✓ Provide default values");
console.log("   ✓ Use for swapping values");
console.log("   ✓ Keep nesting levels shallow");
console.log("");

console.log("❌ DON'T:");
console.log("   ✗ Don't over-nest (max 2-3 levels)");
console.log("   ✗ Don't destructure everything");
console.log("   ✗ Don't use when single value needed");
console.log("   ✗ Don't forget error handling for nested");
console.log("");

console.log("💡 Key Takeaways:");
console.log("   • Array destructuring: Position-based extraction");
console.log("   • Object destructuring: Property name-based");
console.log("   • Rest operator (...) collects remaining elements");
console.log("   • Great for API response handling");
console.log("   • Improves code readability and maintainability");
console.log("   • Common in modern JavaScript frameworks");
console.log("");

console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║           ✅ DESTRUCTURING GUIDE COMPLETE!                   ║");
console.log("║   Master destructuring for cleaner JavaScript code! 🚀       ║");
console.log("╚══════════════════════════════════════════════════════════════╝");