/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                    DOM (DOCUMENT OBJECT MODEL) - GUIDE                       ║
║                     JavaScript DOM Manipulation Tutorial                     ║
╚══════════════════════════════════════════════════════════════════════════════╝

WHAT IS THE DOM?
    The Document Object Model (DOM) is a programming interface for web documents.
    It represents the page as a structured tree of objects that can be manipulated
    with JavaScript.

KEY CONCEPTS:
    • DOM is an Object that represents the web page you see in the browser
    • Provides an API to interact with HTML elements
    • Web browser constructs the DOM when it loads an HTML document
    • Structures all elements in a tree-like representation
    • JavaScript can dynamically change content, structure, and style
    • Platform and language-independent interface
    • Every HTML element is an object with properties and methods

DOM TREE STRUCTURE:
    Document (Root)
    ├── html
    │   ├── head
    │   │   ├── meta
    │   │   ├── title
    │   │   └── style
    │   └── body
    │       ├── h1
    │       ├── div
    │       │   ├── p
    │       │   └── span
    │       └── script

COMMON DOM METHODS:
    • document.getElementById(id)           - Select element by ID
    • document.querySelector(selector)      - Select first matching element
    • document.querySelectorAll(selector)   - Select all matching elements
    • document.getElementsByClassName(name) - Select elements by class name
    • document.getElementsByTagName(name)   - Select elements by tag name
    • element.appendChild(child)            - Add child to element
    • element.removeChild(child)            - Remove child from element
    • element.setAttribute(name, value)     - Set attribute value
    • element.getAttribute(name)            - Get attribute value
    • element.addEventListener(event, fn)   - Attach event listener

COMMON DOM PROPERTIES:
    • element.textContent  - Get/set text content (no HTML)
    • element.innerHTML    - Get/set HTML content (includes tags)
    • element.innerText    - Get/set visible text (respects CSS)
    • element.style        - Access inline CSS styles
    • element.classList    - Manipulate CSS classes
    • element.id           - Get/set element ID
    • element.className    - Get/set class names
    • element.parentNode   - Access parent element
    • element.children     - Access child elements
    • element.nextSibling  - Access next sibling
    • element.previousSibling - Access previous sibling

BEST PRACTICES:
    ✅ Cache DOM references in variables
    ✅ Use querySelector for modern, flexible selection
    ✅ Minimize DOM manipulation for better performance
    ✅ Use event delegation when handling multiple elements
    ✅ Always check if element exists before manipulating
    ✅ Use textContent for text (safer than innerHTML)
    ✅ Keep JavaScript, CSS, and HTML concerns separate
*/

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 1: BASIC DOM ELEMENT SELECTION
// ═══════════════════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🌳 DOM MANIPULATION TUTORIAL - STARTED");
console.log("═══════════════════════════════════════════════════════════════\n");

// Select element by ID (most common and efficient method)
const welcomeMsg = document.getElementById("welcome-msg");

// Log the element to see its properties
console.log("📌 Selected Element:", welcomeMsg);
console.log("📌 Element Type:", typeof welcomeMsg); // object
console.log("📌 Element Node Name:", welcomeMsg.nodeName); // P
console.log("📌 Element Node Type:", welcomeMsg.nodeType); // 1 (Element Node)

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 2: CONTENT MANIPULATION
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("📝 CONTENT MANIPULATION");
console.log("─────────────────────────────────────────────────────────────");

// Dynamic username
const username = "Guest";

// textContent: Sets or gets the text content (no HTML tags)
welcomeMsg.textContent = "Welcome: " + username;
console.log("✅ Welcome message set using textContent");
console.log("📄 Current textContent:", welcomeMsg.textContent);

// Alternative: Using template literals (modern approach)
welcomeMsg.textContent = `Welcome: ${username} 👋`;
console.log("✅ Updated with template literal");

// innerHTML vs textContent vs innerText
console.log("\n📊 Difference between innerHTML, textContent, and innerText:");
console.log("   • textContent: Gets all text (including hidden elements)");
console.log("   • innerText: Gets visible text only (respects CSS)");
console.log("   • innerHTML: Gets HTML markup with tags");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 3: STYLE MANIPULATION
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("🎨 STYLE MANIPULATION");
console.log("─────────────────────────────────────────────────────────────");

// Change body background color
document.body.style.backgroundColor = "#f0f0f0";
console.log("✅ Body background color changed");

// Multiple style changes
document.body.style.padding = "0";
document.body.style.margin = "0";
console.log("✅ Body padding and margin set");

