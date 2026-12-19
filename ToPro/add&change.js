//Example: Add and Change Elements with JavaScript

// ============================================
// STEP 1: CREATE THE ELEMENTS
// ============================================
const newH1 = document.createElement("h1");
const newH2 = document.createElement("h2");
const newList = document.createElement("li");

// ============================================
// STEP 2: ADD ATTRIBUTES/PROPERTIES & STYLING
// ============================================
newH1.textContent = "Hello World!";
newH1.id = "myId"; //adding an id attribute to the h1 element
newH1.className = "myClass"; //adding a class attribute to the h1 element
newH1.style.color = "blue"; //adding inline style - text color
newH1.style.backgroundColor = "yellow"; //adding inline style - background color
newH1.style.fontSize = "50px"; //adding inline style - font size
newH1.style.textAlign = "center"; //adding inline style - text alignment
newH1.style.padding = "20px"; //adding inline style - padding
newH1.style.margin = "10px"; //adding inline style - margin
newH1.style.border = "3px solid red"; //adding inline style - border
newH1.style.borderRadius = "10px"; //adding inline style - rounded corners

// Style the H2 element
newH2.textContent = "This is a new H2 element!";
newH2.style.color = "white";
newH2.style.backgroundColor = "darkblue";
newH2.style.padding = "15px";
newH2.style.textAlign = "center";
newH2.style.fontFamily = "Arial, sans-serif";

// Style the List Item
newList.textContent = "New List Item";
newList.className = "list-item";
newList.style.color = "green";
newList.style.fontWeight = "bold";
newList.style.padding = "5px";
newList.style.marginTop = "5px";

// ============================================
// STEP 3: APPEND ELEMENTS TO DOM
// ============================================

// append() - adds element as the last child
document.body.append(newH1); //append adds element to the end of the body (last child)

// prepend() - adds element as the first child
// document.body.prepend(newH2); //prepend adds element to the beginning of the body (first child)

// Append to a specific element by ID
// document.getElementById("box1").append(newH2); //append to end of box1

// Prepend to a specific element by ID
// document.getElementById("box1").prepend(newH2); //prepend to beginning of box1

// insertBefore() - inserts element before a reference element
const box2 = document.getElementById("box2");
document.body.insertBefore(newH2, box2); //insert newH2 before box2

// insertAdjacentElement() - flexible insertion method
// Positions: "beforebegin", "afterbegin", "beforeend", "afterend"
// document.body.insertAdjacentElement("afterbegin", newH2); //insert as first child of body

// ============================================
// USING querySelector (for classes and other selectors)
// ============================================
// document.querySelector(".box").append(newH2); //append to first element with class "box"
// document.querySelector(".box").prepend(newH2); //prepend to first element with class "box"

// ============================================
// WORKING WITH LIST ITEMS
// ============================================
// document.body.append(newList); //append list item to body

document.getElementById("myList").append(newList); //append to end of myList

// document.getElementById("myList").prepend(newList); //prepend to beginning of myList

// Insert list item before a specific element
// const orangeBox = document.getElementById("orangeBox");
// document.body.insertBefore(newList, orangeBox); //insert before orangeBox

// Insert before a specific list item
// const listItem2 = document.querySelector(".list-item");
// document.getElementById("myList").insertBefore(newList, listItem2); //insert before listItem2

// document.getElementById("myList").insertAdjacentElement("afterbegin", newList); //insert as first child

// ============================================
// STEP 4: MODIFYING EXISTING ELEMENTS
// ============================================

// Change text content
document.getElementById("box1").querySelector("p").textContent = "Box1 content changed!";

// Change HTML content
document.getElementById("box2").innerHTML = "<p><strong>Box2</strong> with <em>HTML</em> content!</p>";

// Add CSS classes
document.getElementById("box3").classList.add("highlight", "rounded");

// Remove CSS classes
// document.getElementById("box3").classList.remove("highlight");

// Toggle CSS classes
// document.getElementById("box3").classList.toggle("highlight");

// Change attributes
document.getElementById("apple").setAttribute("data-price", "2.50");
document.getElementById("orange").setAttribute("data-price", "3.00");

// ============================================
// STEP 5: STYLING EXISTING ELEMENTS
// ============================================

// Style box4
const box4 = document.getElementById("box4");
box4.style.backgroundColor = "lightgreen";
box4.style.border = "2px solid darkgreen";
box4.style.padding = "20px";
box4.style.borderRadius = "8px";
box4.style.margin = "10px 0";

// Style list items
const fruits = document.querySelectorAll("#myList li");
fruits.forEach((fruit, index) => {
    fruit.style.padding = "8px";
    fruit.style.margin = "5px 0";
    fruit.style.backgroundColor = index % 2 === 0 ? "#f0f0f0" : "#e0e0e0";
    fruit.style.borderLeft = "4px solid orange";
    fruit.style.cursor = "pointer";
    fruit.style.transition = "all 0.3s ease";
});

// ============================================
// STEP 6: REMOVE HTML ELEMENTS
// ============================================

// Remove elements from the DOM (commented out to preserve structure)
// document.getElementById("box1").remove(); //remove box1 from DOM
// document.querySelector(".box").remove(); //remove first element with class "box"

// ============================================
// ADDITIONAL METHODS
// ============================================

// replaceChild() - replace an existing child element
// const newParagraph = document.createElement("p");
// newParagraph.textContent = "Replacement paragraph";
// const box3 = document.getElementById("box3");
// const oldParagraph = box3.querySelector("p");
// box3.replaceChild(newParagraph, oldParagraph);

// cloneNode() - create a copy of an element
// const box1Clone = document.getElementById("box1").cloneNode(true);
// document.body.append(box1Clone);

console.log("✅ DOM manipulation complete!");