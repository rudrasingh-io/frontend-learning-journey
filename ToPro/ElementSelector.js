/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                    ELEMENT SELECTORS - JAVASCRIPT FILE                       ║
║              Complete Guide with Examples and Demonstrations                 ║
╚══════════════════════════════════════════════════════════════════════════════╝

ELEMENT SELECTORS:
    Methods used to target and manipulate HTML elements from the DOM.
    They allow you to select one or multiple HTML elements for manipulation.

5 MAIN SELECTOR METHODS:

1. document.getElementById()
   - Returns: ELEMENT or NULL
   - Selects: Single element by ID attribute
   - Fastest selection method
   - ID must be unique in HTML

2. document.getElementsByClassName()
   - Returns: HTML COLLECTION (live, array-like)
   - Selects: All elements with specified class
   - Need Array.from() for forEach()
   - Auto-updates when DOM changes

3. document.getElementsByTagName()
   - Returns: HTML COLLECTION (live, array-like)
   - Selects: All elements with specified tag name
   - Need Array.from() for forEach()
   - Useful for selecting all of one type

4. document.querySelector()
   - Returns: FIRST MATCHING ELEMENT or NULL
   - Selects: By CSS selector (most flexible)
   - Modern and recommended approach
   - Works with any valid CSS selector

5. document.querySelectorAll()
   - Returns: NODELIST (static, array-like)
   - Selects: All matching elements by CSS selector
   - Has forEach() method built-in
   - Snapshot at time of query

IMPORTANT CONCEPTS:

HTML Collection vs NodeList:
┌─────────────────┬──────────────────┬──────────────────┐
│    Feature      │  HTML Collection │    NodeList      │
├─────────────────┼──────────────────┼──────────────────┤
│ Live/Static     │ LIVE (updates)   │ STATIC (snapshot)│
│ forEach()       │ ❌ No            │ ✅ Yes           │
│ Array methods   │ Need Array.from()│ Some built-in    │
│ Performance     │ Slightly faster  │ Slightly slower  │
│ Flexibility     │ Limited          │ High (CSS)       │
└─────────────────┴──────────────────┴──────────────────┘
*/


// ═══════════════════════════════════════════════════════════════════════════
// CONSOLE HEADER
// ═══════════════════════════════════════════════════════════════════════════

console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
console.log("%c ELEMENT SELECTORS - COMPREHENSIVE GUIDE", "color: #667eea; font-size: 18px; font-weight: bold;");
console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");


// ═══════════════════════════════════════════════════════════════════════════
// METHOD 1: getElementById()
// Selects a SINGLE element by its ID attribute
// Returns: Element object or null
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c1️⃣ METHOD: getElementById()", "color: #764ba2; font-size: 16px; font-weight: bold;");

/**
 * getElementById() - Fastest selection method
 * 
 * SYNTAX: document.getElementById(id)
 * RETURNS: Element or null
 * SPEED: Fastest (optimized by browsers)
 * 
 * USE WHEN:
 * - Selecting single element with unique ID
 * - Need best performance
 * - ID is already known
 */

const myHeading = document.getElementById("my-heading");

if (myHeading) {
    // Change styles using DOM manipulation
    myHeading.style.backgroundColor = "yellow";
    myHeading.style.textAlign = "center";
    
    console.log("%c✅ Element found by ID:", "color: #28a745; font-weight: bold;");
    console.log("  • Element:", myHeading);
    console.log("  • Tag Name:", myHeading.tagName);
    console.log("  • ID:", myHeading.id);
    console.log("  • Text Content:", myHeading.textContent);
    console.log("  • Type:", typeof myHeading);
} else {
    console.log("%c❌ Element with ID 'my-heading' not found", "color: #dc3545;");
}

console.log("\n%c📝 Code Example:", "color: #667eea;");
console.log(`const element = document.getElementById("my-heading");
element.style.backgroundColor = "yellow";`);


// ═══════════════════════════════════════════════════════════════════════════
// METHOD 2: getElementsByClassName()
// Selects ALL elements with specified class name
// Returns: HTML Collection (live, array-like)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c2️⃣ METHOD: getElementsByClassName()", "color: #764ba2; font-size: 16px; font-weight: bold;");

/**
 * getElementsByClassName() - Returns HTML Collection
 * 
 * SYNTAX: document.getElementsByClassName(className)
 * RETURNS: HTML Collection (live)
 * LIVE: Yes - updates automatically when DOM changes
 * 
 * IMPORTANT:
 * - Returns array-like object (not true array)
 * - Need Array.from() to use array methods
 * - Access elements by index: items[0], items[1]
 * - Has length property
 */

const fruits = document.getElementsByClassName("fruits");