// Style individual elements
if (welcomeMsg) {
    // Note: CSS properties with hyphens become camelCase
    // background-color → backgroundColor
    // font-size → fontSize
    // border-radius → borderRadius
    
    welcomeMsg.style.fontWeight = "bold";
    welcomeMsg.style.textAlign = "center";
    console.log("✅ Welcome message styles applied");
}

console.log("\n💡 TIP: CSS properties with hyphens use camelCase in JavaScript");
console.log("   Example: background-color → backgroundColor");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 4: EXPLORING THE DOCUMENT OBJECT
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("🔍 EXPLORING THE DOCUMENT OBJECT");
console.log("─────────────────────────────────────────────────────────────");

// console.dir() shows the object's properties (better than console.log for objects)
console.dir(document);

// Important document properties
console.log("\n📋 Important Document Properties:");
console.log("   • document.title:", document.title);
console.log("   • document.URL:", document.URL);
console.log("   • document.domain:", document.domain);
console.log("   • document.doctype:", document.doctype);
console.log("   • document.head:", document.head.nodeName);
console.log("   • document.body:", document.body.nodeName);
console.log("   • document.characterSet:", document.characterSet);
console.log("   • document.contentType:", document.contentType);

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 5: ADVANCED DOM SELECTION METHODS
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("🎯 DOM SELECTION METHODS");
console.log("─────────────────────────────────────────────────────────────");

// Method 1: getElementById() - Most efficient for single elements
console.log("\n1️⃣ getElementById() - Select by ID:");
const elementById = document.getElementById("welcome-msg");
console.log("   Result:", elementById ? "✅ Found" : "❌ Not found");

// Method 2: querySelector() - Uses CSS selectors (modern approach)
console.log("\n2️⃣ querySelector() - Select first match:");
const elementByQuery = document.querySelector("#welcome-msg");
const firstParagraph = document.querySelector("p");
const firstClass = document.querySelector(".intro");
console.log("   By ID:", elementByQuery ? "✅ Found" : "❌ Not found");
console.log("   First <p>:", firstParagraph ? "✅ Found" : "❌ Not found");
console.log("   First .intro:", firstClass ? "✅ Found" : "❌ Not found");

// Method 3: querySelectorAll() - Select all matching elements
console.log("\n3️⃣ querySelectorAll() - Select all matches:");
const allParagraphs = document.querySelectorAll("p");
const allDivs = document.querySelectorAll("div");
console.log("   Total <p> elements:", allParagraphs.length);
console.log("   Total <div> elements:", allDivs.length);

// Method 4: getElementsByClassName() - Returns HTMLCollection (live)
console.log("\n4️⃣ getElementsByClassName() - Select by class:");
const introElements = document.getElementsByClassName("intro");
console.log("   Elements with 'intro' class:", introElements.length);

// Method 5: getElementsByTagName() - Returns HTMLCollection (live)
console.log("\n5️⃣ getElementsByTagName() - Select by tag:");
const allH2Elements = document.getElementsByTagName("h2");
console.log("   Total <h2> elements:", allH2Elements.length);

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 6: DOM TRAVERSAL
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("🔗 DOM TRAVERSAL - Navigating the DOM Tree");
console.log("─────────────────────────────────────────────────────────────");

if (welcomeMsg) {
    console.log("\n📍 Traversing from #welcome-msg element:");
    console.log("   • Parent Node:", welcomeMsg.parentNode?.nodeName);
    console.log("   • Parent Element:", welcomeMsg.parentElement?.nodeName);
    console.log("   • Next Sibling:", welcomeMsg.nextSibling?.nodeName || "Text/None");
    console.log("   • Next Element Sibling:", welcomeMsg.nextElementSibling?.nodeName || "None");
    console.log("   • Previous Sibling:", welcomeMsg.previousSibling?.nodeName || "Text/None");
    console.log("   • Previous Element Sibling:", welcomeMsg.previousElementSibling?.nodeName || "None");
    console.log("   • Children Count:", welcomeMsg.children.length);
    console.log("   • Child Nodes Count:", welcomeMsg.childNodes.length);
}

console.log("\n💡 NOTE: Use 'Element' versions (e.g., nextElementSibling) to skip text nodes");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 7: ELEMENT PROPERTIES AND ATTRIBUTES
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("⚙️ ELEMENT PROPERTIES AND ATTRIBUTES");
console.log("─────────────────────────────────────────────────────────────");

