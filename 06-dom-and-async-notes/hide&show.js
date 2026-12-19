// ============================================
// HIDE & SHOW ELEMENTS - JAVASCRIPT TUTORIAL
// ============================================
// Three methods to control element visibility:
// 1. display: none/block
// 2. visibility: hidden/visible
// 3. opacity: 0/1

console.log("🎯 Hide & Show Script Loaded!");

// ============================================
// DEMO 1: display Property
// ============================================
// display: none removes element from document flow
// Element takes NO space when hidden

const box1 = document.getElementById("box1");
const toggleBtn1 = document.getElementById("toggleBtn1");
const showBtn1 = document.getElementById("showBtn1");
const hideBtn1 = document.getElementById("hideBtn1");
const status1 = document.getElementById("status1");
const statusText1 = document.getElementById("statusText1");

// Helper function to update status indicator
function updateStatus(statusElement, textElement, isVisible) {
    if (isVisible) {
        statusElement.className = "status-indicator status-visible";
        textElement.textContent = "Visible";
    } else {
        statusElement.className = "status-indicator status-hidden";
        textElement.textContent = "Hidden";
    }
}

// Toggle display
toggleBtn1.addEventListener("click", () => {
    if (box1.style.display === "none") {
        box1.style.display = "block";
        updateStatus(status1, statusText1, true);
        console.log("✅ Box 1: Shown with display: block");
    } else {
        box1.style.display = "none";
        updateStatus(status1, statusText1, false);
        console.log("❌ Box 1: Hidden with display: none");
    }
});

// Show explicitly
showBtn1.addEventListener("click", () => {
    box1.style.display = "block";
    updateStatus(status1, statusText1, true);
    console.log("✅ Box 1: Explicitly shown");
});

// Hide explicitly
hideBtn1.addEventListener("click", () => {
    box1.style.display = "none";
    updateStatus(status1, statusText1, false);
    console.log("❌ Box 1: Explicitly hidden");
});

// ============================================
// DEMO 2: visibility Property
// ============================================
// visibility: hidden makes element invisible
// Element still TAKES SPACE in layout

const box2 = document.getElementById("box2");
const toggleBtn2 = document.getElementById("toggleBtn2");
const showBtn2 = document.getElementById("showBtn2");
const hideBtn2 = document.getElementById("hideBtn2");
const status2 = document.getElementById("status2");
const statusText2 = document.getElementById("statusText2");

// Toggle visibility
toggleBtn2.addEventListener("click", () => {
    if (box2.style.visibility === "hidden") {
        box2.style.visibility = "visible";
        updateStatus(status2, statusText2, true);
        console.log("👁️ Box 2: Shown with visibility: visible");
    } else {
        box2.style.visibility = "hidden";
        updateStatus(status2, statusText2, false);
        console.log("👻 Box 2: Hidden with visibility: hidden (still takes space)");
    }
});

// Show explicitly
showBtn2.addEventListener("click", () => {
    box2.style.visibility = "visible";
    updateStatus(status2, statusText2, true);
    console.log("👁️ Box 2: Explicitly shown");
});

// Hide explicitly
hideBtn2.addEventListener("click", () => {
    box2.style.visibility = "hidden";
    updateStatus(status2, statusText2, false);
    console.log("👻 Box 2: Explicitly hidden (maintains space)");
});

// ============================================
// DEMO 3: opacity Property
// ============================================
// opacity: 0 makes element transparent
// Element still TAKES SPACE and is CLICKABLE

const box3 = document.getElementById("box3");
const toggleBtn3 = document.getElementById("toggleBtn3");
const showBtn3 = document.getElementById("showBtn3");
const hideBtn3 = document.getElementById("hideBtn3");
const status3 = document.getElementById("status3");
const statusText3 = document.getElementById("statusText3");

// Add transition for smooth fade effect
box3.style.transition = "opacity 0.3s ease";

// Toggle opacity
toggleBtn3.addEventListener("click", () => {
    if (box3.style.opacity === "0") {
        box3.style.opacity = "1";
        updateStatus(status3, statusText3, true);
        console.log("✨ Box 3: Faded in with opacity: 1");
    } else {
        box3.style.opacity = "0";
        updateStatus(status3, statusText3, false);
        console.log("💫 Box 3: Faded out with opacity: 0 (still clickable)");
    }
});

