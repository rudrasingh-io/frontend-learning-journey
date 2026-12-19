/*
╔══════════════════════════════════════════════════════════════════════════════╗
║                    DOM NAVIGATION - COMPREHENSIVE GUIDE                      ║
║                   Traversing the HTML Document Tree                          ║
╚══════════════════════════════════════════════════════════════════════════════╝

WHAT IS DOM NAVIGATION?
    DOM Navigation is the process of moving through the hierarchical structure
    of an HTML document using JavaScript. It's like navigating a family tree,
    where you can move to parents, children, and siblings.

KEY CONCEPTS:
    🌲 DOM Tree Structure - HTML elements form a tree-like hierarchy
    ⬆️ Parent Navigation - Moving up the tree
    ⬇️ Child Navigation - Moving down the tree
    ↔️ Sibling Navigation - Moving sideways at the same level

NAVIGATION PROPERTIES:

    ⬆️ GOING UP (To Parent):
       • parentElement        - Returns parent element (Element node only)
       • parentNode          - Returns parent node (can be any node type)

    ⬇️ GOING DOWN (To Children):
       • children            - HTMLCollection of child elements (live)
       • childNodes          - NodeList of all child nodes (includes text)
       • firstElementChild   - First child element
       • lastElementChild    - Last child element
       • firstChild          - First child node (includes text)
       • lastChild           - Last child node (includes text)

    ↔️ GOING SIDEWAYS (To Siblings):
       • nextElementSibling     - Next sibling element
       • previousElementSibling - Previous sibling element
       • nextSibling           - Next sibling node (includes text)
       • previousSibling       - Previous sibling node (includes text)

WHY USE DOM NAVIGATION?
    ✅ Access related elements without specific IDs or classes
    ✅ Build dynamic, context-aware functionality
    ✅ Create flexible, maintainable code
    ✅ Traverse complex document structures efficiently
    ✅ Implement hierarchical relationships

BEST PRACTICES:
    ✅ Use "Element" versions to skip text nodes
    ✅ Always check for null before accessing properties
    ✅ Cache navigated elements in variables
    ✅ Use console.dir() to inspect element relationships
    ✅ Chain navigation for complex traversals
*/

// ═══════════════════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🧭 DOM NAVIGATION TUTORIAL - STARTED");
console.log("═══════════════════════════════════════════════════════════════\n");

// Target element for our demonstrations
const element = document.getElementById("desserts");

// Log initial element information
console.log("📍 Target Element: #desserts");
console.log("   Tag Name:", element.tagName);
console.log("   ID:", element.id);
console.log("   Children Count:", element.children.length);
console.log("   Parent:", element.parentElement.nodeName);

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 1: FIRST ELEMENT CHILD (⬇️ Going Down)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("⬇️ SECTION 1: firstElementChild - Accessing First Child");
console.log("─────────────────────────────────────────────────────────────");

const firstChild = element.firstElementChild;

console.log("\n📌 Navigation: element.firstElementChild");
console.log("   Result:", firstChild ? firstChild.textContent : "null");
console.log("   Element Type:", firstChild ? firstChild.tagName : "N/A");
console.log("   Class Name:", firstChild ? firstChild.className : "N/A");

// Apply styling to first child
if (firstChild) {
    firstChild.style.backgroundColor = "yellow";
    console.log("✅ Applied yellow background to first child");
}

// Additional demonstration: Apply to all lists
console.log("\n🔄 Applying light blue to first element of each list...");
const ulElements = document.getElementsByTagName("ul");
console.log(`   Found ${ulElements.length} <ul> elements`);

for (let ul of ulElements) {
    if (ul.firstElementChild) {
        ul.firstElementChild.style.backgroundColor = "lightblue";
        console.log(`   ✓ Styled first child of #${ul.id}`);
    }
}

console.log("\n💡 TIP: firstElementChild skips text nodes, unlike firstChild");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 2: LAST ELEMENT CHILD (⬇️ Going Down)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("⬇️ SECTION 2: lastElementChild - Accessing Last Child");
console.log("─────────────────────────────────────────────────────────────");

const lastChild = element.lastElementChild;

console.log("\n📌 Navigation: element.lastElementChild");
console.log("   Result:", lastChild ? lastChild.textContent : "null");
console.log("   Element Type:", lastChild ? lastChild.tagName : "N/A");
console.log("   Position: Last child of", element.children.length, "children");

// Apply styling to last child
if (lastChild) {
    lastChild.style.backgroundColor = "lightgreen";
    console.log("✅ Applied light green background to last child");
}

console.log("\n💡 TIP: Use lastElementChild to quickly access the final element");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 3: NEXT ELEMENT SIBLING (↔️ Going Sideways)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("↔️ SECTION 3: nextElementSibling - Accessing Next Sibling");
console.log("─────────────────────────────────────────────────────────────");

const nextSibling = firstChild ? firstChild.nextElementSibling : null;

