// ============================================
// JAVASCRIPT "this" KEYWORD GUIDE
// ============================================
/*
    THE "this" KEYWORD IN JAVASCRIPT
    
    Definition:
    - A special keyword that refers to the object in the current execution context
    - The value of "this" depends on HOW and WHERE a function is called
    - NOT determined by where a function is defined
    
    Syntax: this.propertyName or this.methodName()
    
    Key Concepts:
    1. "this" refers to different objects depending on context
    2. In object methods, "this" refers to the object
    3. Arrow functions do NOT have their own "this"
    4. Arrow functions inherit "this" from the surrounding scope
    5. "this" can be explicitly set with call(), apply(), bind()
    
    Important Rules:
    ✓ Use regular functions for object methods if you need "this"
    ✓ Use arrow functions to preserve "this" from outer scope
    ✗ Don't use arrow functions as object methods expecting "this" to work
    ✗ Arrow functions inherit "this" from parent scope (not the object)
    
    Common Use Cases:
    - Object methods accessing object properties
    - Constructor functions creating instances
    - Event handlers referring to DOM elements
    - Explicit binding for callbacks
*/

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║        JAVASCRIPT 'this' KEYWORD - EXAMPLES                ║");
console.log("╚════════════════════════════════════════════════════════════╝");

// ============================================
// 1. "this" IN OBJECT METHODS
// ============================================

console.log("\n📌 1. 'this' IN OBJECT METHODS");
console.log("=".repeat(70));

console.log("\n1.1 Regular Functions in Objects:");
console.log("-".repeat(50));

// When using regular functions in object methods,
// "this" refers to the object that owns the method

const person1 = {
    name: "Spongebob",
    favFood: "hamburgers",
    // Regular function - "this" works correctly
    sayHello: function() {
        console.log("Hi! I am " + this.name);
    },
    eat: function() {
        console.log(this.name + " is eating " + this.favFood);
    }
};

const person2 = {
    name: "Patrick",
    favFood: "pizza",
    sayHello: function() {
        console.log("Hi! I am " + this.name);
    },
    eat: function() {
        console.log(this.name + " is eating " + this.favFood);
    },
    play: function() {
        console.log(this.name + " is playing");
    }
};

console.log("Person 1 methods:");
person1.sayHello();  // "this" refers to person1
person1.eat();       // "this" refers to person1

console.log("\nPerson 2 methods:");
person2.sayHello();  // "this" refers to person2
person2.eat();       // "this" refers to person2
person2.play();      // "this" refers to person2

console.log("\n✓ Regular functions have their own 'this' binding");
console.log("✓ 'this' refers to the object that called the method");

// ============================================
// 2. ARROW FUNCTIONS AND "this"
// ============================================

console.log("\n📌 2. ARROW FUNCTIONS AND 'this'");
console.log("=".repeat(70));

console.log("\n2.1 Why Arrow Functions Don't Work as Object Methods:");
console.log("-".repeat(50));

// Arrow functions do NOT have their own "this"
// They inherit "this" from the parent scope (lexical scoping)

const person3 = {
    name: "Sandy",
    favFood: "nuts",
    // ❌ Arrow function - "this" does NOT refer to the object
    sayHello: () => {
        console.log("Hi! I am " + this.name); // this.name is undefined
    },
    // ❌ Arrow function - "this" refers to global/window
    eat: () => {
        console.log(this.name + " is eating " + this.favFood); // undefined
    }
};

console.log("Person 3 with arrow functions:");
person3.sayHello(); // "this" is NOT person3!
person3.eat();      // "this" is NOT person3!

console.log("\n✗ Arrow functions inherit 'this' from outer scope");
console.log("✗ In this case, 'this' refers to the global object (window/global)");
console.log("✗ this.name and this.favFood are undefined");

console.log("\n2.2 Comparing Regular vs Arrow Functions:");
console.log("-".repeat(50));

const testObject = {
    name: "Test Object",
    regularFunction: function() {
        console.log("  Regular - 'this' is:", this.name);
    },
    arrowFunction: () => {
        console.log("  Arrow - 'this' is:", this.name);
    }
};

testObject.regularFunction(); // Works correctly
testObject.arrowFunction();   // Doesn't work as expected

console.log("\n✓ Use regular functions when you need 'this' to refer to the object");

// ============================================
// 3. "this" IN DIFFERENT CONTEXTS
// ============================================

console.log("\n📌 3. 'this' IN DIFFERENT CONTEXTS");
console.log("=".repeat(70));

console.log("\n3.1 Global Context:");
console.log("-".repeat(50));

// In the global scope, "this" refers to the global object
console.log("Global 'this':", typeof this);
console.log("✓ In browsers: 'this' = window");
console.log("✓ In Node.js: 'this' = global (or module.exports in modules)");

console.log("\n3.2 Inside Regular Function:");
console.log("-".repeat(50));

