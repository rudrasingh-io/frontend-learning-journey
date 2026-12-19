# 🖱️ MOUSE & KEYBOARD EVENTS - COMPLETE GUIDE

## 📋 Project Structure

```
ToPro/
├── MouseEvent.html          # Interactive demo with styling
├── MouseEvent.js            # Event listener implementations
├── MOUSE_EVENTS_GUIDE.md    # This comprehensive guide
```

---

## 🎯 What Are Event Listeners?

**Event Listener**: A function that "listens" for specific events on HTML elements and executes code when those events occur.

**Syntax**:
```javascript
element.addEventListener(eventType, callbackFunction);
```

---

## 🖱️ Mouse Events

### Click Events

| Event | Description | When It Fires |
|-------|-------------|---------------|
| `click` | Single click | When left mouse button is clicked and released |
| `dblclick` | Double click | When element is double-clicked |
| `contextmenu` | Right click | When right mouse button is clicked |
| `mousedown` | Mouse button pressed | When any mouse button is pressed down |
| `mouseup` | Mouse button released | When any mouse button is released |

#### Example:
```javascript
element.addEventListener("click", (event) => {
    console.log("Element clicked!");
});

element.addEventListener("dblclick", (event) => {
    console.log("Element double-clicked!");
});

element.addEventListener("contextmenu", (event) => {
    event.preventDefault(); // Prevent default context menu
    console.log("Right-clicked!");
});
```

---

### Hover Events

| Event | Description | Bubbles? |
|-------|-------------|----------|
| `mouseenter` | Mouse enters element | ❌ No |
| `mouseleave` | Mouse leaves element | ❌ No |
| `mouseover` | Mouse over element | ✅ Yes |
| `mouseout` | Mouse out of element | ✅ Yes |

#### Differences:
- **mouseenter/mouseleave**: Don't bubble, only trigger on the element itself
- **mouseover/mouseout**: Bubble up to parent elements

#### Example:
```javascript
element.addEventListener("mouseenter", (event) => {
    event.target.style.backgroundColor = "lightblue";
});

element.addEventListener("mouseleave", (event) => {
    event.target.style.backgroundColor = "white";
});
```

---

### Mouse Movement

| Event | Description |
|-------|-------------|
| `mousemove` | Mouse moves over element |
| `wheel` | Mouse wheel scrolled |

#### Example:
```javascript
document.addEventListener("mousemove", (event) => {
    console.log(`X: ${event.clientX}, Y: ${event.clientY}`);
});
```

---

## ⌨️ Keyboard Events

| Event | Description | When It Fires |
|-------|-------------|---------------|
| `keydown` | Key pressed down | When key is first pressed (repeats if held) |
| `keyup` | Key released | When key is released |
| `keypress` | Key pressed | ⚠️ Deprecated - use `keydown` instead |

### Example:
```javascript
input.addEventListener("keydown", (event) => {
    console.log(`Key pressed: ${event.key}`);
    console.log(`Key code: ${event.code}`);
});

input.addEventListener("keyup", (event) => {
    console.log(`Key released: ${event.key}`);
});
```

---

## 🔍 Event Object Properties

### Common Properties (All Events)

| Property | Description | Example Value |
|----------|-------------|---------------|
| `event.type` | Type of event | "click", "keydown" |
| `event.target` | Element that triggered the event | `<button>` element |
| `event.currentTarget` | Element listener is attached to | `<div>` element |
| `event.timeStamp` | Time when event occurred | 1234567.89 |
| `event.bubbles` | Does event bubble? | true / false |
| `event.cancelable` | Can default be prevented? | true / false |

---

### Mouse Event Properties

| Property | Type | Description |
|----------|------|-------------|
| `event.clientX` | Number | X coordinate relative to viewport |
| `event.clientY` | Number | Y coordinate relative to viewport |
| `event.pageX` | Number | X coordinate relative to document |
| `event.pageY` | Number | Y coordinate relative to document |
| `event.screenX` | Number | X coordinate relative to screen |
| `event.screenY` | Number | Y coordinate relative to screen |
| `event.offsetX` | Number | X coordinate relative to target element |
| `event.offsetY` | Number | Y coordinate relative to target element |
| `event.button` | Number | Which button: 0=left, 1=middle, 2=right |
| `event.buttons` | Number | Bitmask of pressed buttons |
| `event.altKey` | Boolean | Was Alt key pressed? |
| `event.ctrlKey` | Boolean | Was Ctrl key pressed? |
| `event.shiftKey` | Boolean | Was Shift key pressed? |
| `event.metaKey` | Boolean | Was Meta/Windows key pressed? |

