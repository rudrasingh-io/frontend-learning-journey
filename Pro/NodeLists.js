// ============================================
// NODELIST vs HTMLCOLLECTION - COMPREHENSIVE GUIDE
// ============================================

console.log("🚀 NodeList & HTMLCollection Tutorial Started!");
console.log("=" .repeat(50));

// ============================================
// WHAT ARE NODELISTS AND HTMLCOLLECTIONS?
// ============================================

/*
📋 NODELIST:
   - Static collection of HTML elements
   - Created by: querySelectorAll(), childNodes
   - Similar to array but NO map, filter, reduce
   - HAS forEach() method ✅
   - Won't update automatically when DOM changes (STATIC)
   - Must re-query to see changes

🔴 HTMLCOLLECTION:
   - Live collection of HTML elements
   - Created by: getElementsByClassName(), getElementsByTagName(), children
   - Similar to array but NO array methods at all
   - NO forEach() method ❌ (use for loop or Array.from())
   - Updates automatically when DOM changes (LIVE)
   - Always reflects current DOM state
*/

// ============================================
// CREATE COLLECTIONS
// ============================================

// NodeList (Static) - using querySelectorAll()
let buttons = document.querySelectorAll(".myButton");

// HTMLCollection (Live) - using getElementsByClassName()
let boxes = document.getElementsByClassName("box");

console.log("📋 NodeList (buttons):", buttons);
console.log("   Type:", buttons.constructor.name);
console.log("   Length:", buttons.length);
console.log("   Has forEach?", typeof buttons.forEach === "function");

console.log("\n🔴 HTMLCollection (boxes):", boxes);
console.log("   Type:", boxes.constructor.name);
console.log("   Length:", boxes.length);
console.log("   Has forEach?", typeof boxes.forEach === "function");

// ============================================
// UPDATE STATUS DISPLAY
// ============================================

function updateStatusDisplay() {
    const nodelistCount = document.getElementById("nodelistCount");
    const htmlcollectionCount = document.getElementById("htmlcollectionCount");
    const buttonCount = document.getElementById("buttonCount");
    const boxCount = document.getElementById("boxCount");
    
    if (nodelistCount) nodelistCount.textContent = buttons.length;
    if (htmlcollectionCount) htmlcollectionCount.textContent = boxes.length;
    if (buttonCount) buttonCount.textContent = buttons.length;
    if (boxCount) boxCount.textContent = boxes.length;
    
    console.log("📊 Status Updated - NodeList:", buttons.length, "| HTMLCollection:", boxes.length);
}

// Initial update
updateStatusDisplay();

// ============================================
// STYLE ALL BUTTONS (Using NodeList forEach)
// ============================================

console.log("\n🎨 Styling buttons with NodeList.forEach()...");

// NodeList HAS forEach() method
buttons.forEach((btn, index) => {
    // Apply styles
    btn.style.padding = "12px 30px";
    btn.style.margin = "10px";
    btn.style.backgroundColor = "#667eea";
    btn.style.color = "white";
    btn.style.border = "none";
    btn.style.borderRadius = "25px";
    btn.style.cursor = "pointer";
    btn.style.fontWeight = "bold";
    btn.style.transition = "all 0.3s ease";
    btn.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
    
    console.log(`   ✅ Styled Button ${index + 1}`);
});

// ============================================
// ADD EVENT LISTENERS TO BUTTONS
// ============================================

console.log("\n🎯 Adding event listeners to buttons...");

// Single Click - Show Alert
buttons.forEach((btn, index) => {
    btn.addEventListener("click", (event) => {
        alert(`Button ${index + 1} clicked! 🎉`);
        console.log(`🖱️ Button ${index + 1} clicked`);
        console.log("   Event target:", event.target);
        console.log("   Current NodeList length:", buttons.length);
        console.log("   Current HTMLCollection length:", boxes.length);
    });
});

// Hover Effects (Mouse Over/Out)
buttons.forEach((btn, index) => {
    btn.addEventListener("mouseover", () => {
        btn.style.backgroundColor = "#764ba2";
        btn.style.transform = "translateY(-2px)";
        btn.style.boxShadow = "0 6px 20px rgba(118, 75, 162, 0.6)";
        console.log(`🔵 Mouse over Button ${index + 1}`);
    });
    
    btn.addEventListener("mouseout", () => {
        btn.style.backgroundColor = "#667eea";
        btn.style.transform = "translateY(0)";
        btn.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
        console.log(`⚪ Mouse out Button ${index + 1}`);
    });
});

