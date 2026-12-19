# 🚀 DOM Manipulation Quick Reference

## CREATE ELEMENTS
```javascript
document.createElement("div")
document.createElement("p")
document.createElement("button")
```

## SELECT ELEMENTS
```javascript
document.getElementById("id")
document.querySelector(".class")
document.querySelectorAll(".class")
document.getElementsByClassName("class")
document.getElementsByTagName("div")
```

## ADD CONTENT
```javascript
element.textContent = "text"
element.innerHTML = "<b>HTML</b>"
element.innerText = "text"
```

## INSERT ELEMENTS
```javascript
parent.append(child)              // Last child
parent.prepend(child)             // First child
parent.insertBefore(new, ref)     // Before reference
element.insertAdjacentElement(pos, elem)
```

## MODIFY ATTRIBUTES
```javascript
element.id = "myId"
element.className = "myClass"
element.setAttribute("name", "value")
element.getAttribute("name")
element.removeAttribute("name")
element.hasAttribute("name")
```

## STYLING
```javascript
element.style.color = "red"
element.style.backgroundColor = "blue"
element.style.fontSize = "20px"
element.style.padding = "10px"
element.style.margin = "10px"
element.style.border = "1px solid black"
element.style.display = "none"
```

## CSS CLASSES
```javascript
element.classList.add("class")
element.classList.remove("class")
element.classList.toggle("class")
element.classList.contains("class")
element.classList.replace("old", "new")
```

## REMOVE ELEMENTS
```javascript
element.remove()
parent.removeChild(child)
element.innerHTML = ""
element.replaceChildren()
```

## EVENT LISTENERS
```javascript
element.addEventListener("click", function)
element.addEventListener("mouseover", handler)
element.removeEventListener("click", function)
```

## COMMON EVENTS
- click, dblclick
- mouseenter, mouseleave, mouseover
- keydown, keyup, keypress
- submit, input, change, focus, blur
- load, DOMContentLoaded

## NAVIGATION
```javascript
element.parentElement
element.children
element.firstElementChild
element.lastElementChild
element.nextElementSibling
element.previousElementSibling
```

## CLONE & REPLACE
```javascript
element.cloneNode(true)           // Deep clone
element.cloneNode(false)          // Shallow
element.replaceWith(newElement)
parent.replaceChild(new, old)
```

## POSITIONS (insertAdjacentElement)
- "beforebegin" - Before element
- "afterbegin" - First child
- "beforeend" - Last child
- "afterend" - After element

## COMMON PROPERTIES
```javascript
element.value                     // Form inputs
element.checked                   // Checkboxes
element.disabled                  // Form elements
element.src                       // Images
element.href                      // Links
```

## STYLE PROPERTIES (camelCase)
- backgroundColor
- fontSize
- fontWeight
- textAlign
- marginTop
- paddingLeft
- borderRadius
- boxShadow

## BEST PRACTICES
✅ Cache DOM queries
✅ Use classList over className
✅ Use textContent for plain text
✅ Use DocumentFragment for bulk
✅ Event delegation for lists
✅ Avoid inline styles when possible
✅ Use data-* attributes for custom data

## PERFORMANCE TIPS
❌ Don't query DOM repeatedly
❌ Don't modify styles in loops
❌ Don't use innerHTML for text
✅ Cache element references
✅ Use DocumentFragment
✅ Batch DOM changes
✅ Use CSS classes for styling