if (welcomeMsg) {
    console.log("\n📋 Element Properties:");
    console.log("   • id:", welcomeMsg.id);
    console.log("   • className:", welcomeMsg.className);
    console.log("   • tagName:", welcomeMsg.tagName);
    console.log("   • nodeName:", welcomeMsg.nodeName);
    console.log("   • nodeType:", welcomeMsg.nodeType);
    console.log("   • textContent length:", welcomeMsg.textContent.length);
    
    // Setting attributes
    welcomeMsg.setAttribute("data-user", username);
    welcomeMsg.setAttribute("data-timestamp", new Date().toISOString());
    console.log("\n✅ Custom attributes set:");
    console.log("   • data-user:", welcomeMsg.getAttribute("data-user"));
    console.log("   • data-timestamp:", welcomeMsg.getAttribute("data-timestamp"));
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 8: PRACTICAL EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("✨ PRACTICAL EXAMPLES");
console.log("─────────────────────────────────────────────────────────────");

// Example 1: Counting elements
const totalElements = document.querySelectorAll("*").length;
const totalParagraphs = document.querySelectorAll("p").length;
const totalHeadings = document.querySelectorAll("h1, h2, h3, h4, h5, h6").length;

console.log("\n📊 Page Statistics:");
console.log("   • Total Elements:", totalElements);
console.log("   • Total Paragraphs:", totalParagraphs);
console.log("   • Total Headings:", totalHeadings);
console.log("   • Total Links:", document.querySelectorAll("a").length);
console.log("   • Total Images:", document.querySelectorAll("img").length);

// Example 2: Checking element existence before manipulation
console.log("\n✅ Safe DOM Manipulation:");
const safeElement = document.getElementById("welcome-msg");
if (safeElement) {
    console.log("   Element found - Safe to manipulate");
    // safeElement.style.color = "blue"; // Uncomment to apply
} else {
    console.log("   Element not found - Skipping manipulation");
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 9: PERFORMANCE TIPS
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("⚡ PERFORMANCE TIPS");
console.log("─────────────────────────────────────────────────────────────");

console.log("\n💡 Best Practices:");
console.log("   ✅ Cache DOM references (store in variables)");
console.log("   ✅ Use querySelector() for flexible selection");
console.log("   ✅ Minimize DOM queries (don't repeat selections)");
console.log("   ✅ Batch style changes together");
console.log("   ✅ Use DocumentFragment for multiple insertions");
console.log("   ✅ Use event delegation for multiple elements");
console.log("   ✅ Check element existence before manipulation");

// Example: Good vs Bad practice
console.log("\n❌ BAD - Querying multiple times:");
console.log("   document.getElementById('msg').textContent = 'Hi';");
console.log("   document.getElementById('msg').style.color = 'red';");
console.log("   document.getElementById('msg').style.fontSize = '20px';");

console.log("\n✅ GOOD - Cache the reference:");
console.log("   const msg = document.getElementById('msg');");
console.log("   msg.textContent = 'Hi';");
console.log("   msg.style.color = 'red';");
console.log("   msg.style.fontSize = '20px';");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 10: SUMMARY
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n═══════════════════════════════════════════════════════════════");
console.log("📚 KEY TAKEAWAYS");
console.log("═══════════════════════════════════════════════════════════════");

console.log("\n✨ What you learned:");
console.log("   1. DOM is an object representing the web page");
console.log("   2. HTML elements are objects with properties and methods");
console.log("   3. JavaScript can dynamically change content and style");
console.log("   4. Multiple methods exist for selecting elements");
console.log("   5. DOM traversal allows navigation between elements");
console.log("   6. Performance matters - cache references and batch changes");
console.log("   7. Always check element existence before manipulation");

console.log("\n🎯 Next Steps:");
console.log("   • Learn about Event Listeners (addEventListener)");
console.log("   • Practice creating and removing elements");
console.log("   • Explore classList for class manipulation");
console.log("   • Study event delegation and bubbling");
console.log("   • Build interactive projects using DOM");

console.log("\n═══════════════════════════════════════════════════════════════");
console.log("🌳 DOM MANIPULATION TUTORIAL - COMPLETED");
console.log("═══════════════════════════════════════════════════════════════\n");

// ═══════════════════════════════════════════════════════════════════════════
// OPTIONAL: Uncomment to test additional features
// ═══════════════════════════════════════════════════════════════════════════

// Change welcome message color
// document.getElementById("welcome-msg").style.color = "blue";

// Add click event to welcome message
// welcomeMsg.addEventListener("click", () => {
//     alert("Welcome message clicked!");
// });