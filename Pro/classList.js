// ============================================
// CLASSLIST - COMPREHENSIVE TUTORIAL
// ============================================

/*
📚 WHAT IS CLASSLIST?

classList is a read-only property that returns a live DOMTokenList 
collection of the class attributes of an element.

It provides methods to:
• add() - Add one or more classes
• remove() - Remove one or more classes
• toggle() - Toggle class on/off
• replace() - Replace old class with new
• contains() - Check if class exists
• item() - Get class by index

BENEFITS:
✅ Clean, readable syntax
✅ No string manipulation needed
✅ Multiple classes at once
✅ Reusable classes across elements
✅ Better than className property
✅ Modern JavaScript standard
*/

console.log("🎨 classList Tutorial Started!");
console.log("=" .repeat(50));

// ============================================
// DEMO 1: add() METHOD
// ============================================

console.log("\n1️⃣ add() METHOD - Adding Classes");

const addBtn = document.getElementById("addBtn");
const addStatus = document.getElementById("addStatus");

if (addBtn) {
    addBtn.addEventListener("click", () => {
        console.log("\n📝 Adding classes to button...");
        
        // Add multiple classes at once
        addBtn.classList.add("blue", "large", "shadow");
        
        console.log("   Added: blue, large, shadow");
        console.log("   Current classList:", addBtn.classList);
        console.log("   Number of classes:", addBtn.classList.length);
        
        // Update status display
        if (addStatus) {
            addStatus.textContent = Array.from(addBtn.classList).join(", ");
        }
        
        // Demonstrate: Adding existing class (won't duplicate)
        addBtn.classList.add("blue");
        console.log("   Tried to add 'blue' again - no duplicate!");
    });
}

// ============================================
// DEMO 2: remove() METHOD
// ============================================

console.log("\n2️⃣ remove() METHOD - Removing Classes");

const removeBtn = document.getElementById("removeBtn");
const removeStatus = document.getElementById("removeStatus");

if (removeBtn) {
    removeBtn.addEventListener("click", () => {
        console.log("\n🗑️ Removing classes from button...");
        console.log("   Before:", Array.from(removeBtn.classList).join(", "));
        
        // Remove multiple classes
        removeBtn.classList.remove("large", "shadow");
        
        console.log("   Removed: large, shadow");
        console.log("   After:", Array.from(removeBtn.classList).join(", "));
        
        // Update status display
        if (removeStatus) {
            const classes = Array.from(removeBtn.classList);
            removeStatus.textContent = classes.length > 0 
                ? classes.join(", ") 
                : "No classes";
        }
        
        // Demonstrate: Removing non-existent class (no error)
        removeBtn.classList.remove("nonexistent");
        console.log("   Tried to remove 'nonexistent' - no error thrown!");
    });
}

// ============================================
// DEMO 3: toggle() METHOD
// ============================================

console.log("\n3️⃣ toggle() METHOD - Toggling Classes");

const toggleBtn = document.getElementById("toggleBtn");
const toggleStatus = document.getElementById("toggleStatus");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        console.log("\n🔄 Toggling classes...");
        
        // Toggle blue class
        const hasBlue = toggleBtn.classList.toggle("blue");
        console.log("   'blue' toggled -", hasBlue ? "ADDED ✅" : "REMOVED ❌");
        
        // Toggle large class
        const hasLarge = toggleBtn.classList.toggle("large");
        console.log("   'large' toggled -", hasLarge ? "ADDED ✅" : "REMOVED ❌");
        
        // Log current state
        console.log("   Current classes:", Array.from(toggleBtn.classList).join(", "));
        
        // Update status display
        if (toggleStatus) {
            const classes = Array.from(toggleBtn.classList);
            toggleStatus.textContent = classes.length > 0 
                ? classes.join(", ") 
                : "none";
        }
    });
}

// ============================================
// DEMO 4: replace() METHOD
// ============================================

console.log("\n4️⃣ replace() METHOD - Replacing Classes");

const replaceBtn = document.getElementById("replaceBtn");
const replaceStatus = document.getElementById("replaceStatus");

