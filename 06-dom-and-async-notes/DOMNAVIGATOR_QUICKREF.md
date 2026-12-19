# 🧭 DOM Navigation - Quick Reference Card

## 📋 Navigation Properties Cheat Sheet

### ⬆️ GOING UP (To Parent)

```javascript
element.parentElement        // Parent element node
element.parentNode          // Parent node (any type)
```

**Use Case:** Access container, apply styles to parent, check hierarchy

---

### ⬇️ GOING DOWN (To Children)

```javascript
// Single Child Access
element.firstElementChild   // First child element
element.lastElementChild    // Last child element
element.firstChild          // First child node (includes text)
element.lastChild           // Last child node (includes text)

// Multiple Children Access
element.children            // HTMLCollection of all child elements
element.childNodes          // NodeList of all child nodes (includes text)
element.children.length     // Number of child elements
```

**Use Case:** Access specific child, loop through children, count elements

---

### ↔️ GOING SIDEWAYS (To Siblings)

```javascript
element.nextElementSibling     // Next sibling element
element.previousElementSibling // Previous sibling element
element.nextSibling           // Next sibling node (includes text)
element.previousSibling       // Previous sibling node (includes text)
```

**Use Case:** Navigate between list items, toggle adjacent elements

---

## 🎯 Common Patterns

### **Pattern 1: Loop Through All Children**
```javascript
const parent = document.getElementById('myList');
for (let child of parent.children) {
    console.log(child.textContent);
    child.style.color = 'blue';
}
```

### **Pattern 2: Find First and Last**
```javascript
const first = parent.firstElementChild;
const last = parent.lastElementChild;

first.classList.add('first');
last.classList.add('last');
```

### **Pattern 3: Navigate Between Siblings**
```javascript
const current = document.getElementById('item2');
const prev = current.previousElementSibling;
const next = current.nextElementSibling;

if (prev) prev.style.backgroundColor = 'yellow';
if (next) next.style.backgroundColor = 'lightblue';
```

### **Pattern 4: Access Parent Container**
```javascript
const item = document.querySelector('.item');
const container = item.parentElement;
container.style.border = '2px solid red';
```

### **Pattern 5: Chain Navigation**
```javascript
// Go to parent, then to next sibling, then to first child
const target = element
    .parentElement
    .nextElementSibling
    ?.firstElementChild;
```

### **Pattern 6: Get All Siblings**
```javascript
function getAllSiblings(element) {
    return [...element.parentElement.children]
        .filter(child => child !== element);
}
```

### **Pattern 7: Safe Navigation**
```javascript
// Check before accessing
if (element.firstElementChild) {
    element.firstElementChild.style.color = 'red';
}

// Or use optional chaining
element.firstElementChild?.style.color = 'red';
```

---

## ⚡ Quick Tips

### ✅ **DO:**
- Use `Element` versions (`firstElementChild`, `nextElementSibling`)
- Always check for `null` before accessing
- Cache navigated elements in variables
- Use optional chaining (`?.`) for safety

### ❌ **DON'T:**
- Don't use `firstChild` (includes text nodes)
- Don't navigate without null checks
- Don't query the same element repeatedly

---

## 🔑 Element vs Node

| Task | Use This | Not This |
|------|----------|----------|
| First child element | `firstElementChild` | `firstChild` |
| Last child element | `lastElementChild` | `lastChild` |
| Next sibling element | `nextElementSibling` | `nextSibling` |
| Previous sibling element | `previousElementSibling` | `previousSibling` |
| All child elements | `children` | `childNodes` |

**Why?** Element versions skip text nodes (whitespace, line breaks)

---

## 💻 Console Debugging

```javascript
// Inspect element and its relationships
const el = document.getElementById('myElement');

console.log('Element:', el);
console.log('Parent:', el.parentElement);
console.log('Children:', el.children.length);
console.log('First Child:', el.firstElementChild?.textContent);
console.log('Last Child:', el.lastElementChild?.textContent);
console.log('Next Sibling:', el.nextElementSibling?.textContent);
console.log('Previous Sibling:', el.previousElementSibling?.textContent);

// View all properties
console.dir(el);
```

