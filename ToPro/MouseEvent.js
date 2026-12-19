// ============================================
// MOUSE EVENTS - COMPLETE GUIDE
// ============================================
// Mouse Event Listener: Listen for mouse interactions to create interactive web pages
// 
// Common Mouse Events:
//   - Click Events: click, dblclick, contextmenu, mousedown, mouseup
//   - Hover Events: mouseenter, mouseleave, mouseover, mouseout
//   - Movement Events: mousemove, wheel
//
// Syntax: element.addEventListener(event, callback);
//         Can use: named function, anonymous function, or arrow function
//
// Mouse Event Object: Contains information about the event
//   - Position: clientX, clientY, pageX, pageY, screenX, screenY, offsetX, offsetY
//   - Buttons: button (0=left, 1=middle, 2=right), buttons
//   - Modifiers: altKey, ctrlKey, shiftKey, metaKey
//   - Info: type, target, currentTarget, timeStamp

// ============================================
// SELECT ELEMENTS
// ============================================
const myBox = document.getElementById("myBox");
const myButton = document.getElementById("myButton");
const myLink = document.getElementById("myLink");
const eventLog = document.getElementById("eventLog");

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
    
    // Limit to last 10 entries
    const entries = eventLog.querySelectorAll("div");
    if (entries.length > 10) {
        eventLog.removeChild(entries[entries.length - 1]);
    }
}

// ============================================
// CLICK EVENT WITH NAMED FUNCTION
// ============================================
function changeColor(event) {
    // Change box background
    myBox.style.backgroundColor = "lightblue";
    
    // Modify the clicked element (event.target)
    event.target.textContent = "Clicked! 🎉";
    event.target.style.color = "darkblue";
    event.target.style.fontWeight = "bold";
    
    // Log to display
    logToDisplay("CLICK", 
        `Position: (${event.clientX}, ${event.clientY}) | Button: ${event.button} (0=left, 1=middle, 2=right)`);
    
    // Note: event.target vs event.currentTarget
    // - event.target: The element that triggered the event (what was actually clicked)
    // - event.currentTarget: The element the event listener is attached to (myBox)
    // If there were nested elements, they could be different
    
    // Log detailed information to console
    console.log("=== CLICK EVENT ===");
    console.log("Event Type:", event.type);           // "click"
    console.log("Target Element:", event.target);     // The clicked element
    console.log("Current Target:", event.currentTarget); // myBox
    console.log("Mouse Position (viewport):", `X: ${event.clientX}, Y: ${event.clientY}`);
    console.log("Mouse Position (page):", `X: ${event.pageX}, Y: ${event.pageY}`);
    console.log("Mouse Position (screen):", `X: ${event.screenX}, Y: ${event.screenY}`);
    console.log("Button Clicked:", event.button);      // 0 = left, 1 = middle, 2 = right
    console.log("Alt Key Pressed:", event.altKey);     
    console.log("Ctrl Key Pressed:", event.ctrlKey);   
    console.log("Shift Key Pressed:", event.shiftKey); 
    console.log("Meta Key Pressed:", event.metaKey);
    console.log("Timestamp:", event.timeStamp);
    console.log("Full Event Object:", event);
}

// Attach click event listener to myBox
myBox.addEventListener("click", changeColor);

// ============================================
// MOUSE HOVER EVENTS (Anonymous & Arrow Functions)
// ============================================

// mouseenter - When mouse enters the element (doesn't bubble)
myBox.addEventListener("mouseenter", function(event) {
    event.target.style.backgroundColor = "lightgreen";
    event.target.textContent = "Mouse Entered! 🖱️";
    
    logToDisplay("MOUSEENTER", 
        `Mouse entered the box | Bubbles: ${event.bubbles} (false)`);
    
    console.log("=== MOUSEENTER EVENT ===");
    console.log("This event does NOT bubble to parent elements");
    console.log("Position:", event.clientX, event.clientY);
});

// mouseleave - When mouse leaves the element (doesn't bubble)
myBox.addEventListener("mouseleave", (event) => {
    event.target.style.backgroundColor = "lightcoral";
    event.target.textContent = "Mouse Left! 👋";
    
    logToDisplay("MOUSELEAVE", 
        `Mouse left the box | Bubbles: ${event.bubbles} (false)`);
    
    console.log("=== MOUSELEAVE EVENT ===");
    console.log("This event does NOT bubble to parent elements");
});

// mouseover - Similar to mouseenter but DOES bubble
myBox.addEventListener("mouseover", (event) => {
    logToDisplay("MOUSEOVER", 
        `Mouse over the box | Bubbles: ${event.bubbles} (true)`);
    
    console.log("=== MOUSEOVER EVENT ===");
    console.log("This event DOES bubble to parent elements");
    console.log("Target:", event.target);
});

// mouseout - Similar to mouseleave but DOES bubble
myBox.addEventListener("mouseout", (event) => {
    logToDisplay("MOUSEOUT", 
        `Mouse out of the box | Bubbles: ${event.bubbles} (true)`);
    
    console.log("=== MOUSEOUT EVENT ===");
    console.log("This event DOES bubble to parent elements");
});

// ============================================
// MOUSE MOVE EVENT - Track Mouse Coordinates
// ============================================
document.addEventListener("mousemove", (event) => {
    // Update coordinate display
    document.getElementById("mouseX").textContent = event.clientX;
    document.getElementById("mouseY").textContent = event.clientY;
});

