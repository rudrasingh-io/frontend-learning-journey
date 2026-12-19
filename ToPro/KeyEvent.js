// ============================================
// KEYBOARD EVENTS - COMPLETE GUIDE
// ============================================
// Keyboard Event Listener: Listen for keyboard interactions to create interactive web pages
//
// Common Keyboard Events:
//   - keydown: Fired when a key is pressed down (repeats if held)
//   - keyup: Fired when a key is released
//   - keypress: Deprecated - use keydown instead
//
// Syntax: element.addEventListener(event, callback);
//         document.addEventListener(event, callback); // For global keyboard events
//
// Keyboard Event Object Properties:
//   - event.key: Character value ("a", "Enter", "ArrowUp")
//   - event.code: Physical key code ("KeyA", "Enter", "ArrowUp")
//   - event.keyCode: Numeric code (deprecated)
//   - event.ctrlKey, altKey, shiftKey, metaKey: Modifier keys
//   - event.repeat: True if key is being held down

// ============================================
// SELECT ELEMENTS
// ============================================
const myBox = document.getElementById("mybox");
const keyDisplay = document.getElementById("keyDisplay");
const eventLog = document.getElementById("eventLog");
const textInput = document.getElementById("textInput");
const textArea = document.getElementById("textArea");

// Status display elements
const lastEventDisplay = document.getElementById("lastEvent");
const keyPressedDisplay = document.getElementById("keyPressed");
const keyCodeDisplay = document.getElementById("keyCode");
const ctrlKeyDisplay = document.getElementById("ctrlKey");
const altKeyDisplay = document.getElementById("altKey");
const shiftKeyDisplay = document.getElementById("shiftKey");
const posXDisplay = document.getElementById("posX");
const posYDisplay = document.getElementById("posY");

// ============================================
// HELPER FUNCTION - LOG TO DISPLAY
// ============================================
function logToDisplay(eventName, details) {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `
        <div style="padding: 8px; margin: 5px 0; background: white; border-left: 3px solid #667eea; border-radius: 3px;">
            <strong>[${timestamp}]</strong> <span style="color: #667eea; font-weight: bold;">${eventName}</span>
            <br><span style="font-size: 0.85em; color: #666;">${details}</span>
        </div>
    `;
    eventLog.innerHTML = logEntry + eventLog.innerHTML;
    
    // Limit to last 15 entries
    const entries = eventLog.querySelectorAll("div");
    if (entries.length > 15) {
        eventLog.removeChild(entries[entries.length - 1]);
    }
}

// ============================================
// UPDATE STATUS DISPLAY
// ============================================
function updateStatus(event) {
    lastEventDisplay.textContent = event.type;
    keyPressedDisplay.textContent = event.key;
    keyCodeDisplay.textContent = `${event.code} (${event.keyCode})`;
    ctrlKeyDisplay.textContent = event.ctrlKey;
    altKeyDisplay.textContent = event.altKey;
    shiftKeyDisplay.textContent = event.shiftKey;
    
    // Highlight if modifier key is pressed
    ctrlKeyDisplay.style.color = event.ctrlKey ? '#28a745' : '#555';
    ctrlKeyDisplay.style.fontWeight = event.ctrlKey ? 'bold' : 'normal';
    
    altKeyDisplay.style.color = event.altKey ? '#28a745' : '#555';
    altKeyDisplay.style.fontWeight = event.altKey ? 'bold' : 'normal';
    
    shiftKeyDisplay.style.color = event.shiftKey ? '#28a745' : '#555';
    shiftKeyDisplay.style.fontWeight = event.shiftKey ? 'bold' : 'normal';
}

