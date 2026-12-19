// ============================================
// JAVASCRIPT OBJECTS GUIDE
// ============================================
/*
    OBJECTS IN JAVASCRIPT
    
    Definition:
    - A collection of related properties and/or methods
    - Can represent real-world objects (people, products, places)
    - Fundamental data structure in JavaScript
    
    Syntax: object = {key: value, function()}
    
    Key Concepts:
    1. Properties: key-value pairs that store data
    2. Methods: functions that define behavior
    3. Objects are mutable (can be changed)
    4. Objects are passed by reference
    5. Can be nested (objects within objects)
    
    Use Cases:
    ✓ Representing entities (users, products, etc.)
    ✓ Grouping related data and functionality
    ✓ Creating data structures
    ✓ Building complex applications
    ✓ API responses and configurations
*/

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║           JAVASCRIPT OBJECTS - EXAMPLES                   ║");
console.log("╚════════════════════════════════════════════════════════════╝");

// ============================================
// 1. CREATING OBJECTS
// ============================================

console.log("\n📌 1. CREATING OBJECTS");
console.log("=".repeat(70));

// Object syntax: { key: value, ... }
// Properties are separated by commas
// No comma after the last property

const person1 = {
    firstName: "Spongebob",     // comma after each property
    lastName: "Squarepants",
    age: 30,
    isEmployed: true,           // no comma for last property
    sayHello: function() {      // method (function inside object)
        console.log("Hi I am Spongebob!");
    },
    eat: () => console.log("I'm eating Krabby Patty") // ES6 arrow function
};

const person2 = {
    firstName: "Patrick",
    lastName: "Star",
    age: 42,
    isEmployed: false,
    sayHello: function() {
        console.log("Hi, I'm Patrick!");
    },
    eat: () => console.log("I'm eating a pizza")
};

console.log("\n1.1 Complete Objects:");
console.log("-".repeat(50));
console.log("Person 1:", person1);
console.log("Person 2:", person2);
console.log("✓ Objects created with properties and methods!");

// ============================================
// 2. ACCESSING OBJECT PROPERTIES
// ============================================

console.log("\n📌 2. ACCESSING OBJECT PROPERTIES");
console.log("=".repeat(70));

console.log("\n2.1 Dot Notation:");
console.log("-".repeat(50));
console.log("Person 1 Name:", person1.firstName, person1.lastName);
console.log("Person 2 Name:", person2.firstName, person2.lastName);
console.log("Person 1 Age:", person1.age);
console.log("Person 2 Age:", person2.age);
console.log("Person 1 Employed?", person1.isEmployed);
console.log("Person 2 Employed?", person2.isEmployed);
console.log("✓ Dot notation: object.propertyName");

console.log("\n2.2 Bracket Notation:");
console.log("-".repeat(50));
console.log("Person 1 First Name:", person1["firstName"]);
console.log("Person 2 Last Name:", person2["lastName"]);
console.log("✓ Bracket notation: object['propertyName']");

// ============================================
// 3. CALLING OBJECT METHODS
// ============================================

console.log("\n📌 3. CALLING OBJECT METHODS");
console.log("=".repeat(70));

console.log("\n3.1 Calling sayHello() Method:");
console.log("-".repeat(50));
// Syntax: object.methodName()
person1.sayHello();
person2.sayHello();
console.log("✓ Methods are called using object.methodName()");

console.log("\n3.2 Calling eat() Method:");
console.log("-".repeat(50));
person1.eat();
person2.eat();
console.log("✓ Arrow function methods work the same way!");

// ============================================
// 4. MODIFYING OBJECT PROPERTIES
// ============================================

console.log("\n📌 4. MODIFYING OBJECT PROPERTIES");
console.log("=".repeat(70));

console.log("\n4.1 Updating Existing Properties:");
console.log("-".repeat(50));
// Syntax: object.propertyName = newValue
console.log("Before - Person 1 Age:", person1.age);
console.log("Before - Person 2 Employed:", person2.isEmployed);

person1.age += 1;              // Happy Birthday Spongebob!
person2.isEmployed = true;     // Patrick got a job!

console.log("\nAfter Updates:");
console.log("Person 1 Age:", person1.age);
console.log("Person 2 Employed?", person2.isEmployed);
console.log("✓ Properties can be updated using assignment");

// ============================================
// 5. ADDING NEW PROPERTIES
// ============================================

console.log("\n📌 5. ADDING NEW PROPERTIES");
console.log("=".repeat(70));

console.log("\n5.1 Adding New Properties Dynamically:");
console.log("-".repeat(50));
// Syntax: object.newProperty = value
person1.hobby = "Jellyfishing";
person2.hobby = "Rock Collecting";

console.log("Person 1 Hobby:", person1.hobby);
console.log("Person 2 Hobby:", person2.hobby);
console.log("✓ New properties can be added anytime!");