console.log("%c📦 HTML Collection Properties:", "color: #667eea; font-weight: bold;");
console.log("  • Type:", fruits.constructor.name);
console.log("  • Length:", fruits.length);
console.log("  • Is Array?", Array.isArray(fruits)); // false
console.log("  • Has forEach?", typeof fruits.forEach); // undefined
console.log("  • Full Collection:", fruits);

// Attempting to access .value property (doesn't exist on HTML Collection)
const fruitsValue = document.getElementsByClassName("fruits").value;
console.log("  • .value property:", fruitsValue); // undefined - HTML Collection doesn't have .value

// ═══════════════════════════════════════════════════════════════════════════
// ITERATING OVER HTML COLLECTION - Multiple Methods
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c🔄 Iteration Methods:", "color: #667eea; font-weight: bold;");

// Method 1: Traditional for loop
console.log("%c  Method 1: Traditional for loop", "color: #28a745;");
for (let i = 0; i < fruits.length; i++) {
    console.log(`    Fruit ${i + 1}:`, fruits[i].textContent);
}

// Method 2: for...of loop (requires Array.from or spread operator)
console.log("%c  Method 2: for...of with Array.from()", "color: #28a745;");
for (const fruit of Array.from(fruits)) {
    console.log("    Fruit:", fruit.textContent);
}

// Method 3: forEach with Array.from()
console.log("%c  Method 3: forEach() with Array.from()", "color: #28a745;");
Array.from(fruits).forEach((fruit, index) => {
    console.log(`    Fruit ${index + 1}:`, fruit.textContent);
});

// Method 4: Spread operator with forEach
console.log("%c  Method 4: Spread operator [...items]", "color: #28a745;");
[...fruits].forEach((fruit, index) => {
    console.log(`    Fruit ${index + 1}:`, fruit.textContent);
});

// ═══════════════════════════════════════════════════════════════════════════
// Accessing Individual Elements by Index
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c📍 Accessing by Index:", "color: #667eea; font-weight: bold;");
if (fruits.length > 0) {
    console.log("  • First fruit:", fruits[0].textContent);
    console.log("  • Second fruit:", fruits[1]?.textContent || "N/A");
    console.log("  • Last fruit:", fruits[fruits.length - 1].textContent);
}

console.log("\n%c📝 Code Example:", "color: #667eea;");
console.log(`const items = document.getElementsByClassName("fruits");
Array.from(items).forEach(item => {
    item.style.color = "blue";
});`);


// ═══════════════════════════════════════════════════════════════════════════
// METHOD 3: getElementsByTagName()
// Selects ALL elements with specified tag name
// Returns: HTML Collection (live, array-like)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c3️⃣ METHOD: getElementsByTagName()", "color: #764ba2; font-size: 16px; font-weight: bold;");

/**
 * getElementsByTagName() - Select by HTML tag
 * 
 * SYNTAX: document.getElementsByTagName(tagName)
 * RETURNS: HTML Collection (live)
 * 
 * USE CASES:
 * - Select all paragraphs, divs, list items, etc.
 * - Apply uniform styling to all elements of one type
 * - Get count of specific element types
 */

const paragraphs = document.getElementsByTagName("p");
const allListItems = document.getElementsByTagName("li");
const allH4Elements = document.getElementsByTagName("h4");

console.log("%c📊 Elements Count:", "color: #667eea; font-weight: bold;");
console.log("  • Paragraphs (<p>):", paragraphs.length);
console.log("  • List Items (<li>):", allListItems.length);
console.log("  • H4 Headings (<h4>):", allH4Elements.length);

console.log("\n%c📋 Paragraph Elements:", "color: #667eea; font-weight: bold;");
Array.from(paragraphs).forEach((paragraph, index) => {
    console.log(`  Paragraph ${index + 1}:`, paragraph.textContent.substring(0, 50) + "...");
});

console.log("\n%c📝 Code Example:", "color: #667eea;");
console.log(`const paragraphs = document.getElementsByTagName("p");
Array.from(paragraphs).forEach(p => {
    p.style.fontSize = "18px";
});`);


// ═══════════════════════════════════════════════════════════════════════════
// METHOD 4: querySelector()
// Selects FIRST element matching CSS selector
// Returns: Element or null
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c4️⃣ METHOD: querySelector()", "color: #764ba2; font-size: 16px; font-weight: bold;");

/**
 * querySelector() - Most flexible selector
 * 
 * SYNTAX: document.querySelector(cssSelector)
 * RETURNS: First matching element or null
 * FLEXIBLE: Accepts any valid CSS selector
 * 
 * ADVANTAGES:
 * - Use any CSS selector
 * - Clean, modern syntax
 * - Industry recommended
 * - Works with complex selectors
 */

console.log("%c🎯 Various Selector Examples:", "color: #667eea; font-weight: bold;");

// By class (returns first match)
const firstFruit = document.querySelector(".fruits");
console.log("  • By class (.fruits):", firstFruit?.textContent || "Not found");