function regularFunction() {
    console.log("Inside regular function, 'this' is:", typeof this);
}
regularFunction();
console.log("✓ In non-strict mode: 'this' = global object");
console.log("✓ In strict mode: 'this' = undefined");

// ============================================
// 4. CONSTRUCTOR FUNCTIONS
// ============================================

console.log("\n📌 4. 'this' IN CONSTRUCTOR FUNCTIONS");
console.log("=".repeat(70));

console.log("\n4.1 Using Constructor Pattern:");
console.log("-".repeat(50));

// When using "new" keyword, "this" refers to the newly created object

function Person(name, age, occupation) {
    this.name = name;           // "this" = new object
    this.age = age;
    this.occupation = occupation;
    this.introduce = function() {
        console.log(`  Hi, I'm ${this.name}, ${this.age}, ${this.occupation}`);
    };
}

const alice = new Person("Alice", 25, "Developer");
const bob = new Person("Bob", 30, "Designer");

console.log("Creating instances with 'new':");
alice.introduce();    // "this" refers to alice
bob.introduce();      // "this" refers to bob

console.log("\n✓ The 'new' keyword creates a new object");
console.log("✓ 'this' inside constructor refers to that new object");

// ============================================
// 5. EXPLICIT BINDING: call(), apply(), bind()
// ============================================

console.log("\n📌 5. EXPLICIT BINDING: call(), apply(), bind()");
console.log("=".repeat(70));

console.log("\n5.1 Using call():");
console.log("-".repeat(50));

const person4 = {
    name: "John",
    greet: function(greeting, punctuation) {
        console.log(`  ${greeting}, I'm ${this.name}${punctuation}`);
    }
};

const person5 = {
    name: "Jane"
};

// call() - invoke function with specified "this" and arguments
console.log("Calling person4.greet with person5 as 'this':");
person4.greet.call(person5, "Hello", "!");
console.log("✓ call() sets 'this' explicitly and invokes immediately");

console.log("\n5.2 Using apply():");
console.log("-".repeat(50));

// apply() - same as call(), but arguments as array
console.log("Using apply() with arguments array:");
person4.greet.apply(person5, ["Hi", "!!"]);
console.log("✓ apply() is like call(), but takes arguments as array");

console.log("\n5.3 Using bind():");
console.log("-".repeat(50));

// bind() - creates new function with bound "this"
const boundGreet = person4.greet.bind(person5);
console.log("Created bound function, calling it:");
boundGreet("Hey", "...");
console.log("✓ bind() returns new function with permanent 'this' binding");

console.log("\n5.4 Practical Use Case - Callbacks:");
console.log("-".repeat(50));

const timer = {
    seconds: 0,
    start: function() {
        // Using bind() to preserve "this" in callback
        setInterval(function() {
            this.seconds++;
            console.log(`  Timer: ${this.seconds} seconds`);
        }.bind(this), 1000);
    }
};

console.log("✓ bind() is useful for preserving 'this' in callbacks");
console.log("✓ Alternative: use arrow functions (they inherit 'this')");

// ============================================
// 6. METHOD BORROWING
// ============================================

console.log("\n📌 6. METHOD BORROWING");
console.log("=".repeat(70));

console.log("\n6.1 Borrowing Methods from Other Objects:");
console.log("-".repeat(50));

const car = {
    brand: "Tesla",
    model: "Model 3",
    displayInfo: function() {
        console.log(`  ${this.brand} ${this.model}`);
    }
};

const bike = {
    brand: "Harley",
    model: "Sportster"
};

// Borrow car's method and use it with bike
console.log("Car's method:");
car.displayInfo();

console.log("Borrowing car's method for bike:");
car.displayInfo.call(bike);

console.log("\n✓ Methods can be borrowed and used with different objects");
console.log("✓ 'this' will refer to the object passed to call/apply");

// ============================================
// 7. "this" IN NESTED FUNCTIONS
// ============================================

console.log("\n📌 7. 'this' IN NESTED FUNCTIONS");
console.log("=".repeat(70));

console.log("\n7.1 Problem: Losing 'this' in Nested Functions:");
console.log("-".repeat(50));

const myObject = {
    name: "My Object",
    outerMethod: function() {
        console.log("  Outer method 'this':", this.name);
        
        // Traditional problem: "this" is lost in nested function
        function innerFunction() {
            console.log("  Inner function 'this':", this.name); // undefined
        }
        innerFunction();
    }
};

myObject.outerMethod();
console.log("✗ Nested regular functions lose the 'this' context");

console.log("\n7.2 Solution 1: Store 'this' in Variable:");
console.log("-".repeat(50));

const myObject2 = {
    name: "My Object 2",
    outerMethod: function() {
        const self = this; // Store "this" in variable
        console.log("  Outer method 'this':", this.name);
        
        function innerFunction() {
            console.log("  Inner function using 'self':", self.name);
        }
        innerFunction();
    }
};

