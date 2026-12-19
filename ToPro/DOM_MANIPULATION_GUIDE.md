# 🎨 Complete DOM Manipulation Guide

## 📚 Table of Contents
1. [Creating Elements](#creating-elements)
2. [Adding Attributes & Properties](#adding-attributes--properties)
3. [Styling Elements](#styling-elements)
4. [Inserting Elements](#inserting-elements)
5. [Modifying Elements](#modifying-elements)
6. [Removing Elements](#removing-elements)
7. [Working with Classes](#working-with-classes)
8. [Event Listeners](#event-listeners)

---

## 🔨 Creating Elements

### Basic Element Creation
```javascript
const newDiv = document.createElement("div");
const newParagraph = document.createElement("p");
const newButton = document.createElement("button");
const newImage = document.createElement("img");
const newLink = document.createElement("a");
```

### Element Types You Can Create
- **Text Elements**: `h1`, `h2`, `h3`, `p`, `span`
- **Container Elements**: `div`, `section`, `article`, `header`, `footer`
- **List Elements**: `ul`, `ol`, `li`
- **Form Elements**: `input`, `button`, `textarea`, `select`, `form`
- **Media Elements**: `img`, `video`, `audio`, `canvas`

---

## 🏷️ Adding Attributes & Properties

### Text Content
```javascript
element.textContent = "Hello World";  // Plain text only
element.innerText = "Hello World";    // Respects CSS styling
element.innerHTML = "<strong>Bold Text</strong>";  // Can include HTML
```

### Common Attributes
```javascript
// ID and Class
element.id = "myId";
element.className = "myClass anotherClass";

// Data Attributes
element.setAttribute("data-user-id", "123");
element.setAttribute("data-role", "admin");

// Links
link.href = "https://example.com";
link.target = "_blank";

// Images
image.src = "path/to/image.jpg";
image.alt = "Description of image";

// Forms
input.type = "text";
input.placeholder = "Enter your name";
input.value = "Default value";
input.disabled = true;
```

### Getting Attributes
```javascript
const value = element.getAttribute("data-user-id");
const hasAttr = element.hasAttribute("disabled");
element.removeAttribute("disabled");
```

---

## 🎨 Styling Elements

### Inline Styles (JavaScript)
```javascript
// Basic styles
element.style.color = "blue";
element.style.backgroundColor = "yellow";
element.style.fontSize = "20px";
element.style.fontFamily = "Arial, sans-serif";

// Box Model
element.style.width = "300px";
element.style.height = "200px";
element.style.padding = "20px";
element.style.margin = "10px auto";
element.style.border = "2px solid black";
element.style.borderRadius = "10px";

// Layout
element.style.display = "flex";
element.style.justifyContent = "center";
element.style.alignItems = "center";
element.style.position = "absolute";
element.style.top = "50px";
element.style.left = "100px";

// Visual Effects
element.style.opacity = "0.8";
element.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
element.style.transform = "rotate(45deg)";
element.style.transition = "all 0.3s ease";

// Text
element.style.textAlign = "center";
element.style.textDecoration = "underline";
element.style.fontWeight = "bold";
element.style.lineHeight = "1.6";
element.style.letterSpacing = "2px";
```

### Multiple Styles at Once
```javascript
Object.assign(element.style, {
    color: "white",
    backgroundColor: "darkblue",
    padding: "20px",
    borderRadius: "10px",
    fontSize: "18px"
});
```

### Getting Computed Styles
```javascript
const styles = window.getComputedStyle(element);
const color = styles.color;
const fontSize = styles.fontSize;
```

---

## 📍 Inserting Elements

### append() - Add as Last Child
```javascript
// Add to body
document.body.append(newElement);

// Add to specific element
document.getElementById("container").append(newElement);

// Add multiple elements
parentElement.append(child1, child2, child3);
```

### prepend() - Add as First Child
```javascript
document.body.prepend(newElement);
document.getElementById("container").prepend(newElement);
```

### insertBefore() - Insert Before Reference Element
```javascript
const referenceNode = document.getElementById("existingElement");
parentElement.insertBefore(newElement, referenceNode);
```

### insertAdjacentElement() - Flexible Insertion
```javascript
// Positions: beforebegin, afterbegin, beforeend, afterend

element.insertAdjacentElement("beforebegin", newElement); // Before element
element.insertAdjacentElement("afterbegin", newElement);  // First child
element.insertAdjacentElement("beforeend", newElement);   // Last child
element.insertAdjacentElement("afterend", newElement);    // After element
```

### insertAdjacentHTML() - Insert HTML String
```javascript
element.insertAdjacentHTML("beforeend", "<p>New paragraph</p>");
```

### Visual Guide
```
<!-- beforebegin -->
<div id="target">
  <!-- afterbegin -->
  existing content
  <!-- beforeend -->
</div>
<!-- afterend -->
```

---

## ✏️ Modifying Elements

### Changing Content
```javascript
// Change text
element.textContent = "New text";

// Change HTML
element.innerHTML = "<strong>Bold</strong> text";

// Append text
element.textContent += " More text";
```

### Changing Attributes
```javascript
element.setAttribute("class", "newClass");
element.setAttribute("data-id", "42");

// Direct property access (faster)
element.id = "newId";
element.className = "newClass";
element.src = "new-image.jpg";
```

### Replacing Elements
```javascript
const newElement = document.createElement("div");
oldElement.replaceWith(newElement);

// Or using parent
parent.replaceChild(newElement, oldElement);
```

### Cloning Elements
```javascript
// Shallow clone (element only)
const clone = element.cloneNode(false);

// Deep clone (element + all children)
const deepClone = element.cloneNode(true);

document.body.append(clone);
```

---

## 🗑️ Removing Elements

### remove() - Remove Element
```javascript
element.remove();
```

### removeChild() - Remove by Parent
```javascript
parent.removeChild(childElement);
```

### Clear All Children
```javascript
// Method 1: innerHTML
element.innerHTML = "";

// Method 2: Loop
while (element.firstChild) {
    element.removeChild(element.firstChild);
}

// Method 3: replaceChildren (modern)
element.replaceChildren();
```

---

## 🎭 Working with Classes

### classList Methods
```javascript
// Add classes
element.classList.add("active");
element.classList.add("highlight", "rounded");

// Remove classes
element.classList.remove("active");
element.classList.remove("highlight", "rounded");

// Toggle class
element.classList.toggle("active");  // Add if absent, remove if present

// Check if class exists
if (element.classList.contains("active")) {
    console.log("Element is active");
}

// Replace class
element.classList.replace("oldClass", "newClass");
```

### className Property
```javascript
// Set all classes (overwrites existing)
element.className = "class1 class2 class3";

// Get all classes
const allClasses = element.className;

// Add to existing classes
element.className += " newClass";
```

---

## 🎯 Event Listeners

### Adding Event Listeners
```javascript
// Click event
button.addEventListener("click", function() {
    console.log("Button clicked!");
});

// Mouse events
element.addEventListener("mouseenter", handleMouseEnter);
element.addEventListener("mouseleave", handleMouseLeave);

// Keyboard events
input.addEventListener("keydown", handleKeyPress);
input.addEventListener("input", handleInput);

// Form events
form.addEventListener("submit", handleSubmit);
```

### Event Handler Functions
```javascript
function handleClick(event) {
    // Prevent default behavior
    event.preventDefault();
    
    // Get the clicked element
    const target = event.target;
    
    // Stop event bubbling
    event.stopPropagation();
    
    console.log("Element clicked:", target);
}

button.addEventListener("click", handleClick);
```

### Removing Event Listeners
```javascript
button.removeEventListener("click", handleClick);
```

---

## 🎁 Complete Example

```javascript
// Create a card component
const card = document.createElement("div");
card.className = "card";

// Add heading
const heading = document.createElement("h3");
heading.textContent = "Card Title";
card.append(heading);

// Add paragraph
const text = document.createElement("p");
text.textContent = "This is the card description.";
card.append(text);

// Add button
const button = document.createElement("button");
button.textContent = "Click Me";
button.className = "btn";
card.append(button);

// Style the card
Object.assign(card.style, {
    padding: "20px",
    margin: "10px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    maxWidth: "300px"
});

// Add event listener
button.addEventListener("click", () => {
    alert("Button clicked!");
});

// Insert into DOM
document.body.append(card);
```

---

## 🚀 Best Practices

### 1. **Use DocumentFragment for Multiple Elements**
```javascript
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
    const li = document.createElement("li");
    li.textContent = `Item ${i}`;
    fragment.append(li);
}
document.getElementById("list").append(fragment);
```

### 2. **Cache DOM Queries**
```javascript
// ❌ Bad - queries DOM multiple times
for (let i = 0; i < 10; i++) {
    document.getElementById("list").append(item);
}

// ✅ Good - query once
const list = document.getElementById("list");
for (let i = 0; i < 10; i++) {
    list.append(item);
}
```

### 3. **Use CSS Classes for Styling**
```javascript
// ❌ Bad - inline styles are harder to maintain
element.style.color = "red";
element.style.fontSize = "20px";

// ✅ Good - use CSS classes
element.classList.add("highlighted");
```

### 4. **Event Delegation**
```javascript
// ❌ Bad - multiple listeners
document.querySelectorAll("li").forEach(li => {
    li.addEventListener("click", handleClick);
});

// ✅ Good - single listener on parent
document.getElementById("list").addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        handleClick(e);
    }
});
```

---

## 📝 Quick Reference Card

| Task | Method | Example |
|------|--------|---------|
| Create element | `createElement()` | `document.createElement("div")` |
| Set text | `textContent` | `element.textContent = "Hello"` |
| Set HTML | `innerHTML` | `element.innerHTML = "<b>Bold</b>"` |
| Add attribute | `setAttribute()` | `element.setAttribute("id", "myId")` |
| Add to end | `append()` | `parent.append(child)` |
| Add to start | `prepend()` | `parent.prepend(child)` |
| Remove | `remove()` | `element.remove()` |
| Add class | `classList.add()` | `element.classList.add("active")` |
| Toggle class | `classList.toggle()` | `element.classList.toggle("show")` |
| Style | `style` | `element.style.color = "red"` |
| Event | `addEventListener()` | `btn.addEventListener("click", fn)` |

---

## 🎓 Practice Projects

1. **Todo List**: Create, add, toggle, and delete tasks
2. **Dynamic Form**: Build forms with validation
3. **Image Gallery**: Create cards with images dynamically
4. **Quiz App**: Generate questions and check answers
5. **Shopping Cart**: Add/remove items with prices

Happy Coding! 🚀