// Double Click - Remove Button (Demonstrates Static vs Live)
buttons.forEach((btn, index) => {
    btn.addEventListener("dblclick", () => {
        console.log("\n" + "=".repeat(50));
        console.log(`🗑️ Double-clicked! Removing Button ${index + 1}...`);
        
        // Log BEFORE removal
        console.log("\n📊 BEFORE Removal:");
        console.log("   NodeList length:", buttons.length);
        console.log("   HTMLCollection length:", boxes.length);
        
        // Remove the button
        btn.remove();
        
        // Log AFTER removal (NodeList won't update)
        console.log("\n📊 AFTER Removal (before re-query):");
        console.log("   NodeList length:", buttons.length, "❌ (Static - didn't update!)");
        console.log("   HTMLCollection length:", boxes.length, "✅ (Live - auto-updated!)");
        
        // Re-query to update NodeList
        buttons = document.querySelectorAll(".myButton");
        
        console.log("\n📊 AFTER Re-query:");
        console.log("   NodeList length:", buttons.length, "✅ (Updated after re-query)");
        console.log("   HTMLCollection length:", boxes.length, "✅ (Still accurate)");
        console.log("=".repeat(50) + "\n");
        
        // Update status display
        updateStatusDisplay();
        
        // Re-attach event listeners to updated NodeList
        attachButtonListeners();
    });
});

// Function to re-attach listeners after NodeList update
function attachButtonListeners() {
    console.log("🔄 Re-attaching event listeners to updated NodeList...");
    
    buttons.forEach((btn, index) => {
        // Single click
        btn.onclick = () => {
            alert(`Button ${index + 1} clicked! 🎉`);
            console.log(`🖱️ Button ${index + 1} clicked`);
        };
        
        // Double click to remove
        btn.ondblclick = () => {
            console.log(`🗑️ Removing Button ${index + 1}...`);
            console.log("   Before: NodeList =", buttons.length, "| HTMLCollection =", boxes.length);
            
            btn.remove();
            buttons = document.querySelectorAll(".myButton");
            
            console.log("   After: NodeList =", buttons.length, "| HTMLCollection =", boxes.length);
            updateStatusDisplay();
            attachButtonListeners();
        };
    });
}

// ============================================
// STYLE ALL BOXES (HTMLCollection - No forEach!)
// ============================================

console.log("\n🎨 Styling boxes with for loop (HTMLCollection has no forEach)...");

// HTMLCollection does NOT have forEach() - must use for loop
for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.width = "150px";
    boxes[i].style.height = "120px";
    boxes[i].style.margin = "10px";
    boxes[i].style.display = "inline-flex";
    boxes[i].style.alignItems = "center";
    boxes[i].style.justifyContent = "center";
    boxes[i].style.backgroundColor = "#f093fb";
    boxes[i].style.color = "white";
    boxes[i].style.border = "3px solid #c92a2a";
    boxes[i].style.borderRadius = "10px";
    boxes[i].style.fontWeight = "bold";
    boxes[i].style.fontSize = "1.2em";
    boxes[i].style.cursor = "pointer";
    boxes[i].style.transition = "all 0.3s ease";
    
    console.log(`   ✅ Styled Box ${i + 1}`);
}

// ============================================
// ADD HOVER EFFECTS TO BOXES
// ============================================

console.log("\n🎯 Adding hover effects to boxes...");

// Alternative: Convert HTMLCollection to Array to use forEach
Array.from(boxes).forEach((box, index) => {
    box.addEventListener("mouseover", () => {
        box.style.transform = "scale(1.05)";
        box.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.3)";
        box.style.backgroundColor = "#f5576c";
        console.log(`🟣 Hovering over Box ${index + 1}`);
    });
    
    box.addEventListener("mouseout", () => {
        box.style.transform = "scale(1)";
        box.style.boxShadow = "none";
        box.style.backgroundColor = "#f093fb";
        console.log(`⚪ Mouse left Box ${index + 1}`);
    });
});

// ============================================
// DEMONSTRATE ADDING NEW ELEMENTS
// ============================================

console.log("\n➕ Demonstrating dynamic element addition...");

// Add a button to test after 2 seconds (optional demo)
setTimeout(() => {
    console.log("\n🆕 Adding a new button to DOM...");
    
    const newButton = document.createElement("button");
    newButton.classList.add("myButton");
    newButton.textContent = "New Button 5";
    
    // Append to button container
    const buttonContainer = document.querySelector(".button-container");
    if (buttonContainer) {
        buttonContainer.appendChild(newButton);
        
        console.log("📊 After adding button:");
        console.log("   NodeList length:", buttons.length, "❌ (Static - didn't update)");
        
        // Re-query to update
        buttons = document.querySelectorAll(".myButton");
        console.log("   NodeList length (after re-query):", buttons.length, "✅ (Updated)");
        
        updateStatusDisplay();
        attachButtonListeners();
    }
}, 2000);