// ============================================
// BUTTON MOUSE EVENTS
// ============================================
myButton.addEventListener("click", (event) => {
    logToDisplay("BUTTON CLICK", 
        `Button clicked at (${event.clientX}, ${event.clientY}) | Button: ${event.button}`);
    
    alert("Button Clicked! 🎯");
    console.log("=== BUTTON CLICK ===");
    console.log("Button was clicked at:", event.clientX, event.clientY);
});

// Button hover effects
myButton.addEventListener("mouseenter", (event) => {
    myButton.textContent = "Hovering! 🔥";
    
    logToDisplay("BUTTON MOUSEENTER", "Mouse entered the button area");
    
    console.log("Mouse entered button");
});

myButton.addEventListener("mouseleave", (event) => {
    myButton.textContent = "Click Me! ✔️";
    
    logToDisplay("BUTTON MOUSELEAVE", "Mouse left the button area");
    
    console.log("Mouse left button");
});

// ============================================
// MOUSE DOWN & UP EVENTS
// ============================================
myButton.addEventListener("mousedown", (event) => {
    logToDisplay("MOUSEDOWN", 
        `Mouse button pressed | Button: ${event.button} (0=left, 1=middle, 2=right)`);
    
    console.log("=== MOUSEDOWN EVENT ===");
    console.log("Button pressed:", event.button);
    console.log("This fires BEFORE click event");
});

myButton.addEventListener("mouseup", (event) => {
    logToDisplay("MOUSEUP", 
        `Mouse button released | Button: ${event.button}`);
    
    console.log("=== MOUSEUP EVENT ===");
    console.log("Button released:", event.button);
    console.log("This fires AFTER mousedown, BEFORE click");
});

// ============================================
// DOUBLE CLICK EVENT
// ============================================
myBox.addEventListener("dblclick", (event) => {
    event.target.style.backgroundColor = "gold";
    event.target.textContent = "Double Clicked! ⚡";
    
    logToDisplay("DBLCLICK", 
        `Box double-clicked at (${event.clientX}, ${event.clientY})`);
    
    console.log("=== DOUBLE CLICK EVENT ===");
    console.log("Box was double-clicked!");
    console.log("Position:", event.clientX, event.clientY);
    console.log("Time between clicks must be < 500ms");
});

// ============================================
// CONTEXT MENU (Right Click)
// ============================================
myBox.addEventListener("contextmenu", (event) => {
    event.preventDefault(); // Prevent default browser context menu
    event.target.style.backgroundColor = "orange";
    event.target.textContent = "Right Clicked! 🖱️";
    
    logToDisplay("CONTEXTMENU", 
        `Right-click detected at (${event.clientX}, ${event.clientY}) | Default prevented`);
    
    console.log("=== CONTEXT MENU EVENT (Right Click) ===");
    console.log("Right click detected!");
    console.log("Position:", event.clientX, event.clientY);
    console.log("Button:", event.button); // Should be 2 for right click
    console.log("Default context menu prevented");
    
    // Reset after 1 second
    setTimeout(() => {
        event.target.style.backgroundColor = "white";
        event.target.textContent = "Click Me! 👆";
    }, 1000);
});

// ============================================
// PREVENT DEFAULT BEHAVIOR (Link Click)
// ============================================
myLink.addEventListener("click", (event) => {
    // Prevent the link from navigating to the URL
    event.preventDefault();
    
    logToDisplay("LINK CLICK", 
        `Link clicked at (${event.clientX}, ${event.clientY}) | Navigation prevented`);
    
    console.log("=== LINK CLICK WITH PREVENT DEFAULT ===");
    console.log("Link clicked, but navigation prevented!");
    console.log("Default action (going to URL) was blocked");
    console.log("Link href:", event.target.href);
    
    alert("Link click prevented! The browser won't navigate to the URL.");
});

// ============================================
// REMOVE EVENT LISTENER (Example)
// ============================================
// To remove an event listener, you must pass the same function reference
// that was used to add it. That's why named functions are useful!

// Example:
// myBox.removeEventListener("click", changeColor);
// console.log("Click event listener removed from myBox");

// Note: You cannot remove anonymous functions or arrow functions
// because you don't have a reference to them!

// ============================================
// EVENT DELEGATION EXAMPLE
// ============================================
// Instead of adding listeners to multiple elements,
// add one listener to a parent and check the target

document.body.addEventListener("click", (event) => {
    console.log("Clicked element:", event.target.tagName);
    console.log("Click coordinates:", event.clientX, event.clientY);
});

// ============================================
// ADDITIONAL EVENT METHODS
// ============================================

// Stop event propagation (bubbling)
// event.stopPropagation(); // Prevents event from bubbling up to parent elements

// Stop immediate propagation
// event.stopImmediatePropagation(); // Prevents other listeners on same element from firing

// Get computed style
// const computedStyle = window.getComputedStyle(myBox);
// console.log("Background color:", computedStyle.backgroundColor);

// ============================================
// COMPLETION LOG
// ============================================
console.log("✅ All MOUSE event listeners have been set up!");
console.log("\n📝 Try these MOUSE interactions:");
console.log("   🖱️  Click the box (left button)");
console.log("   ⚡ Double-click the box");
console.log("   🖱️  Right-click the box (context menu)");
console.log("   👆 Hover over the box (enter/leave)");
console.log("   🔘 Click the button");
console.log("   🖱️  Mouse down/up on button");
console.log("   🔗 Click the link (preventDefault)");
console.log("   📍 Move your mouse around (watch coordinates)");
console.log("\n🔍 Check the console for detailed mouse event information!");
console.log("📊 Watch the Event Log panel for live updates!");
console.log("\n💡 Mouse Button Values:");
console.log("   0 = Left button");
console.log("   1 = Middle button (wheel)");
console.log("   2 = Right button");