---

## 🎨 Visual Example

```
ul#myList (parent)
├── li [0] ← firstElementChild
│   ├── nextElementSibling →
│   └── previousElementSibling → null
│
├── li [1] ← children[1]
│   ├── nextElementSibling →
│   └── previousElementSibling ←
│
└── li [2] ← lastElementChild
    ├── nextElementSibling → null
    └── previousElementSibling ←
```

---

## 🚀 Real-World Examples

### **Example 1: Accordion Menu**
```javascript
const headers = document.querySelectorAll('.accordion-header');
headers.forEach(header => {
    header.addEventListener('click', () => {
        const content = header.nextElementSibling;
        content.classList.toggle('open');
    });
});
```

### **Example 2: Tab Navigation**
```javascript
const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        // Remove active from all siblings
        const parent = tab.parentElement;
        for (let child of parent.children) {
            child.classList.remove('active');
        }
        // Add active to clicked tab
        tab.classList.add('active');
    });
});
```

### **Example 3: List Item Controls**
```javascript
document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove parent list item
        btn.parentElement.remove();
    });
});
```

### **Example 4: Highlight Current Section**
```javascript
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        // Remove active from all siblings
        let sibling = this.parentElement.firstElementChild;
        while (sibling) {
            sibling.classList.remove('active');
            sibling = sibling.nextElementSibling;
        }
        // Add active to current
        this.classList.add('active');
    });
});
```

---

## 📊 Performance Tips

```javascript
// ❌ BAD - Queries DOM multiple times
for (let i = 0; i < 10; i++) {
    document.getElementById('list').children[i].style.color = 'red';
}

// ✅ GOOD - Cache the parent
const list = document.getElementById('list');
for (let i = 0; i < 10; i++) {
    list.children[i].style.color = 'red';
}

// ✅ BETTER - Use for...of with cached reference
const list = document.getElementById('list');
for (let child of list.children) {
    child.style.color = 'red';
}
```

---

## 🛡️ Safety Checks

```javascript
// Check if element exists
if (element) {
    // Check if has children
    if (element.children.length > 0) {
        const first = element.firstElementChild;
        first.style.color = 'red';
    }
}

// Modern approach with optional chaining
element?.firstElementChild?.style?.color = 'red';

// Check if sibling exists
if (element.nextElementSibling) {
    element.nextElementSibling.classList.add('next');
}
```

---

## 🎓 Common Scenarios

| Scenario | Code |
|----------|------|
| Get parent | `element.parentElement` |
| Get first child | `element.firstElementChild` |
| Get last child | `element.lastElementChild` |
| Get next item | `element.nextElementSibling` |
| Get previous item | `element.previousElementSibling` |
| Count children | `element.children.length` |
| Loop children | `for (let child of element.children)` |
| Check if has children | `element.children.length > 0` |
| Get all siblings | `[...element.parentElement.children].filter(c => c !== element)` |
| Check parent | `element.parentElement !== null` |

---

## 🔗 Method Chaining

```javascript
// Navigate complex structures
const target = document.getElementById('start')
    .parentElement                    // Go up to parent
    .nextElementSibling              // Move to next sibling
    ?.firstElementChild;             // Get first child (safe)

// Build breadcrumb path
let path = [];
let current = element;
while (current && current !== document.body) {
    path.unshift(current.tagName);
    current = current.parentElement;
}
console.log(path.join(' > '));
```

---

## 📝 Quick Test Script

```javascript
// Test navigation on any element
function testNavigation(elementId) {
    const el = document.getElementById(elementId);
    
    console.log('=== Navigation Test ===');
    console.log('Element:', el?.tagName);
    console.log('Parent:', el?.parentElement?.tagName);
    console.log('Children:', el?.children.length);
    console.log('First:', el?.firstElementChild?.textContent);
    console.log('Last:', el?.lastElementChild?.textContent);
    console.log('Next:', el?.nextElementSibling?.textContent);
    console.log('Previous:', el?.previousElementSibling?.textContent);
}

// Usage
testNavigation('myElement');
```

---

**Keep this handy while coding! 🚀**

*Quick reference for DOM Navigation in JavaScript*