#### Example:
```javascript
element.addEventListener("click", (event) => {
    console.log("Coordinates:", event.clientX, event.clientY);
    console.log("Button:", event.button); // 0 = left, 1 = middle, 2 = right
    console.log("Ctrl pressed:", event.ctrlKey);
    console.log("Alt pressed:", event.altKey);
    console.log("Shift pressed:", event.shiftKey);
});
```

---

### Keyboard Event Properties

| Property | Type | Description | Example |
|----------|------|-------------|---------|
| `event.key` | String | Character value of key | "a", "Enter", "ArrowUp" |
| `event.code` | String | Physical key code | "KeyA", "Enter", "ArrowUp" |
| `event.keyCode` | Number | ⚠️ Deprecated numeric code | 65 |
| `event.charCode` | Number | ⚠️ Deprecated character code | 97 |
| `event.which` | Number | ⚠️ Deprecated key identifier | 65 |
| `event.altKey` | Boolean | Was Alt key pressed? | true / false |
| `event.ctrlKey` | Boolean | Was Ctrl key pressed? | true / false |
| `event.shiftKey` | Boolean | Was Shift key pressed? | true / false |
| `event.metaKey` | Boolean | Was Meta key pressed? | true / false |
| `event.repeat` | Boolean | Is key being held down? | true / false |

#### Example:
```javascript
input.addEventListener("keydown", (event) => {
    console.log("Key:", event.key);           // "a"
    console.log("Code:", event.code);         // "KeyA"
    console.log("Ctrl + A:", event.ctrlKey && event.key === "a");
    
    // Detect Enter key
    if (event.key === "Enter") {
        console.log("Enter pressed!");
    }
    
    // Detect arrow keys
    if (event.key === "ArrowUp") {
        console.log("Up arrow pressed!");
    }
});
```

---

## 🔧 Event Methods

### preventDefault()
Prevents the default action of an event.

```javascript
// Prevent link navigation
link.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Link clicked but navigation prevented");
});

// Prevent form submission
form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Form not submitted");
});

// Prevent context menu
element.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    console.log("Context menu prevented");
});
```

---

### stopPropagation()
Stops the event from bubbling up to parent elements.

```javascript
child.addEventListener("click", (event) => {
    event.stopPropagation();
    console.log("Click on child, won't bubble to parent");
});

parent.addEventListener("click", () => {
    console.log("This won't run if child is clicked");
});
```

---

### stopImmediatePropagation()
Stops the event from bubbling AND prevents other listeners on the same element.

```javascript
element.addEventListener("click", (event) => {
    event.stopImmediatePropagation();
    console.log("First listener");
});

element.addEventListener("click", () => {
    console.log("This won't run");
});
```

---

## 📝 Three Ways to Add Event Listeners

### 1. Named Function
```javascript
function handleClick(event) {
    console.log("Clicked!");
}
element.addEventListener("click", handleClick);

// Can be removed later
element.removeEventListener("click", handleClick);
```

**Pros**: Can be removed, reusable, easier to debug
**Cons**: More verbose

---

### 2. Anonymous Function
```javascript
element.addEventListener("click", function(event) {
    console.log("Clicked!");
});
```

**Pros**: Clear, self-contained
**Cons**: Cannot be removed, not reusable

---

### 3. Arrow Function
```javascript
element.addEventListener("click", (event) => {
    console.log("Clicked!");
});
```

**Pros**: Concise, modern syntax
**Cons**: Cannot be removed, different `this` binding

---

## 🗑️ Removing Event Listeners

To remove an event listener, you **must** use the same function reference:

```javascript
// ✅ Correct - Named function
function handleClick(event) {
    console.log("Clicked!");
}
element.addEventListener("click", handleClick);
element.removeEventListener("click", handleClick);

// ❌ Wrong - Anonymous function (can't be removed)
element.addEventListener("click", function() {
    console.log("Clicked!");
});
// No way to remove this!

// ❌ Wrong - Different function reference
element.addEventListener("click", function() {});
element.removeEventListener("click", function() {}); // Different function!
```

---

## 🎯 event.target vs event.currentTarget

```javascript
<div id="parent">
    <button id="child">Click Me</button>
</div>

parent.addEventListener("click", (event) => {
    console.log("target:", event.target);           // <button> (what was clicked)
    console.log("currentTarget:", event.currentTarget); // <div> (where listener is)
});
```

- **event.target**: The element that **triggered** the event (what you actually clicked)
- **event.currentTarget**: The element the listener is **attached to**

---

## 🌊 Event Bubbling & Capturing