console.log("\n📌 Navigation: firstChild.nextElementSibling");
console.log("   Starting from:", firstChild ? firstChild.textContent : "N/A");
console.log("   Next Sibling:", nextSibling ? nextSibling.textContent : "null");
console.log("   Relationship: Same parent, next in order");

// Apply styling to next sibling
if (nextSibling) {
    nextSibling.style.backgroundColor = "orange";
    console.log("✅ Applied orange background to next sibling");
}

console.log("\n💡 TIP: nextElementSibling moves horizontally through children");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 4: PREVIOUS ELEMENT SIBLING (↔️ Going Sideways)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("↔️ SECTION 4: previousElementSibling - Accessing Previous Sibling");
console.log("─────────────────────────────────────────────────────────────");

const previousSibling = nextSibling ? nextSibling.previousElementSibling : null;

console.log("\n📌 Navigation: nextSibling.previousElementSibling");
console.log("   Starting from:", nextSibling ? nextSibling.textContent : "N/A");
console.log("   Previous Sibling:", previousSibling ? previousSibling.textContent : "null");
console.log("   Relationship: Goes back to the element before current");

// Apply styling to previous sibling
if (previousSibling) {
    previousSibling.style.backgroundColor = "pink";
    console.log("✅ Applied pink background to previous sibling");
}

console.log("\n💡 TIP: You can navigate back and forth between siblings");
console.log("   Example: element.nextElementSibling.previousElementSibling === element");
console.log("   Result:", nextSibling && previousSibling === firstChild);

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 5: PARENT ELEMENT (⬆️ Going Up)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("⬆️ SECTION 5: parentElement - Accessing Parent");
console.log("─────────────────────────────────────────────────────────────");

const parent = element.parentElement;

console.log("\n📌 Navigation: element.parentElement");
console.log("   Starting from: #" + element.id);
console.log("   Parent Element:", parent ? parent.tagName : "null");
console.log("   Parent Classes:", parent ? parent.className : "N/A");
console.log("   Relationship: Container of current element");

// Apply styling to parent
if (parent) {
    parent.style.border = "2px solid red";
    console.log("✅ Applied red border to parent element");
}

console.log("\n💡 TIP: parentElement is useful for accessing container styles");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 6: CHILDREN COLLECTION (⬇️ Going Down - Multiple)
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("⬇️ SECTION 6: children - Accessing All Children");
console.log("─────────────────────────────────────────────────────────────");

const children = element.children;

console.log("\n📌 Navigation: element.children");
console.log("   Type:", children.constructor.name); // HTMLCollection
console.log("   Length:", children.length);
console.log("   Is Live Collection:", true);

console.log("\n📋 Iterating through all children:");
for (let i = 0; i < children.length; i++) {
    const child = children[i];
    console.log(`   [${i}] ${child.tagName}.${child.className} - "${child.textContent}"`);
}

// Apply comprehensive styling to all children
console.log("\n🎨 Applying styles and interactivity to all children...");

for (let child of children) {
    // Visual styling
    child.style.fontWeight = "bold";
    child.style.margin = "5px 0";
    child.style.padding = "5px";
    child.style.border = "1px solid gray";
    child.style.borderRadius = "5px";
    child.style.backgroundColor = "#f9f9f9";
    child.style.boxShadow = "2px 2px 5px rgba(0,0,0,0.1)";
    child.style.transition = "background-color 0.3s ease";
    child.style.cursor = "pointer";
    
    // Hover interactivity
    child.addEventListener("mouseover", function() {
        this.style.backgroundColor = "#e0e0e0";
    });
    
    child.addEventListener("mouseout", function() {
        this.style.backgroundColor = "#f9f9f9";
    });
    
    // Click interactivity
    child.addEventListener("click", function() {
        alert(`🎉 You clicked on: ${this.textContent}`);
    });
}

console.log("✅ Applied styles and event listeners to all children");
console.log("   • Hover effects added");
console.log("   • Click handlers added");
console.log("   • Visual styling applied");

console.log("\n💡 TIP: children returns only element nodes, not text nodes");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 7: PRACTICAL NAVIGATION EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("🔗 SECTION 7: Practical Navigation Examples");
console.log("─────────────────────────────────────────────────────────────");

// Example 1: Chaining navigation
console.log("\n1️⃣ Chaining Navigation:");
const chainedElement = element.firstElementChild?.nextElementSibling;
console.log("   element.firstElementChild.nextElementSibling =", 
            chainedElement ? chainedElement.textContent : "null");

// Example 2: Getting all siblings
console.log("\n2️⃣ Getting All Siblings:");
if (firstChild) {
    const siblings = [];
    let current = firstChild.nextElementSibling;
    while (current) {
        siblings.push(current.textContent);
        current = current.nextElementSibling;
    }
    console.log("   Siblings of first child:", siblings.join(", "));
}

