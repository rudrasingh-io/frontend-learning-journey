# 🖱️ MOUSE & KEYBOARD EVENTS - QUICK REFERENCE

## EVENT LISTENER SYNTAX
```javascript
element.addEventListener(eventType, callback)
element.removeEventListener(eventType, callback)
```

## MOUSE EVENTS

### Click Events
```javascript
element.addEventListener("click", callback)         // Single click
element.addEventListener("dblclick", callback)      // Double click
element.addEventListener("contextmenu", callback)   // Right click
element.addEventListener("mousedown", callback)     // Button pressed
element.addEventListener("mouseup", callback)       // Button released
```

### Hover Events
```javascript
element.addEventListener("mouseenter", callback)    // Mouse enters (no bubble)
element.addEventListener("mouseleave", callback)    // Mouse leaves (no bubble)
element.addEventListener("mouseover", callback)     // Mouse over (bubbles)
element.addEventListener("mouseout", callback)      // Mouse out (bubbles)
element.addEventListener("mousemove", callback)     // Mouse moves
```

## KEYBOARD EVENTS
```javascript
element.addEventListener("keydown", callback)       // Key pressed
element.addEventListener("keyup", callback)         // Key released
element.addEventListener("input", callback)         // Input changed
```

## MOUSE EVENT PROPERTIES
```javascript
event.clientX          // X coordinate (viewport)
event.clientY          // Y coordinate (viewport)
event.pageX            // X coordinate (document)
event.pageY            // Y coordinate (document)
event.button           // 0=left, 1=middle, 2=right
event.altKey           // Alt pressed?
event.ctrlKey          // Ctrl pressed?
event.shiftKey         // Shift pressed?
event.metaKey          // Meta/Win pressed?
```

## KEYBOARD EVENT PROPERTIES
```javascript
event.key              // "a", "Enter", "ArrowUp"
event.code             // "KeyA", "Enter", "ArrowUp"
event.keyCode          // Deprecated
event.altKey           // Alt pressed?
event.ctrlKey          // Ctrl pressed?
event.shiftKey         // Shift pressed?
event.repeat           // Key held down?
```

## COMMON EVENT PROPERTIES
```javascript
event.type             // "click", "keydown"
event.target           // Element that triggered
event.currentTarget    // Element listener attached to
event.timeStamp        // When event occurred
event.bubbles          // Does it bubble?
```

## EVENT METHODS
```javascript
event.preventDefault()              // Stop default action
event.stopPropagation()            // Stop bubbling
event.stopImmediatePropagation()   // Stop all handlers
```

## THREE WAYS TO ADD LISTENERS

### Named Function (Removable)
```javascript
function handleClick(event) {
    console.log("Clicked!");
}
element.addEventListener("click", handleClick)
element.removeEventListener("click", handleClick)
```

### Anonymous Function
```javascript
element.addEventListener("click", function(event) {
    console.log("Clicked!");
})
```

### Arrow Function
```javascript
element.addEventListener("click", (event) => {
    console.log("Clicked!");
})
```

## COMMON PATTERNS

### Hover Effect
```javascript
element.addEventListener("mouseenter", () => {
    element.style.backgroundColor = "blue"
})
element.addEventListener("mouseleave", () => {
    element.style.backgroundColor = "white"
})
```

### Track Mouse Position
```javascript
document.addEventListener("mousemove", (e) => {
    console.log(`X: ${e.clientX}, Y: ${e.clientY}`)
})
```

### Keyboard Shortcuts
```javascript
document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "s") {
        e.preventDefault()
        console.log("Save!")
    }
})
```

### Prevent Link
```javascript
link.addEventListener("click", (e) => {
    e.preventDefault()
    console.log("Navigation prevented")
})
```

### Event Delegation
```javascript
parent.addEventListener("click", (e) => {
    if (e.target.matches(".button")) {
        console.log("Button clicked")
    }
})
```

## COMMON KEYS
```javascript
"Enter", "Escape", " " (space), "Tab"
"Backspace", "Delete"
"ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"
"Shift", "Control", "Alt", "Meta"
"a", "b", "c", ... (letters)
"0", "1", "2", ... (numbers)
```

## MOUSE BUTTON VALUES
```javascript
0 = Left button
1 = Middle button (wheel)
2 = Right button
3 = Back button
4 = Forward button
```

## EVENT FLOW
```
CAPTURE (down) → TARGET → BUBBLE (up)
```

### Capture Phase
```javascript
element.addEventListener("click", handler, true)
// OR
element.addEventListener("click", handler, { capture: true })
```

### Bubble Phase (Default)
```javascript
element.addEventListener("click", handler)
```

## BEST PRACTICES
✅ Use addEventListener (not onclick)
✅ Use named functions for removable listeners
✅ Use event delegation for many elements
✅ Check event properties before acting
✅ Prevent default when needed
✅ Cache DOM queries

❌ Don't use inline handlers
❌ Don't add too many listeners
❌ Don't forget to remove listeners
❌ Don't block UI with heavy work

## EXAMPLES

### Button Click
```javascript
button.addEventListener("click", () => {
    alert("Clicked!")
})
```

### Input Validation
```javascript
input.addEventListener("input", (e) => {
    if (e.target.value.length < 3) {
        e.target.style.borderColor = "red"
    } else {
        e.target.style.borderColor = "green"
    }
})
```

### Drag Element
```javascript
let isDragging = false

element.addEventListener("mousedown", () => {
    isDragging = true
})

document.addEventListener("mousemove", (e) => {
    if (isDragging) {
        element.style.left = e.clientX + "px"
        element.style.top = e.clientY + "px"
    }
})

document.addEventListener("mouseup", () => {
    isDragging = false
})
```

### Custom Context Menu
```javascript
element.addEventListener("contextmenu", (e) => {
    e.preventDefault()
    customMenu.style.left = e.clientX + "px"
    customMenu.style.top = e.clientY + "px"
    customMenu.style.display = "block"
})
```

## DEBUGGING
```javascript
element.addEventListener("click", (event) => {
    console.log("Event:", event)
    console.log("Type:", event.type)
    console.log("Target:", event.target)
    console.log("Position:", event.clientX, event.clientY)
})
```