console.log("\n5.2 Adding with Bracket Notation:");
console.log("-".repeat(50));
person1["favoriteFood"] = "Krabby Patty";
person2["favoriteFood"] = "Pizza";

console.log("Person 1 Favorite Food:", person1.favoriteFood);
console.log("Person 2 Favorite Food:", person2.favoriteFood);
console.log("✓ Both notations work for adding properties");

// ============================================
// 6. DELETING PROPERTIES
// ============================================

console.log("\n📌 6. DELETING PROPERTIES");
console.log("=".repeat(70));

console.log("\n6.1 Using delete Operator:");
console.log("-".repeat(50));
// Syntax: delete object.propertyName
console.log("Before deletion - Person 1 has isEmployed:", 'isEmployed' in person1);

delete person1.isEmployed;

console.log("After deletion - Person 1 has isEmployed:", 'isEmployed' in person1);
console.log("Person 1 after deletion:", person1);
console.log("✓ delete operator removes properties from objects");

// ============================================
// 7. CHECKING PROPERTY EXISTENCE
// ============================================

console.log("\n📌 7. CHECKING PROPERTY EXISTENCE");
console.log("=".repeat(70));

console.log("\n7.1 Using hasOwnProperty() Method:");
console.log("-".repeat(50));
// Syntax: object.hasOwnProperty('propertyName')
console.log("Does Person 1 have isEmployed?", person1.hasOwnProperty('isEmployed')); // false (deleted)
console.log("Does Person 2 have isEmployed?", person2.hasOwnProperty('isEmployed')); // true
console.log("Does Person 1 have hobby?", person1.hasOwnProperty('hobby')); // true
console.log("Does Person 2 have hobby?", person2.hasOwnProperty('hobby')); // true
console.log("✓ hasOwnProperty() checks for own properties");

console.log("\n7.2 Using 'in' Operator:");
console.log("-".repeat(50));
console.log("Does Person 1 have hobby?", 'hobby' in person1); // true
console.log("Does Person 2 have hobby?", 'hobby' in person2); // true
console.log("Does Person 1 have email?", 'email' in person1); // false
console.log("✓ 'in' operator also checks inherited properties");

// ============================================
// 8. LOOPING THROUGH OBJECT PROPERTIES
// ============================================

console.log("\n📌 8. LOOPING THROUGH OBJECT PROPERTIES");
console.log("=".repeat(70));

console.log("\n8.1 Using for...in Loop:");
console.log("-".repeat(50));
// Syntax: for (let key in object) { ... }
// key is a variable that holds each property name

console.log("Person 1 Properties:");
for (let key in person1) {
    console.log(`  ${key}: ${person1[key]}`);
}

console.log("\nPerson 2 Properties:");
for (let key in person2) {
    console.log(`  ${key}: ${person2[key]}`);
}
console.log("✓ for...in iterates over all enumerable properties");

// ============================================
// 9. OBJECT STATIC METHODS
// ============================================

console.log("\n📌 9. OBJECT STATIC METHODS");
console.log("=".repeat(70));

console.log("\n9.1 Object.keys() - Get Property Names:");
console.log("-".repeat(50));
// Object.keys() returns an array of property names (keys)
console.log("Person 1 Keys:", Object.keys(person1));
console.log("Person 2 Keys:", Object.keys(person2));
console.log("✓ Object.keys() returns array of keys");

console.log("\n9.2 Object.values() - Get Property Values:");
console.log("-".repeat(50));
// Object.values() returns an array of property values
console.log("Person 1 Values:", Object.values(person1));
console.log("Person 2 Values:", Object.values(person2));
console.log("✓ Object.values() returns array of values");

console.log("\n9.3 Object.entries() - Get Key-Value Pairs:");
console.log("-".repeat(50));
// Object.entries() returns an array of [key, value] pairs
console.log("Person 1 Entries:", Object.entries(person1));
console.log("Person 2 Entries:", Object.entries(person2));
console.log("✓ Object.entries() returns array of [key, value] arrays");

// ============================================
// 10. NESTED OBJECTS
// ============================================

console.log("\n📌 10. NESTED OBJECTS");
console.log("=".repeat(70));

console.log("\n10.1 Objects Within Objects:");
console.log("-".repeat(50));
// Objects can contain other objects as properties

const person3 = {
    firstName: "Sandy",
    lastName: "Cheeks",
    age: 32,
    address: {
        street: "123 Bikini Bottom",
        city: "Bikini Bottom",
        zip: "12345"
    }
};

console.log("Complete Person 3 Object:", person3);
console.log("\n✓ Objects can nest other objects!");

console.log("\n10.2 Accessing Nested Properties:");
console.log("-".repeat(50));
console.log("Full Address:", person3.address);
console.log("City:", person3.address.city);
console.log("Street:", person3.address.street);
console.log("Zip:", person3.address.zip);
console.log("✓ Use chaining to access nested properties: object.nested.property");

