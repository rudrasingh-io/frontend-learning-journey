# 🚀 DOM Quick Reference Guide

## 📌 Essential DOM Methods

### **Element Selection**

```javascript
// By ID (fastest, most specific)
document.getElementById('myId')

// By CSS Selector (most flexible)
document.querySelector('.myClass')          // First match
document.querySelectorAll('.myClass')       // All matches

// By Class Name (returns live HTMLCollection)
document.getElementsByClassName('myClass')

// By Tag Name (returns live HTMLCollection)
document.getElementsByTagName('div')
```

---

## 📝 Content Manipulation

```javascript
// TEXT ONLY (safest for plain text)
element.textContent = 'New text'

// HTML CONTENT (use with caution)
element.innerHTML = '<p>HTML content</p>'

// VISIBLE TEXT ONLY (respects CSS display)
element.innerText = 'Visible text'
```

**When to use which:**
- `textContent` → Setting plain text (no HTML)
- `innerHTML` → Setting HTML content with tags
- `innerText` → Getting visible text (what user sees)

---

## 🎨 Style Manipulation

```javascript
// Single style change
element.style.color = 'blue'
element.style.backgroundColor = 'yellow'    // Note: camelCase!
element.style.fontSize = '20px'
element.style.borderRadius = '10px'

// Multiple style changes (better performance)
const elem = document.getElementById('myId')
elem.style.color = 'red'
elem.style.padding = '20px'
elem.style.margin = '10px'
```

**CSS to JavaScript Property Names:**
- `background-color` → `backgroundColor`
- `font-size` → `fontSize`
- `border-radius` → `borderRadius`
- `margin-top` → `marginTop`

---

## 🔗 DOM Traversal

```javascript
const element = document.getElementById('myId')

// Going UP (to parent)
element.parentElement           // Parent element
element.parentNode             // Parent node (can be non-element)

// Going DOWN (to children)
element.children               // All child elements (HTMLCollection)
element.childNodes             // All child nodes (includes text)
element.firstElementChild      // First child element
element.lastElementChild       // Last child element

// Going SIDEWAYS (to siblings)
element.nextElementSibling     // Next sibling element
element.previousElementSibling // Previous sibling element
element.nextSibling           // Next sibling node (can be text)
element.previousSibling       // Previous sibling node (can be text)
```

**Use `Element` versions to skip text nodes!**

---

## 📦 Element Properties

```javascript
// Basic properties
element.id                     // Get/set ID
element.className              // Get/set class names
element.classList              // Advanced class manipulation
element.tagName                // Element tag name (uppercase)
element.nodeName               // Node name (uppercase)
element.nodeType               // Node type (1 = element)

// Content properties
element.textContent            // Text content
element.innerHTML              // HTML content
element.innerText              // Visible text

// Attributes
element.getAttribute('name')   // Get attribute
element.setAttribute('name', 'value')  // Set attribute
element.hasAttribute('name')   // Check if attribute exists
element.removeAttribute('name')  // Remove attribute
```

---

## 🎯 Class Manipulation

```javascript
// Modern way (use this!)
element.classList.add('newClass')
element.classList.remove('oldClass')
element.classList.toggle('activeClass')
element.classList.contains('myClass')  // Returns true/false
element.classList.replace('old', 'new')

// Old way (avoid)
element.className = 'newClass'  // Replaces ALL classes
```

---

## ➕ Creating & Adding Elements

```javascript
// Create new element
const newDiv = document.createElement('div')
newDiv.textContent = 'Hello'
newDiv.classList.add('myClass')

// Add to DOM
parentElement.appendChild(newDiv)        // Add as last child
parentElement.prepend(newDiv)           // Add as first child
parentElement.insertBefore(newDiv, referenceElement)

// Modern method
parentElement.append(newDiv)            // Can add multiple items
parentElement.after(newDiv)             // Insert after element
parentElement.before(newDiv)            // Insert before element
```

---

## 🗑️ Removing Elements

```javascript
// Modern way
element.remove()

// Old way
parentElement.removeChild(element)

// Remove all children
element.innerHTML = ''
// or
while (element.firstChild) {
    element.removeChild(element.firstChild)
}
```

---

## 📊 Document Properties

```javascript
// Document information
document.title                 // Page title
document.URL                   // Full URL
document.domain                // Domain name
document.characterSet          // Character encoding
document.contentType           // MIME type
document.doctype               // Doctype

// Document elements
document.head                  // <head> element
document.body                  // <body> element
document.documentElement       // <html> element

// Collections
document.forms                 // All forms
document.images                // All images
document.links                 // All links
document.scripts               // All scripts
```