// By ID
const headingById = document.querySelector("#my-heading");
console.log("  • By ID (#my-heading):", headingById?.textContent || "Not found");

// By tag
const firstH4 = document.querySelector("h4");
console.log("  • By tag (h4):", firstH4?.textContent || "Not found");

// By descendant selector
const firstLiInUl = document.querySelector("ul li");
console.log("  • Descendant (ul li):", firstLiInUl?.textContent || "Not found");

// By child selector
const directChildLi = document.querySelector("ul > li");
console.log("  • Direct child (ul > li):", directChildLi?.textContent || "Not found");

// By pseudo-selector
const firstChild = document.querySelector("ul li:first-child");
const lastChild = document.querySelector("ul li:last-child");
console.log("  • First child:", firstChild?.textContent || "Not found");
console.log("  • Last child:", lastChild?.textContent || "Not found");

// By attribute selector
const elementWithId = document.querySelector("[id='my-heading']");
console.log("  • Attribute selector:", elementWithId?.textContent || "Not found");

console.log("\n%c✨ querySelector Flexibility:", "color: #667eea; font-weight: bold;");
console.log("  Can use ANY valid CSS selector:");
console.log("  • Classes: .className");
console.log("  • IDs: #idName");
console.log("  • Tags: tagName");
console.log("  • Attributes: [attribute='value']");
console.log("  • Pseudo-selectors: :first-child, :last-child, :nth-child()");
console.log("  • Combinators: >, +, ~, (space)");
console.log("  • Multiple: selector1, selector2");

console.log("\n%c📝 Code Example:", "color: #667eea;");
console.log(`const firstFruit = document.querySelector(".fruits");
const firstLi = document.querySelector("ul li:first-child");`);


// ═══════════════════════════════════════════════════════════════════════════
// METHOD 5: querySelectorAll()
// Selects ALL elements matching CSS selector
// Returns: NodeList (static, array-like)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c5️⃣ METHOD: querySelectorAll()", "color: #764ba2; font-size: 16px; font-weight: bold;");

/**
 * querySelectorAll() - Returns NodeList
 * 
 * SYNTAX: document.querySelectorAll(cssSelector)
 * RETURNS: NodeList (static, array-like)
 * STATIC: Snapshot at time of query (doesn't auto-update)
 * 
 * ADVANTAGES:
 * - Has forEach() method built-in
 * - Accepts any CSS selector
 * - Modern and recommended
 * - Easy to work with
 */

const allFruits = document.querySelectorAll(".fruits");
const allListItems2 = document.querySelectorAll("li");
const allH4s = document.querySelectorAll("h4");

console.log("%c📦 NodeList Properties:", "color: #667eea; font-weight: bold;");
console.log("  • Type:", allFruits.constructor.name);
console.log("  • Length:", allFruits.length);
console.log("  • Is Array?", Array.isArray(allFruits)); // false
console.log("  • Has forEach?", typeof allFruits.forEach); // function ✅
console.log("  • Full NodeList:", allFruits);

// ═══════════════════════════════════════════════════════════════════════════
// ITERATING OVER NODELIST - Has forEach() built-in!
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c🔄 NodeList Iteration (has forEach!):", "color: #667eea; font-weight: bold;");

// Can use forEach directly (no Array.from needed!)
allFruits.forEach((fruit, index) => {
    console.log(`  Fruit ${index + 1}:`, fruit.textContent);
});

console.log("\n%c📊 Query Examples:", "color: #667eea; font-weight: bold;");

// Select all fruits
console.log("  • All .fruits elements:", allFruits.length);

// Select all li elements
console.log("  • All <li> elements:", allListItems2.length);

// Select all h4 elements
console.log("  • All <h4> elements:", allH4s.length);

// Complex selector: all li elements inside ul
const vegetableItems = document.querySelectorAll("ul li");
console.log("  • All <ul> <li> elements:", vegetableItems.length);

// Select by multiple classes/selectors
const multipleSelector = document.querySelectorAll(".fruits, .vegetable-section");
console.log("  • Multiple selectors:", multipleSelector.length);

console.log("\n%c📝 Code Example:", "color: #667eea;");
console.log(`const allFruits = document.querySelectorAll(".fruits");
allFruits.forEach(fruit => {
    fruit.style.border = "2px solid purple";
});`);


// ═══════════════════════════════════════════════════════════════════════════
// PRACTICAL EXAMPLES & COMPARISONS
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c⚖️ HTML COLLECTION vs NODELIST", "color: #764ba2; font-size: 16px; font-weight: bold;");

const htmlCollection = document.getElementsByClassName("fruits");
const nodeList = document.querySelectorAll(".fruits");