// ============================================
// KEYDOWN EVENT - When key is pressed
// ============================================
document.addEventListener("keydown", event => {
    // Don't process if typing in input fields (except arrow keys)
    const isInputField = event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA';
    
    if (!isInputField || event.key.startsWith('Arrow')) {
        // Update key display
        keyDisplay.textContent = event.key === ' ' ? 'Space' : event.key;
        keyDisplay.style.animation = 'pulse 0.3s ease';
        
        // Update box visual feedback (if not arrow key)
        if (!event.key.startsWith('Arrow')) {
            myBox.textContent = `Key Down: 👌 ${event.key}`;
            myBox.style.backgroundColor = "tomato";
        }
    }
    
    // Update status display
    updateStatus(event);
    
    // Log to display
    const modifiers = [];
    if (event.ctrlKey) modifiers.push('Ctrl');
    if (event.altKey) modifiers.push('Alt');
    if (event.shiftKey) modifiers.push('Shift');
    const modifierText = modifiers.length > 0 ? ` + ${modifiers.join('+')}` : '';
    
    logToDisplay("KEYDOWN", 
        `Key: "${event.key}" | Code: ${event.code}${modifierText} | Repeat: ${event.repeat}`);
    
    // Detailed console logging
    console.log("=== KEYDOWN EVENT ===");
    console.log("Key:", event.key);
    console.log("Code:", event.code);
    console.log("KeyCode (deprecated):", event.keyCode);
    console.log("Ctrl:", event.ctrlKey);
    console.log("Alt:", event.altKey);
    console.log("Shift:", event.shiftKey);
    console.log("Meta:", event.metaKey);
    console.log("Repeat:", event.repeat);
    console.log("Target:", event.target);
    console.log("Full Event:", event);
});

// ============================================
// KEYUP EVENT - When key is released
// ============================================
document.addEventListener("keyup", event => {
    // Don't process if typing in input fields
    const isInputField = event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA';
    
    if (!isInputField) {
        // Update box visual feedback
        myBox.textContent = `Key Up: 👍 ${event.key}`;
        myBox.style.backgroundColor = "lightblue";
    }
    
    // Update status display
    updateStatus(event);
    
    // Log to display
    logToDisplay("KEYUP", 
        `Key: "${event.key}" released | Code: ${event.code}`);
    
    console.log("=== KEYUP EVENT ===");
    console.log(`Key Released: ${event.key}`);
    console.log("Code:", event.code);
});

// ============================================
// ARROW KEY MOVEMENT - Move Box with Arrow Keys
// ============================================
const moveAmount = 10;
let posX = 0;
let posY = 0;

document.addEventListener("keydown", event => {
    // Check if arrow key is pressed
    if(event.key.startsWith("Arrow")) {
        // Prevent default scrolling behavior
        event.preventDefault();
        
        // Update position based on arrow key
        switch(event.key) {
            case "ArrowUp":
                posY -= moveAmount;
                myBox.textContent = "Moving Up ⬆️";
                logToDisplay("ARROW KEY", `ArrowUp pressed | Moving up by ${moveAmount}px`);
                break;
            case "ArrowDown":
                posY += moveAmount;
                myBox.textContent = "Moving Down ⬇️";
                logToDisplay("ARROW KEY", `ArrowDown pressed | Moving down by ${moveAmount}px`);
                break;
            case "ArrowLeft":
                posX -= moveAmount;
                myBox.textContent = "Moving Left ⬅️";
                logToDisplay("ARROW KEY", `ArrowLeft pressed | Moving left by ${moveAmount}px`);
                break;
            case "ArrowRight":
                posX += moveAmount;
                myBox.textContent = "Moving Right ➡️";
                logToDisplay("ARROW KEY", `ArrowRight pressed | Moving right by ${moveAmount}px`);
                break;
        }
        
        // Apply transformation to move the box
        myBox.style.transform = `translate(${posX}px, ${posY}px)`;
        myBox.style.backgroundColor = "lightgreen";
        
        // Update position display
        posXDisplay.textContent = posX;
        posYDisplay.textContent = posY;
        
        console.log(`=== ARROW KEY MOVEMENT ===`);
        console.log(`Key: ${event.key}`);
        console.log(`New Position: X=${posX}, Y=${posY}`);
    }
});

// ============================================
// INPUT FIELD EVENTS
// ============================================

// Text Input - keydown event
textInput.addEventListener("keydown", (event) => {
    console.log("=== INPUT KEYDOWN ===");
    console.log("Key pressed in input:", event.key);
    console.log("Current value:", event.target.value);
});

// Text Input - keyup event
textInput.addEventListener("keyup", (event) => {
    console.log("=== INPUT KEYUP ===");
    console.log("Key released in input:", event.key);
    console.log("Updated value:", event.target.value);
});

// Text Input - input event (fires on every change)
textInput.addEventListener("input", (event) => {
    logToDisplay("INPUT CHANGE", 
        `Text input updated: "${event.target.value}"`);
    
    console.log("=== INPUT EVENT ===");
    console.log("Input value changed:", event.target.value);
});

// TextArea Events
textArea.addEventListener("keydown", (event) => {
    // Allow Enter key in textarea (creates new line)
    if (event.key === "Enter") {
        console.log("Enter pressed in textarea - new line");
    }
});