if (replaceBtn) {
    // Mouse over - replace blue with red
    replaceBtn.addEventListener("mouseover", () => {
        console.log("\n🔄 Replacing class on hover...");
        console.log("   Before:", Array.from(replaceBtn.classList).join(", "));
        
        const success = replaceBtn.classList.replace("blue", "red");
        
        if (success) {
            console.log("   ✅ Successfully replaced 'blue' with 'red'");
        } else {
            console.log("   ❌ 'blue' class not found");
        }
        
        console.log("   After:", Array.from(replaceBtn.classList).join(", "));
        
        // Update status display
        if (replaceStatus) {
            replaceStatus.textContent = Array.from(replaceBtn.classList).join(", ");
        }
    });
    
    // Mouse out - replace red with blue
    replaceBtn.addEventListener("mouseout", () => {
        console.log("\n🔄 Replacing class on mouse out...");
        
        const success = replaceBtn.classList.replace("red", "blue");
        
        if (success) {
            console.log("   ✅ Successfully replaced 'red' with 'blue'");
        }
        
        console.log("   Current:", Array.from(replaceBtn.classList).join(", "));
        
        // Update status display
        if (replaceStatus) {
            replaceStatus.textContent = Array.from(replaceBtn.classList).join(", ");
        }
    });
}

// ============================================
// DEMO 5: contains() METHOD
// ============================================

console.log("\n5️⃣ contains() METHOD - Checking for Classes");

const containsBtn = document.getElementById("containsBtn");
const containsStatus = document.getElementById("containsStatus");

if (containsBtn) {
    containsBtn.addEventListener("click", () => {
        console.log("\n🔍 Checking for classes...");
        
        // Check for multiple classes
        const hasGreen = containsBtn.classList.contains("green");
        const hasBlue = containsBtn.classList.contains("blue");
        const hasRed = containsBtn.classList.contains("red");
        
        console.log("   Contains 'green'?", hasGreen ? "✅ YES" : "❌ NO");
        console.log("   Contains 'blue'?", hasBlue ? "✅ YES" : "❌ NO");
        console.log("   Contains 'red'?", hasRed ? "✅ YES" : "❌ NO");
        
        console.log("   All classes:", Array.from(containsBtn.classList).join(", "));
        
        // Update status display
        if (containsStatus) {
            containsStatus.innerHTML = `
                green: ${hasGreen ? "✅" : "❌"} | 
                blue: ${hasBlue ? "✅" : "❌"} | 
                red: ${hasRed ? "✅" : "❌"}
            `;
        }
        
        // Demonstrate conditional logic
        if (containsBtn.classList.contains("green")) {
            console.log("   💡 Button has 'green' class - could trigger special action!");
        }
    });
}

// ============================================
// DEMO 6: WORKING WITH MULTIPLE ELEMENTS
// ============================================

console.log("\n6️⃣ WORKING WITH MULTIPLE ELEMENTS (NodeList)");

const multipleButtons = document.querySelectorAll(".myButton");

console.log("   Found", multipleButtons.length, "buttons");

// Add initial class to all buttons
multipleButtons.forEach((button, index) => {
    console.log(`   Button ${index + 1}: Adding 'enabled' class`);
    button.classList.add("enabled");
});

// Add click event to each button
multipleButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        console.log(`\n🖱️ Button ${index + 1} clicked!`);
        console.log("   Before:", Array.from(button.classList).join(", "));
        
        // Toggle between enabled and disabled
        if (button.classList.contains("enabled")) {
            button.classList.replace("enabled", "disabled");
            console.log("   ✅ Changed to DISABLED");
        } else {
            button.classList.replace("disabled", "enabled");
            console.log("   ✅ Changed to ENABLED");
        }
        
        console.log("   After:", Array.from(button.classList).join(", "));
        
        // Count current states
        const enabledCount = document.querySelectorAll(".myButton.enabled").length;
        const disabledCount = document.querySelectorAll(".myButton.disabled").length;
        
        console.log(`   📊 Status: ${enabledCount} enabled, ${disabledCount} disabled`);
    });
});

// ============================================
// ADDITIONAL DEMONSTRATIONS
// ============================================

console.log("\n" + "=".repeat(50));
console.log("📚 ADDITIONAL CLASSLIST FEATURES");
console.log("=".repeat(50));

// Demonstrate item() method
if (addBtn) {
    console.log("\n🔢 item() METHOD - Get class by index:");
    const firstClass = addBtn.classList.item(0);
    console.log("   First class:", firstClass || "none");
    
    // Loop through all classes
    console.log("   All classes by index:");
    for (let i = 0; i < addBtn.classList.length; i++) {
        console.log(`      [${i}]: ${addBtn.classList.item(i)}`);
    }
}

// Demonstrate length property
console.log("\n📏 length PROPERTY - Count classes:");
multipleButtons.forEach((button, index) => {
    console.log(`   Button ${index + 1}: ${button.classList.length} classes`);
});

// Demonstrate value property
if (addBtn) {
    console.log("\n💬 value PROPERTY - Get/Set all classes as string:");
    console.log("   Current value:", addBtn.classList.value);
    
    // You can also set it (though add/remove is preferred)
    // addBtn.classList.value = "new-class another-class";
}