---

## 🎪 Event Handling

```javascript
// Add event listener
element.addEventListener('click', function() {
    console.log('Clicked!')
})

// With arrow function
element.addEventListener('click', () => {
    console.log('Clicked!')
})

// With named function
function handleClick(event) {
    console.log('Clicked!', event.target)
}
element.addEventListener('click', handleClick)

// Remove event listener
element.removeEventListener('click', handleClick)

// Common events
'click'                        // Mouse click
'dblclick'                     // Double click
'mouseenter', 'mouseleave'     // Mouse hover
'keydown', 'keyup', 'keypress' // Keyboard
'submit'                       // Form submission
'input', 'change'              // Input changes
'load', 'DOMContentLoaded'     // Page loading
```

---

## ⚡ Performance Best Practices

### ✅ DO:

```javascript
// Cache DOM references
const element = document.getElementById('myId')
element.style.color = 'red'
element.style.fontSize = '20px'
element.textContent = 'Updated'

// Use DocumentFragment for multiple insertions
const fragment = document.createDocumentFragment()
for (let i = 0; i < 100; i++) {
    const div = document.createElement('div')
    div.textContent = `Item ${i}`
    fragment.appendChild(div)
}
container.appendChild(fragment)  // Single DOM operation!
```

### ❌ DON'T:

```javascript
// Query the same element multiple times
document.getElementById('myId').style.color = 'red'
document.getElementById('myId').style.fontSize = '20px'
document.getElementById('myId').textContent = 'Updated'

// Multiple DOM insertions in a loop
for (let i = 0; i < 100; i++) {
    const div = document.createElement('div')
    div.textContent = `Item ${i}`
    container.appendChild(div)  // 100 DOM operations!
}
```

---

## 🛡️ Safety Checks

```javascript
// Always check if element exists
const element = document.getElementById('myId')
if (element) {
    element.textContent = 'Safe to modify'
} else {
    console.log('Element not found')
}

// Optional chaining (modern)
element?.classList.add('active')
element?.addEventListener('click', handleClick)

// Nullish coalescing
const text = element?.textContent ?? 'Default text'
```

---

## 🔍 Debugging Tips

```javascript
// Log element as object (shows all properties)
console.dir(element)

// Log element as HTML
console.log(element)

// Check element existence
console.log('Element exists:', !!element)

// View all properties
console.table(element)

// Inspect parent chain
let current = element
while (current) {
    console.log(current.tagName)
    current = current.parentElement
}
```

---

## 📱 Common Patterns

### Toggle Visibility
```javascript
element.style.display = element.style.display === 'none' ? 'block' : 'none'
```

### Toggle Class
```javascript
element.classList.toggle('active')
```

### Get All Text from Element
```javascript
const text = element.textContent
```

### Clear All Children
```javascript
element.innerHTML = ''
```

### Clone Element
```javascript
const clone = element.cloneNode(true)  // true = deep clone
```

### Check if Element Contains Another
```javascript
if (parent.contains(child)) {
    console.log('Child is inside parent')
}
```

### Get Computed Style
```javascript
const style = window.getComputedStyle(element)
console.log(style.color)
console.log(style.fontSize)
```

---

## 🎯 Common Use Cases

### Show/Hide Modal
```javascript
const modal = document.getElementById('modal')
const openBtn = document.getElementById('openModal')
const closeBtn = document.getElementById('closeModal')

openBtn.addEventListener('click', () => {
    modal.style.display = 'block'
})

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none'
})
```

### Form Validation
```javascript
const form = document.getElementById('myForm')
const input = document.getElementById('email')

form.addEventListener('submit', (e) => {
    e.preventDefault()
    
    if (!input.value.includes('@')) {
        input.style.borderColor = 'red'
        alert('Invalid email')
    } else {
        console.log('Form submitted:', input.value)
    }
})
```

### Dynamic List
```javascript
const list = document.getElementById('list')
const addBtn = document.getElementById('addBtn')

addBtn.addEventListener('click', () => {
    const li = document.createElement('li')
    li.textContent = `Item ${list.children.length + 1}`
    list.appendChild(li)
})
```

---

## 🎓 Remember

1. **Cache references** - Store elements in variables
2. **Use querySelector()** - Modern and flexible
3. **Check existence** - Verify elements exist before using
4. **Batch changes** - Group multiple operations
5. **Event delegation** - Attach to parent when possible
6. **Use textContent** - Safer than innerHTML for text
7. **CamelCase** - CSS properties use camelCase in JS

---

**Keep this handy while coding! 📌**