// Example 3: Parent-child relationship verification
console.log("\n3️⃣ Verifying Parent-Child Relationships:");
console.log("   firstChild.parentElement === element:", 
            firstChild && firstChild.parentElement === element);
console.log("   element.contains(firstChild):", 
            firstChild && element.contains(firstChild));

// Example 4: Counting element depth
console.log("\n4️⃣ Calculating Element Depth (distance from body):");
let depth = 0;
let current = element;
while (current && current !== document.body) {
    depth++;
    current = current.parentElement;
}
console.log("   Depth of #desserts from <body>:", depth);

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 8: COMPARISON TABLE
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("📊 SECTION 8: Element vs Node Properties Comparison");
console.log("─────────────────────────────────────────────────────────────");

console.log("\n╔═══════════════════════════╦═══════════════════════════════╗");
console.log("║ Element Properties        ║ Node Properties               ║");
console.log("╠═══════════════════════════╬═══════════════════════════════╣");
console.log("║ firstElementChild         ║ firstChild (includes text)    ║");
console.log("║ lastElementChild          ║ lastChild (includes text)     ║");
console.log("║ nextElementSibling        ║ nextSibling (includes text)   ║");
console.log("║ previousElementSibling    ║ previousSibling (includes text)║");
console.log("║ children (HTMLCollection) ║ childNodes (NodeList)         ║");
console.log("║ parentElement             ║ parentNode                    ║");
console.log("╚═══════════════════════════╩═══════════════════════════════╝");

console.log("\n✅ RECOMMENDATION: Use 'Element' versions to avoid text nodes");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 9: NAVIGATION SAFETY CHECKS
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("🛡️ SECTION 9: Safe Navigation Practices");
console.log("─────────────────────────────────────────────────────────────");

console.log("\n✅ Always check for null before navigating:");
console.log(`
// BAD - Can cause errors:
element.firstElementChild.style.color = 'red';

// GOOD - Safe navigation:
if (element.firstElementChild) {
    element.firstElementChild.style.color = 'red';
}

// MODERN - Optional chaining:
element.firstElementChild?.style?.color = 'red';
`);

// Demonstrate safe navigation
const safeNav = element.firstElementChild?.nextElementSibling?.nextElementSibling;
console.log("Safe navigation result:", safeNav ? safeNav.textContent : "null");

// ═══════════════════════════════════════════════════════════════════════════
// SECTION 10: SUMMARY & BEST PRACTICES
// ═══════════════════════════════════════════════════════════════════════════

console.log("\n─────────────────────────────────────────────────────────────");
console.log("📚 SECTION 10: Summary & Best Practices");
console.log("─────────────────────────────────────────────────────────────");

console.log("\n✨ What We Covered:");
console.log("   ✅ firstElementChild - First child element");
console.log("   ✅ lastElementChild - Last child element");
console.log("   ✅ nextElementSibling - Next sibling element");
console.log("   ✅ previousElementSibling - Previous sibling element");
console.log("   ✅ parentElement - Parent container");
console.log("   ✅ children - All child elements");

console.log("\n💡 Best Practices:");
console.log("   1. Use 'Element' versions to skip text nodes");
console.log("   2. Always check for null before accessing properties");
console.log("   3. Cache frequently accessed elements in variables");
console.log("   4. Use optional chaining (?.) for safe navigation");
console.log("   5. Prefer children over childNodes for elements only");
console.log("   6. Use console.dir() to inspect element relationships");
console.log("   7. Chain navigation for complex traversals");

console.log("\n🎯 Common Use Cases:");
console.log("   • Toggle visibility of sibling elements");
console.log("   • Apply styles to all children in a container");
console.log("   • Build navigation menus with parent-child relationships");
console.log("   • Create accordion/tab interfaces");
console.log("   • Implement drag-and-drop with sibling reordering");

console.log("\n🚀 Next Steps:");
console.log("   • Practice with querySelector() + navigation");
console.log("   • Build a tree traversal utility function");
console.log("   • Create interactive UI components");
console.log("   • Learn about event delegation with navigation");

console.log("\n═══════════════════════════════════════════════════════════════");
console.log("🧭 DOM NAVIGATION TUTORIAL - COMPLETED");
console.log("═══════════════════════════════════════════════════════════════\n");

// ═══════════════════════════════════════════════════════════════════════════
// FINAL DEMONSTRATION: Show the complete hierarchy
// ═══════════════════════════════════════════════════════════════════════════

console.log("🌲 Complete Element Hierarchy:");
console.log("\n#desserts element:");
console.log("├── Parent:", element.parentElement?.className || "N/A");
console.log("├── First Child:", element.firstElementChild?.textContent || "N/A");
console.log("├── Last Child:", element.lastElementChild?.textContent || "N/A");
console.log("└── Total Children:", element.children.length);

console.log("\n🎉 All demonstrations complete! Check the page for visual results.");
console.log("💡 Hover over and click the list items to see the interactive effects!\n");