textArea.addEventListener("input", (event) => {
    logToDisplay("TEXTAREA CHANGE", 
        `Textarea updated (${event.target.value.length} characters)`);
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener("keydown", (event) => {
    // Ctrl + S - Save (example)
    if (event.ctrlKey && event.key === 's') {
        event.preventDefault(); // Prevent browser's save dialog
        logToDisplay("SHORTCUT", "Ctrl + S pressed - Save triggered!");
        console.log("=== KEYBOARD SHORTCUT ===");
        console.log("Ctrl + S detected - Save action");
        alert("Save shortcut triggered! (Ctrl + S)");
    }
    
    // Ctrl + K - Custom shortcut
    if (event.ctrlKey && event.key === 'k') {
        event.preventDefault();
        logToDisplay("SHORTCUT", "Ctrl + K pressed - Custom action!");
        console.log("Ctrl + K detected");
        alert("Custom shortcut triggered! (Ctrl + K)");
    }
    
    // Escape - Close/Cancel
    if (event.key === "Escape") {
        logToDisplay("SPECIAL KEY", "Escape pressed - Cancel action");
        console.log("Escape key pressed");
        // Reset box position
        posX = 0;
        posY = 0;
        myBox.style.transform = `translate(${posX}px, ${posY}px)`;
        myBox.textContent = "Reset! Use Arrow Keys ⬆️⬇️⬅️➡️";
        myBox.style.backgroundColor = "white";
        posXDisplay.textContent = posX;
        posYDisplay.textContent = posY;
    }
    
    // Enter key
    if (event.key === "Enter" && event.target.tagName !== 'TEXTAREA') {
        logToDisplay("SPECIAL KEY", "Enter pressed");
        console.log("Enter key pressed");
    }
    
    // Spacebar
    if (event.key === " " && event.target.tagName !== 'INPUT' && event.target.tagName !== 'TEXTAREA') {
        event.preventDefault(); // Prevent page scroll
        logToDisplay("SPECIAL KEY", "Spacebar pressed");
        console.log("Spacebar pressed");
        myBox.style.backgroundColor = myBox.style.backgroundColor === "yellow" ? "white" : "yellow";
    }
});

// ============================================
// DETECT SPECIFIC KEY COMBINATIONS
// ============================================
document.addEventListener("keydown", (event) => {
    // Shift + Arrow Keys (faster movement)
    if (event.shiftKey && event.key.startsWith("Arrow")) {
        event.preventDefault();
        const fastMove = moveAmount * 3; // Move 3x faster
        
        switch(event.key) {
            case "ArrowUp":
                posY -= fastMove;
                break;
            case "ArrowDown":
                posY += fastMove;
                break;
            case "ArrowLeft":
                posX -= fastMove;
                break;
            case "ArrowRight":
                posX += fastMove;
                break;
        }
        
        myBox.style.transform = `translate(${posX}px, ${posY}px)`;
        posXDisplay.textContent = posX;
        posYDisplay.textContent = posY;
        
        logToDisplay("FAST MOVEMENT", 
            `Shift + ${event.key} - Moving ${fastMove}px!`);
    }
});

// ============================================
// KEY REPEAT DETECTION
// ============================================
document.addEventListener("keydown", (event) => {
    if (event.repeat) {
        console.log(`Key "${event.key}" is being held down (repeat: ${event.repeat})`);
    }
});

// ============================================
// COMPLETION LOG
// ============================================
console.log("✅ All KEYBOARD event listeners have been set up!");
console.log("\n📝 Try these KEYBOARD interactions:");
console.log("   ⌨️  Press any key to see it displayed");
console.log("   ⬆️⬇️⬅️➡️ Use Arrow Keys to move the box");
console.log("   ⚡ Hold Shift + Arrow Keys for faster movement");
console.log("   🔤 Type in the input field or textarea");
console.log("   ⎋  Press Escape to reset box position");
console.log("   💾 Press Ctrl + S to trigger save shortcut");
console.log("   🔧 Press Ctrl + K for custom shortcut");
console.log("   ␣  Press Spacebar to toggle box color");
console.log("\n🔍 Check the console for detailed keyboard event information!");
console.log("📊 Watch the Event Log and Status panels for live updates!");
console.log("\n💡 Keyboard Event Properties:");
console.log("   event.key - Character value (e.g., 'a', 'Enter')");
console.log("   event.code - Physical key code (e.g., 'KeyA', 'Enter')");
console.log("   event.ctrlKey, altKey, shiftKey - Modifier keys");