myObject2.outerMethod();
console.log("✓ Old pattern: store 'this' in 'self' or 'that' variable");

console.log("\n7.3 Solution 2: Use Arrow Functions:");
console.log("-".repeat(50));

const myObject3 = {
    name: "My Object 3",
    outerMethod: function() {
        console.log("  Outer method 'this':", this.name);
        
        // Arrow function inherits "this" from outer scope
        const innerFunction = () => {
            console.log("  Inner arrow function 'this':", this.name);
        };
        innerFunction();
    }
};

myObject3.outerMethod();
console.log("✓ Modern solution: use arrow functions to preserve 'this'");

// ============================================
// 8. PRACTICAL EXAMPLES
// ============================================

console.log("\n📌 8. PRACTICAL EXAMPLES");
console.log("=".repeat(70));

console.log("\n8.1 Real-World Example: User Account:");
console.log("-".repeat(50));

const userAccount = {
    username: "spongebob123",
    email: "spongebob@bikinibottom.com",
    loginCount: 0,
    
    login: function() {
        this.loginCount++;
        console.log(`  ${this.username} logged in (${this.loginCount} times)`);
    },
    
    updateEmail: function(newEmail) {
        const oldEmail = this.email;
        this.email = newEmail;
        console.log(`  Email updated: ${oldEmail} → ${this.email}`);
    },
    
    displayInfo: function() {
        console.log(`  User: ${this.username} (${this.email})`);
    }
};

userAccount.login();
userAccount.login();
userAccount.displayInfo();
userAccount.updateEmail("spongebob@new.com");

console.log("✓ 'this' allows methods to access and modify object properties");

console.log("\n8.2 Real-World Example: Shopping Cart:");
console.log("-".repeat(50));

const shoppingCart = {
    items: [],
    total: 0,
    
    addItem: function(item, price) {
        this.items.push({ item, price });
        this.total += price;
        console.log(`  Added ${item} ($${price}). Total: $${this.total}`);
    },
    
    removeItem: function(index) {
        const removed = this.items.splice(index, 1)[0];
        this.total -= removed.price;
        console.log(`  Removed ${removed.item}. Total: $${this.total}`);
    },
    
    checkout: function() {
        console.log(`  Checking out ${this.items.length} items. Total: $${this.total}`);
        this.items = [];
        this.total = 0;
    }
};

shoppingCart.addItem("Pizza", 10);
shoppingCart.addItem("Burger", 8);
shoppingCart.checkout();

console.log("✓ 'this' enables encapsulation and data management");

// ============================================
// 9. SUMMARY
// ============================================

console.log("\n📌 9. SUMMARY");
console.log("=".repeat(70));

console.log("\n🎯 Key Takeaways:");
console.log("  ✓ 'this' refers to the object in the current execution context");
console.log("  ✓ In object methods, 'this' refers to the object");
console.log("  ✓ Arrow functions do NOT have their own 'this'");
console.log("  ✓ Arrow functions inherit 'this' from parent scope");
console.log("  ✓ Use regular functions for object methods");
console.log("  ✓ Use arrow functions to preserve outer 'this'");
console.log("  ✓ call(), apply(), bind() explicitly set 'this'");
console.log("  ✓ 'new' keyword makes 'this' refer to new object");
console.log("  ✓ Understanding 'this' is crucial for OOP in JavaScript");

console.log("\n💡 Best Practices:");
console.log("  • Use regular functions as object methods");
console.log("  • Use arrow functions for callbacks needing outer 'this'");
console.log("  • Use bind() when passing methods as callbacks");
console.log("  • Avoid arrow functions as object methods");
console.log("  • Remember: 'this' is determined by HOW function is called");
console.log("  • Use 'use strict' to catch 'this' mistakes");

console.log("\n🚫 Common Mistakes:");
console.log("  ✗ Using arrow functions as object methods");
console.log("  ✗ Forgetting to bind 'this' when passing methods as callbacks");
console.log("  ✗ Assuming 'this' always refers to the same thing");
console.log("  ✗ Not understanding arrow function behavior");

console.log("\n📊 Decision Guide:");
console.log("  Object methods → Regular function");
console.log("  Callbacks preserving 'this' → Arrow function");
console.log("  Array methods (map, filter) → Arrow function");
console.log("  Event handlers needing element → Regular function");
console.log("  Event handlers needing outer 'this' → Arrow function");
console.log("  Constructor functions → Regular function only");

// ============================================
// END OF DEMONSTRATION
// ============================================

console.log("\n╔════════════════════════════════════════════════════════════╗");
console.log("║            END OF 'this' KEYWORD GUIDE                     ║");
console.log("╚════════════════════════════════════════════════════════════╝");
console.log("\n✨ Master 'this' to unlock powerful object-oriented patterns!");
console.log("🚀 Next: Explore Classes, Prototypes, and Advanced OOP Concepts!\n");