// Show explicitly
showBtn3.addEventListener("click", () => {
    box3.style.opacity = "1";
    updateStatus(status3, statusText3, true);
    console.log("✨ Box 3: Explicitly shown (fade in)");
});

// Hide explicitly
hideBtn3.addEventListener("click", () => {
    box3.style.opacity = "0";
    updateStatus(status3, statusText3, false);
    console.log("💫 Box 3: Explicitly hidden (fade out)");
});

// ============================================
// IMPORTANT NOTES
// ============================================

/*
📌 KEY DIFFERENCES:

1. DISPLAY PROPERTY:
   - display: none → Element removed from layout
   - Takes NO space when hidden
   - Cannot be clicked when hidden
   - No smooth transitions possible
   - Use for: Toggling content on/off, modals, dropdowns

2. VISIBILITY PROPERTY:
   - visibility: hidden → Element invisible but present
   - Takes SPACE when hidden
   - Cannot be clicked when hidden
   - No smooth transitions by default
   - Use for: Maintaining layout, hiding temporarily

3. OPACITY PROPERTY:
   - opacity: 0 → Element transparent
   - Takes SPACE when transparent
   - CAN be clicked even when transparent!
   - Smooth transitions possible with CSS
   - Use for: Fade effects, smooth animations

📌 BEST PRACTICES:

1. Use CSS Classes (Recommended):
   Instead of inline styles, create CSS classes:
   
   CSS:
   .hidden { display: none; }
   .invisible { visibility: hidden; }
   .transparent { opacity: 0; }
   
   JavaScript:
   element.classList.toggle("hidden");
   element.classList.add("invisible");
   element.classList.remove("transparent");

2. Accessibility:
   - Use aria-hidden="true" for screen readers
   - Consider keyboard navigation
   - Maintain focus management

3. Performance:
   - display: none is best for performance (removed from render tree)
   - Avoid frequent opacity changes on large elements
   - Use will-change for smoother animations

4. Common Use Cases:
   - Modals/Popups: display: none
   - Tooltips: opacity with transitions
   - Placeholders: visibility: hidden
   - Accordion panels: display: none
   - Fade effects: opacity
*/

// ============================================
// ADVANCED EXAMPLES
// ============================================

// Example: Fade effect with display
function fadeOut(element, duration = 300) {
    element.style.transition = `opacity ${duration}ms`;
    element.style.opacity = "0";
    
    setTimeout(() => {
        element.style.display = "none";
        element.style.transition = "";
    }, duration);
}

function fadeIn(element, displayValue = "block", duration = 300) {
    element.style.opacity = "0";
    element.style.display = displayValue;
    element.style.transition = `opacity ${duration}ms`;
    
    setTimeout(() => {
        element.style.opacity = "1";
    }, 10);
    
    setTimeout(() => {
        element.style.transition = "";
    }, duration + 10);
}

// Usage examples (commented out - uncomment to test):
// fadeOut(box1, 500);
// fadeIn(box1, "block", 500);

// Example: Toggle with custom class
function toggleElement(element, method = "display") {
    if (method === "display") {
        element.style.display = element.style.display === "none" ? "block" : "none";
    } else if (method === "visibility") {
        element.style.visibility = element.style.visibility === "hidden" ? "visible" : "hidden";
    } else if (method === "opacity") {
        element.style.opacity = element.style.opacity === "0" ? "1" : "0";
    }
}

// Example: Show/Hide multiple elements
function hideAll(elements) {
    elements.forEach(el => {
        el.style.display = "none";
        console.log(`Hidden element: ${el.id || el.className}`);
    });
}

function showAll(elements, displayValue = "block") {
    elements.forEach(el => {
        el.style.display = displayValue;
        console.log(`Shown element: ${el.id || el.className}`);
    });
}

// Usage example:
// const allBoxes = [box1, box2, box3];
// hideAll(allBoxes);
// showAll(allBoxes);

console.log("✅ All hide & show functionality loaded!");
console.log("💡 Try interacting with the three demo boxes!");
console.log("📊 Check the comparison table to understand the differences!");

// ============================================
// QUICK REFERENCE
// ============================================
/*
METHOD           | SPACE | CLICKABLE | TRANSITIONS | USE CASE
-----------------|-------|-----------|-------------|------------------
display: none    |   ❌   |     ❌     |      ❌      | Toggle on/off
visibility       |   ✅   |     ❌     |      ❌      | Keep layout
opacity: 0       |   ✅   |     ✅     |      ✅      | Fade effects
*/