console.log("\n10.3 Nested with Bracket Notation:");
console.log("-".repeat(50));
console.log("City (bracket):", person3["address"]["city"]);
console.log("Street (bracket):", person3["address"]["street"]);
console.log("✓ Bracket notation also works with nested objects");

// ============================================
// 11. PRACTICAL EXAMPLES
// ============================================

console.log("\n📌 11. PRACTICAL EXAMPLES");
console.log("=".repeat(70));

console.log("\n11.1 Product Object:");
console.log("-".repeat(50));

const product = {
    id: 1,
    name: "Laptop",
    price: 999.99,
    inStock: true,
    specs: {
        cpu: "Intel i7",
        ram: "16GB",
        storage: "512GB SSD"
    },
    displayInfo: function() {
        return `${this.name} - $${this.price}`;
    }
};

console.log("Product:", product);
console.log("Product Info:", product.displayInfo());
console.log("CPU:", product.specs.cpu);
console.log("✓ Objects model real-world entities");

console.log("\n11.2 User Object with Methods:");
console.log("-".repeat(50));

const user = {
    username: "spongebob123",
    email: "spongebob@bikinibottom.com",
    isActive: true,
    login: function() {
        console.log(`${this.username} logged in`);
    },
    logout: function() {
        console.log(`${this.username} logged out`);
    }
};

console.log("User:", user);
user.login();
user.logout();
console.log("✓ Methods define object behavior");

// ============================================
// 12. OBJECT DESTRUCTURING (ES6+)
// ============================================

console.log("\n📌 12. OBJECT DESTRUCTURING (ES6+)");
console.log("=".repeat(70));

console.log("\n12.1 Basic Destructuring:");
console.log("-".repeat(50));

const person4 = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    city: "New York"
};

// Extract properties into variables
const { firstName, lastName, age } = person4;

console.log("Extracted variables:");
console.log("  firstName:", firstName);
console.log("  lastName:", lastName);
console.log("  age:", age);
console.log("✓ Destructuring provides clean syntax for extraction");

console.log("\n12.2 Destructuring with Aliases:");
console.log("-".repeat(50));

const { firstName: fName, lastName: lName } = person4;
console.log("  fName:", fName);
console.log("  lName:", lName);
console.log("✓ Use colon to rename variables");

// ============================================
// 13. SPREAD OPERATOR (ES6+)
// ============================================

console.log("\n📌 13. SPREAD OPERATOR (ES6+)");
console.log("=".repeat(70));

console.log("\n13.1 Copying Objects:");
console.log("-".repeat(50));

const original = { a: 1, b: 2, c: 3 };
const copy = { ...original };

console.log("Original:", original);
console.log("Copy:", copy);
console.log("✓ Spread operator creates shallow copies");

console.log("\n13.2 Merging Objects:");
console.log("-".repeat(50));

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2 };

console.log("Object 1:", obj1);
console.log("Object 2:", obj2);
console.log("Merged:", merged);
console.log("✓ Merge multiple objects into one");

console.log("\n13.3 Updating Properties:");
console.log("-".repeat(50));

const person5 = { name: "Alice", age: 25 };
const updatedPerson = { ...person5, age: 26, city: "Boston" };

console.log("Original:", person5);
console.log("Updated:", updatedPerson);
console.log("✓ Spread and update in one line");

// ============================================
// 14. SUMMARY
// ============================================

console.log("\n📌 14. SUMMARY");
console.log("=".repeat(70));

console.log("\n🎯 Key Takeaways:");
console.log("  ✓ Objects store related data and functionality");
console.log("  ✓ Use dot notation or bracket notation to access properties");
console.log("  ✓ Methods are functions inside objects");
console.log("  ✓ Objects are mutable and passed by reference");
console.log("  ✓ Can add, update, or delete properties dynamically");
console.log("  ✓ Use for...in to loop through properties");
console.log("  ✓ Object.keys(), Object.values(), Object.entries() are useful");
console.log("  ✓ Objects can be nested for complex structures");
console.log("  ✓ Destructuring and spread operator make code cleaner");
console.log("  ✓ Objects are fundamental to JavaScript programming");

console.log("\n💡 Best Practices:");
console.log("  • Use descriptive property names");
console.log("  • Use const for objects that won't be reassigned");
console.log("  • Prefer dot notation when possible");
console.log("  • Group related data in objects");
console.log("  • Use methods for object behaviors");
console.log("  • Consider destructuring for cleaner code");
console.log("  • Avoid deeply nested objects (affects readability)");

// ============================================
// END OF DEMONSTRATION
// ============================================

console.log("\n╔════════════════════════════════════════════════════════════╗");
console.log("║              END OF OBJECTS GUIDE                          ║");
console.log("╚════════════════════════════════════════════════════════════╝");
console.log("\n✨ Master JavaScript objects to build powerful applications!");
console.log("🚀 Next: Explore Classes, Prototypes, and Object-Oriented Programming!\n");