// ============================================
// CLASSLIST VS CLASSNAME COMPARISON
// ============================================

console.log("\n" + "=".repeat(50));
console.log("⚖️ CLASSLIST vs CLASSNAME");
console.log("=".repeat(50));

if (addBtn) {
    console.log("\n❌ OLD WAY (className - string manipulation):");
    console.log("   element.className = 'blue large'");
    console.log("   element.className += ' active'  // Easy to forget space!");
    console.log("   if (element.className.indexOf('active') !== -1) // Awkward");
    
    console.log("\n✅ NEW WAY (classList - clean methods):");
    console.log("   element.classList.add('blue', 'large')");
    console.log("   element.classList.add('active')  // Clean!");
    console.log("   if (element.classList.contains('active'))  // Readable");
}

// ============================================
// PRACTICAL EXAMPLES
// ============================================

console.log("\n" + "=".repeat(50));
console.log("💼 PRACTICAL USE CASES");
console.log("=".repeat(50));

console.log("\n1️⃣ Theme Switcher:");
console.log("   button.classList.toggle('dark-mode')");

console.log("\n2️⃣ Active Navigation:");
console.log("   navLinks.forEach(link => link.classList.remove('active'))");
console.log("   clickedLink.classList.add('active')");

console.log("\n3️⃣ Form Validation:");
console.log("   if (input.value === '') {");
console.log("      input.classList.add('error')");
console.log("   } else {");
console.log("      input.classList.remove('error')");
console.log("   }");

console.log("\n4️⃣ Loading States:");
console.log("   button.classList.add('loading')");
console.log("   // ... fetch data ...");
console.log("   button.classList.remove('loading')");

console.log("\n5️⃣ Animation Triggers:");
console.log("   element.classList.add('fade-in')");
console.log("   setTimeout(() => element.classList.remove('fade-in'), 1000)");

// ============================================
// BEST PRACTICES
// ============================================

console.log("\n" + "=".repeat(50));
console.log("✨ BEST PRACTICES");
console.log("=".repeat(50));

console.log("\n✅ DO:");
console.log("   • Use classList instead of className");
console.log("   • Use add/remove for clear intent");
console.log("   • Use toggle for simple on/off states");
console.log("   • Use contains() before conditional operations");
console.log("   • Use descriptive class names");
console.log("   • Cache classList references in loops");

console.log("\n❌ DON'T:");
console.log("   • Manipulate className string directly");
console.log("   • Add classes with spaces (use separate arguments)");
console.log("   • Forget to check if class exists");
console.log("   • Use inline styles when classes work better");
console.log("   • Create overly specific class names");

// ============================================
// PERFORMANCE TIPS
// ============================================

console.log("\n" + "=".repeat(50));
console.log("⚡ PERFORMANCE TIPS");
console.log("=".repeat(50));

console.log("\n💡 Tip 1: Add multiple classes at once");
console.log("   ❌ element.classList.add('a')");
console.log("   ❌ element.classList.add('b')");
console.log("   ❌ element.classList.add('c')");
console.log("   ✅ element.classList.add('a', 'b', 'c')");

console.log("\n💡 Tip 2: Use toggle with force parameter");
console.log("   element.classList.toggle('active', condition)");
console.log("   // Same as: if (condition) add(); else remove();");

console.log("\n💡 Tip 3: Cache selectors in loops");
console.log("   ❌ elements.forEach(el => {");
console.log("         document.querySelector('.class').classList...");
console.log("      })");
console.log("   ✅ const target = document.querySelector('.class');");
console.log("      elements.forEach(el => target.classList...)");

// ============================================
// SUMMARY
// ============================================

console.log("\n" + "=".repeat(50));
console.log("📋 SUMMARY");
console.log("=".repeat(50));

console.log("\nclassList Methods:");
console.log("   add(classes...)      - Add one or more classes");
console.log("   remove(classes...)   - Remove one or more classes");
console.log("   toggle(class, force?)- Toggle class on/off");
console.log("   replace(old, new)    - Replace old class with new");
console.log("   contains(class)      - Check if class exists");
console.log("   item(index)          - Get class by index");

console.log("\nProperties:");
console.log("   length               - Number of classes");
console.log("   value                - All classes as string");

console.log("\n✅ All demos loaded and ready!");
console.log("💡 Interact with the buttons to see classList in action!");
console.log("🎯 Check console for detailed logs!");

console.log("\n" + "=".repeat(50));
console.log("🚀 Happy Coding!");
console.log("=".repeat(50));