console.log("\n%cHTML Collection:", "color: #667eea; font-weight: bold;");
console.log("  • Type:", htmlCollection.constructor.name);
console.log("  • Live:", "Yes (auto-updates)");
console.log("  • forEach:", typeof htmlCollection.forEach); // undefined
console.log("  • Need Array.from:", "Yes");

console.log("\n%cNodeList:", "color: #667eea; font-weight: bold;");
console.log("  • Type:", nodeList.constructor.name);
console.log("  • Live:", "No (static snapshot)");
console.log("  • forEach:", typeof nodeList.forEach); // function
console.log("  • Need Array.from:", "No");


// ═══════════════════════════════════════════════════════════════════════════
// COMMON MISTAKES & SOLUTIONS
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c⚠️ COMMON MISTAKES", "color: #ffc107; font-size: 16px; font-weight: bold;");

console.log("\n%c❌ Mistake 1: Forgetting Array.from() with HTML Collection", "color: #dc3545;");
console.log("// fruits.forEach() → Error: forEach is not a function");
console.log("✅ Solution: Array.from(fruits).forEach()");

console.log("\n%c❌ Mistake 2: Not checking if element exists", "color: #dc3545;");
console.log("// element.style.color → Error if element is null");
console.log("✅ Solution: if (element) { element.style.color = 'red'; }");

console.log("\n%c❌ Mistake 3: Using # or . with getElementById/ClassName", "color: #dc3545;");
console.log("// getElementById('#myId') → Wrong!");
console.log("✅ Solution: getElementById('myId') - no # needed");

console.log("\n%c❌ Mistake 4: Treating collections as arrays", "color: #dc3545;");
console.log("// items.map() → Error: map is not a function");
console.log("✅ Solution: Array.from(items).map() or [...items].map()");


// ═══════════════════════════════════════════════════════════════════════════
// BEST PRACTICES
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c✅ BEST PRACTICES", "color: #28a745; font-size: 16px; font-weight: bold;");

console.log(`
%c📋 Recommendations:

1. Use querySelector/querySelectorAll for most cases
   → Most flexible, modern syntax, easy to use

2. Use getElementById for single elements when performance matters
   → Fastest method, optimized by browsers

3. Always check if element exists before manipulating
   → if (element) { ... } prevents errors

4. Cache your selections in variables
   → Don't query the DOM repeatedly

5. Use const for element references
   → Element references shouldn't be reassigned

6. Prefer specific selectors
   → More specific = better performance

7. Use meaningful variable names
   → Makes code self-documenting

8. Convert HTML Collection to Array when needed
   → Array.from() or spread operator [...]
`, "color: #555;");


// ═══════════════════════════════════════════════════════════════════════════
// PERFORMANCE COMPARISON
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n%c⚡ PERFORMANCE NOTES", "color: #764ba2; font-size: 16px; font-weight: bold;");

console.log(`
%cSpeed Ranking (Fastest to Slowest):
1. 🥇 getElementById()           - Fastest
2. 🥈 getElementsByClassName()   - Fast
3. 🥈 getElementsByTagName()     - Fast
4. 🥉 querySelector()            - Good
5. 🥉 querySelectorAll()         - Good

%cWhen to Use What:
• Need ONE element by ID     → getElementById()
• Need MANY by class/tag      → getElementsByClassName/TagName()
• Need FLEXIBILITY            → querySelector/All()
• Need COMPLEX selectors      → querySelector/All()
• Modern codebase             → querySelector/All()
`, "color: #667eea; font-weight: bold;", "color: #667eea; font-weight: bold;");


// ═══════════════════════════════════════════════════════════════════════════
// SUMMARY
// ═══════════════════════════════════════════════════════════════════════════

setTimeout(() => {
    console.log("\n%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
    console.log("%c 📚 ELEMENT SELECTORS SUMMARY", "color: #667eea; font-size: 18px; font-weight: bold;");
    console.log("%c═══════════════════════════════════════════════════════", "color: #667eea; font-weight: bold;");
    
    console.log(`
%c5 Selector Methods Mastered:

✅ getElementById()           → Single element by ID
✅ getElementsByClassName()   → HTML Collection by class
✅ getElementsByTagName()     → HTML Collection by tag
✅ querySelector()            → First match by CSS selector
✅ querySelectorAll()         → All matches by CSS selector

%cKey Differences Understood:

• HTML Collection = LIVE, needs Array.from()
• NodeList = STATIC, has forEach() built-in
• querySelector = Most flexible
• getElementById = Fastest

%cReady for Next Steps:

→ DOM Manipulation (changing content, styles)
→ Event Listeners (click, hover, etc.)
→ Creating & Removing Elements
→ Building Interactive Applications
    `, "color: #28a745;", "color: #667eea;", "color: #764ba2;");
    
    console.log("%c═══════════════════════════════════════════════════════\n", "color: #667eea; font-weight: bold;");
}, 1000);