### Event Flow:
```
CAPTURING PHASE (downward)
    ↓
   html
    ↓
   body
    ↓
   div
    ↓
TARGET PHASE
    ↓
  button ← Click happens here
    ↑
BUBBLING PHASE (upward)
    ↑
   div
    ↑
   body
    ↑
   html
```

### Example:
```javascript
// Bubbling (default) - from target up
element.addEventListener("click", handler);

// Capturing - from document down
element.addEventListener("click", handler, true);
// OR
element.addEventListener("click", handler, { capture: true });
```

---

## 🎪 Event Delegation

Instead of adding listeners to many elements, add one to a parent:

```javascript
// ❌ Bad - Many listeners
document.querySelectorAll("li").forEach(li => {
    li.addEventListener("click", handleClick);
});

// ✅ Good - One listener
document.getElementById("list").addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        console.log("List item clicked:", event.target.textContent);
    }
});
```

**Benefits**:
- Better performance
- Works with dynamically added elements
- Easier to manage

---

## 🛠️ Practical Examples

### 1. Hover Effect
```javascript
const box = document.getElementById("box");

box.addEventListener("mouseenter", () => {
    box.style.backgroundColor = "lightblue";
});

box.addEventListener("mouseleave", () => {
    box.style.backgroundColor = "white";
});
```

---

### 2. Track Mouse Position
```javascript
document.addEventListener("mousemove", (event) => {
    document.getElementById("x").textContent = event.clientX;
    document.getElementById("y").textContent = event.clientY;
});
```

---

### 3. Keyboard Shortcuts
```javascript
document.addEventListener("keydown", (event) => {
    // Ctrl + S to save
    if (event.ctrlKey && event.key === "s") {
        event.preventDefault();
        console.log("Save triggered!");
    }
    
    // Escape to close
    if (event.key === "Escape") {
        console.log("Close dialog");
    }
});
```

---

### 4. Form Validation
```javascript
const input = document.getElementById("email");

input.addEventListener("input", (event) => {
    const value = event.target.value;
    if (value.includes("@")) {
        input.style.borderColor = "green";
    } else {
        input.style.borderColor = "red";
    }
});
```

---

### 5. Prevent Multiple Clicks
```javascript
let isProcessing = false;

button.addEventListener("click", async () => {
    if (isProcessing) return;
    
    isProcessing = true;
    button.disabled = true;
    
    // Do something async
    await fetch("/api/submit");
    
    isProcessing = false;
    button.disabled = false;
});
```

---

## 🎓 Best Practices

### ✅ Do's

1. **Use addEventListener** instead of inline handlers
2. **Use named functions** if you need to remove listeners
3. **Use event delegation** for many similar elements
4. **Prevent default** when needed (forms, links)
5. **Check event properties** before acting
6. **Cache selectors** - don't query DOM repeatedly

### ❌ Don'ts

1. **Don't use inline event handlers** (`onclick="..."`)
2. **Don't forget to remove** listeners when done
3. **Don't add too many** listeners (use delegation)
4. **Don't block the UI** with heavy computations
5. **Don't ignore accessibility** - support keyboard navigation

---

## 🔑 Common Keyboard Keys

| Key Value | Description |
|-----------|-------------|
| `"Enter"` | Enter key |
| `"Escape"` | Escape key |
| `" "` | Spacebar |
| `"Tab"` | Tab key |
| `"Backspace"` | Backspace |
| `"Delete"` | Delete key |
| `"ArrowUp"` | Up arrow |
| `"ArrowDown"` | Down arrow |
| `"ArrowLeft"` | Left arrow |
| `"ArrowRight"` | Right arrow |
| `"Shift"` | Shift key |
| `"Control"` | Ctrl key |
| `"Alt"` | Alt key |
| `"Meta"` | Windows/Command key |

---

## 📚 Quick Reference

```javascript
// SELECT ELEMENT
const element = document.getElementById("myId");

// ADD EVENT LISTENER
element.addEventListener("click", (event) => {
    console.log("Clicked!");
});

// MOUSE POSITION
event.clientX, event.clientY

// KEYBOARD KEY
event.key, event.code

// MODIFIER KEYS
event.ctrlKey, event.altKey, event.shiftKey

// PREVENT DEFAULT
event.preventDefault();

// STOP BUBBLING
event.stopPropagation();

// REMOVE LISTENER
element.removeEventListener("click", functionName);
```

---

## 🎯 Practice Exercises

1. Create a button that changes color when clicked
2. Track mouse position and display coordinates
3. Create keyboard shortcuts (Ctrl+S, Ctrl+K, etc.)
4. Build a draggable element
5. Create a custom context menu
6. Build a keyboard-navigable menu
7. Create a form with live validation
8. Build a color picker with mouse events

---

**Happy Coding! 🚀**