// ============================================
// ARRAY METHODS DEMONSTRATION
// ============================================

console.log("\n🔧 Array Methods Demonstration:");

// NodeList has forEach but NO other array methods
console.log("\n📋 NodeList Methods:");
console.log("   forEach:", typeof buttons.forEach === "function", "✅");
console.log("   map:", typeof buttons.map === "function", "❌");
console.log("   filter:", typeof buttons.filter === "function", "❌");
console.log("   reduce:", typeof buttons.reduce === "function", "❌");

// HTMLCollection has NO array methods at all
console.log("\n🔴 HTMLCollection Methods:");
console.log("   forEach:", typeof boxes.forEach === "function", "❌");
console.log("   map:", typeof boxes.map === "function", "❌");
console.log("   filter:", typeof boxes.filter === "function", "❌");
console.log("   reduce:", typeof boxes.reduce === "function", "❌");

// Convert to Array to use all methods
console.log("\n✨ Converting to Array for full functionality:");

const buttonsArray = Array.from(buttons);
const boxesArray = Array.from(boxes);

console.log("   Buttons Array - map:", typeof buttonsArray.map === "function", "✅");
console.log("   Boxes Array - forEach:", typeof boxesArray.forEach === "function", "✅");

// Example: Get all button texts using map
const buttonTexts = buttonsArray.map(btn => btn.textContent);
console.log("   Button texts:", buttonTexts);

// ============================================
// KEY DIFFERENCES SUMMARY
// ============================================

console.log("\n" + "=".repeat(50));
console.log("📊 KEY DIFFERENCES SUMMARY");
console.log("=".repeat(50));

console.log("\n📋 NODELIST:");
console.log("   ✅ Created by: querySelectorAll()");
console.log("   ✅ Has forEach() method");
console.log("   ❌ Static - doesn't auto-update");
console.log("   ❌ No map/filter/reduce");
console.log("   💡 Use case: Static queries, one-time operations");

console.log("\n🔴 HTMLCOLLECTION:");
console.log("   ✅ Created by: getElementsByClassName()");
console.log("   ✅ Live - auto-updates");
console.log("   ❌ No forEach() method");
console.log("   ❌ No array methods at all");
console.log("   💡 Use case: Dynamic content, live updates");

console.log("\n💡 BEST PRACTICE:");
console.log("   Use querySelectorAll() (NodeList) for most cases");
console.log("   It's more flexible and has forEach()");
console.log("   Only use getElementsByClassName() if you need live updates");

console.log("\n" + "=".repeat(50));

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Function to demonstrate iteration methods
function demonstrateIteration() {
    console.log("\n🔄 Iteration Methods Comparison:");
    
    // NodeList - forEach (native)
    console.log("\n1. NodeList with forEach:");
    buttons.forEach((btn, i) => {
        console.log(`   Button ${i}: ${btn.textContent}`);
    });
    
    // HTMLCollection - for loop
    console.log("\n2. HTMLCollection with for loop:");
    for (let i = 0; i < boxes.length; i++) {
        console.log(`   Box ${i}: ${boxes[i].textContent}`);
    }
    
    // HTMLCollection - convert to Array
    console.log("\n3. HTMLCollection converted to Array:");
    Array.from(boxes).forEach((box, i) => {
        console.log(`   Box ${i}: ${box.textContent}`);
    });
}

// Call demonstration
demonstrateIteration();

// ============================================
// FINAL STATUS
// ============================================

console.log("\n✅ Script loaded successfully!");
console.log("💡 Try these interactions:");
console.log("   • Single click buttons - shows alert");
console.log("   • Double click buttons - removes button (watch console!)");
console.log("   • Hover over buttons and boxes");
console.log("   • Watch the status panel update");
console.log("   • Open console to see detailed logs");

console.log("\n🎯 Key Learning Points:");
console.log("   1. NodeList is STATIC (doesn't auto-update)");
console.log("   2. HTMLCollection is LIVE (auto-updates)");
console.log("   3. NodeList has forEach(), HTMLCollection doesn't");
console.log("   4. Convert to Array for full array methods");
console.log("   5. Use querySelectorAll() for most cases");

console.log("\n" + "=".repeat(50));
console.log("🚀 Happy Learning!");
console.log("=".repeat(50) + "\n");