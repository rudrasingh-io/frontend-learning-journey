// ============================================
// JAVASCRIPT CONSTRUCTORS GUIDE
// ============================================
/*
    CONSTRUCTORS IN JAVASCRIPT
    
    Definition:
    - A special function/method used to create and initialize objects
    - Acts as a blueprint for creating multiple similar objects
    - Uses the "new" keyword to create instances
    
    Syntax: function ConstructorName(params) { this.property = value; }
            const instance = new ConstructorName(args);
    
    Key Concepts:
    1. Constructors define properties and methods for objects
    2. Use "this" keyword to assign properties to the new object
    3. Constructor names conventionally start with capital letters
    4. The "new" keyword creates a new object instance
    5. Each instance has its own copy of properties
    6. Methods can be shared via prototype for efficiency
    
    Important Rules:
    ✓ Always use "new" keyword to create instances
    ✓ Use capital letter for constructor names (convention)
    ✓ Use "this" to refer to the object being created
    ✓ Add methods to prototype for memory efficiency
    ✗ Don't forget the "new" keyword (causes bugs)
    ✗ Don't use arrow functions as constructors (they can't be constructors)
    
    Use Cases:
    - Creating multiple objects with same structure
    - Object-oriented programming patterns
    - Building reusable templates for objects
    - Organizing related data and functionality
    - Creating instances with shared methods
*/

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║          JAVASCRIPT CONSTRUCTORS - EXAMPLES                ║");
console.log("╚════════════════════════════════════════════════════════════╝");

// ============================================
// 1. BASIC CONSTRUCTOR FUNCTION
// ============================================

console.log("\n📌 1. BASIC CONSTRUCTOR FUNCTION");
console.log("=".repeat(70));

console.log("\n1.1 Defining a Constructor:");
console.log("-".repeat(50));

// Constructor function for Car objects
// Convention: Constructor names start with capital letter
function Car(make, model, year, color) {
    // "this" refers to the new object being created
    this.make = make;
    this.model = model;
    this.year = year;
    this.color = color;
    this.drive = function() {
        console.log("Vroom Vroom!");
    };
}

console.log("✓ Car constructor defined");
console.log("✓ Takes 4 parameters: make, model, year, color");
console.log("✓ Creates properties using 'this' keyword");

console.log("\n1.2 Creating Instances with 'new' Keyword:");
console.log("-".repeat(50));

// Create instances using the "new" keyword
const car1 = new Car("Ford", "Mustang", 2024, "red");
const car2 = new Car("Chevrolet", "Camaro", 2025, "blue");
const car3 = new Car("Dodge", "Charger", 2026, "silver");

console.log("Created 3 car instances:");
console.log("  Car 1:", car1);
console.log("  Car 2:", car2);
console.log("  Car 3:", car3);
console.log("\n✓ Each instance is a separate object with its own properties");

// ============================================
// 2. ACCESSING INSTANCE PROPERTIES
// ============================================

console.log("\n📌 2. ACCESSING INSTANCE PROPERTIES");
console.log("=".repeat(70));

console.log("\n2.1 Car 1 Properties:");
console.log("-".repeat(50));
console.log("  Make:", car1.make);
console.log("  Model:", car1.model);
console.log("  Year:", car1.year);
console.log("  Color:", car1.color);
console.log("  Drive method:");
car1.drive();

console.log("\n2.2 Car 2 Properties:");
console.log("-".repeat(50));
console.log("  Make:", car2.make);
console.log("  Model:", car2.model);
console.log("  Year:", car2.year);
console.log("  Color:", car2.color);
console.log("  Drive method:");
car2.drive();

console.log("\n2.3 Car 3 Properties:");
console.log("-".repeat(50));
console.log("  Make:", car3.make);
console.log("  Model:", car3.model);
console.log("  Year:", car3.year);
console.log("  Color:", car3.color);
console.log("  Drive method:");
car3.drive();

console.log("\n✓ Each instance has unique property values");
console.log("✓ All instances have the same structure (make, model, year, color)");

// ============================================
// 3. CONSTRUCTOR WITH PROTOTYPE METHODS
// ============================================

console.log("\n📌 3. CONSTRUCTOR WITH PROTOTYPE METHODS");
console.log("=".repeat(70));

console.log("\n3.1 Better Approach - Methods on Prototype:");
console.log("-".repeat(50));

// Better practice: Add methods to prototype instead of inside constructor
// This way, all instances share the same method (memory efficient)

function Person(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
}

// Add methods to prototype - shared by all instances
Person.prototype.getFullName = function() {
    return this.firstName + " " + this.lastName;
};

Person.prototype.introduce = function() {
    return `Hi, I'm ${this.getFullName()}, ${this.age} years old`;
};

Person.prototype.haveBirthday = function() {
    this.age++;
    console.log(`  Happy Birthday! ${this.firstName} is now ${this.age}`);
};

const person1 = new Person("John", "Doe", 25);
const person2 = new Person("Jane", "Smith", 30);
const person3 = new Person("Bob", "Johnson", 35);

console.log("Person 1:", person1.introduce());
console.log("Person 2:", person2.introduce());
console.log("Person 3:", person3.introduce());

console.log("\n✓ Methods are defined on prototype (shared by all instances)");
console.log("✓ More memory efficient than defining methods in constructor");

console.log("\n3.2 Testing Shared Methods:");
console.log("-".repeat(50));
console.log("Are methods shared?", person1.introduce === person2.introduce);
console.log("✓ All instances use the same method reference");

// ============================================
// 4. THE "new" KEYWORD EXPLAINED
// ============================================

console.log("\n📌 4. THE 'new' KEYWORD EXPLAINED");
console.log("=".repeat(70));

console.log("\n4.1 What Happens When Using 'new':");
console.log("-".repeat(50));
console.log("  1. Creates a new empty object {}");
console.log("  2. Sets 'this' to point to the new object");
console.log("  3. Executes the constructor function");
console.log("  4. Returns the new object (automatically)");

console.log("\n4.2 Without 'new' - WRONG:");
console.log("-".repeat(50));

function TestConstructor(value) {
    this.value = value;
}

// Wrong way - forgetting "new"
const wrongInstance = TestConstructor("test");
console.log("  Result without 'new':", wrongInstance); // undefined
console.log("  ✗ Returns undefined, 'this' refers to global object!");

console.log("\n4.3 With 'new' - CORRECT:");
console.log("-".repeat(50));

// Correct way - using "new"
const correctInstance = new TestConstructor("test");
console.log("  Result with 'new':", correctInstance);
console.log("  ✓ Returns new object with properties!");

// ============================================
// 5. PRACTICAL EXAMPLE: PRODUCT CATALOG
// ============================================

console.log("\n📌 5. PRACTICAL EXAMPLE: PRODUCT CATALOG");
console.log("=".repeat(70));

console.log("\n5.1 Creating Product Constructor:");
console.log("-".repeat(50));

function Product(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.inStock = true;
}

// Add methods to prototype
Product.prototype.display = function() {
    const status = this.inStock ? "In Stock" : "Out of Stock";
    return `${this.name} ($${this.price}) - ${status}`;
};

Product.prototype.applyDiscount = function(percentage) {
    const discount = this.price * (percentage / 100);
    this.price = this.price - discount;
    console.log(`  ${this.name}: ${percentage}% off! New price: $${this.price.toFixed(2)}`);
};

Product.prototype.setOutOfStock = function() {
    this.inStock = false;
    console.log(`  ${this.name} is now out of stock`);
};

console.log("\n5.2 Creating Product Instances:");
console.log("-".repeat(50));

const laptop = new Product(1, "Laptop", 999.99, "Electronics");
const phone = new Product(2, "Smartphone", 699.99, "Electronics");
const headphones = new Product(3, "Headphones", 149.99, "Audio");
const keyboard = new Product(4, "Keyboard", 79.99, "Accessories");

console.log("Product Catalog:");
console.log("  1.", laptop.display());
console.log("  2.", phone.display());
console.log("  3.", headphones.display());
console.log("  4.", keyboard.display());

console.log("\n5.3 Using Product Methods:");
console.log("-".repeat(50));
laptop.applyDiscount(10);
phone.applyDiscount(15);
headphones.setOutOfStock();

console.log("\nUpdated Catalog:");
console.log("  1.", laptop.display());
console.log("  2.", phone.display());
console.log("  3.", headphones.display());

console.log("\n✓ Constructors enable creating multiple related objects easily");

// ============================================
// 6. CONSTRUCTOR WITH DEFAULT VALUES
// ============================================

console.log("\n📌 6. CONSTRUCTOR WITH DEFAULT VALUES");
console.log("=".repeat(70));

console.log("\n6.1 Using Default Parameters (ES6+):");
console.log("-".repeat(50));

function User(username, email, role = "user", isActive = true) {
    this.username = username;
    this.email = email;
    this.role = role;           // Default: "user"
    this.isActive = isActive;   // Default: true
    this.createdAt = new Date();
}

User.prototype.getInfo = function() {
    return `${this.username} (${this.role}) - ${this.isActive ? "Active" : "Inactive"}`;
};

const user1 = new User("john_doe", "john@example.com");
const user2 = new User("admin_user", "admin@example.com", "admin");
const user3 = new User("guest_user", "guest@example.com", "guest", false);

console.log("User 1:", user1.getInfo());
console.log("User 2:", user2.getInfo());
console.log("User 3:", user3.getInfo());

console.log("\n✓ Default parameters make constructors more flexible");

// ============================================
// 7. CONSTRUCTOR WITH VALIDATION
// ============================================

console.log("\n📌 7. CONSTRUCTOR WITH VALIDATION");
console.log("=".repeat(70));

console.log("\n7.1 Adding Input Validation:");
console.log("-".repeat(50));

function BankAccount(accountNumber, holderName, initialBalance) {
    // Validate inputs
    if (!accountNumber || !holderName) {
        throw new Error("Account number and holder name are required!");
    }
    if (initialBalance < 0) {
        throw new Error("Initial balance cannot be negative!");
    }
    
    this.accountNumber = accountNumber;
    this.holderName = holderName;
    this.balance = initialBalance || 0;
}

BankAccount.prototype.deposit = function(amount) {
    if (amount <= 0) {
        console.log(`  ✗ Invalid deposit amount: $${amount}`);
        return;
    }
    this.balance += amount;
    console.log(`  ✓ Deposited $${amount}. New balance: $${this.balance}`);
};

BankAccount.prototype.withdraw = function(amount) {
    if (amount <= 0) {
        console.log(`  ✗ Invalid withdrawal amount: $${amount}`);
        return;
    }
    if (amount > this.balance) {
        console.log(`  ✗ Insufficient funds. Balance: $${this.balance}`);
        return;
    }
    this.balance -= amount;
    console.log(`  ✓ Withdrew $${amount}. New balance: $${this.balance}`);
};

BankAccount.prototype.getBalance = function() {
    return `Account ${this.accountNumber} (${this.holderName}): $${this.balance}`;
};

try {
    const account1 = new BankAccount("ACC001", "Alice Johnson", 1000);
    const account2 = new BankAccount("ACC002", "Bob Smith", 500);
    
    console.log(account1.getBalance());
    console.log(account2.getBalance());
    
    console.log("\nTransactions:");
    account1.deposit(500);
    account1.withdraw(200);
    account2.deposit(1000);
    account2.withdraw(2000); // Will fail - insufficient funds
    
    console.log("\nFinal Balances:");
    console.log("  " + account1.getBalance());
    console.log("  " + account2.getBalance());
    
    console.log("\n✓ Validation ensures data integrity");
} catch (error) {
    console.log("Error:", error.message);
}

// ============================================
// 8. STATIC PROPERTIES AND METHODS
// ============================================

console.log("\n📌 8. STATIC PROPERTIES AND METHODS");
console.log("=".repeat(70));

console.log("\n8.1 Adding Static Properties:");
console.log("-".repeat(50));

function Counter(name) {
    this.name = name;
    this.count = 0;
    // Increment static counter
    Counter.totalInstances++;
}

// Static property - belongs to constructor, not instances
Counter.totalInstances = 0;

// Static method - called on constructor, not instances
Counter.getTotalInstances = function() {
    return Counter.totalInstances;
};

Counter.prototype.increment = function() {
    this.count++;
};

Counter.prototype.getCount = function() {
    return this.count;
};

const counter1 = new Counter("Counter A");
const counter2 = new Counter("Counter B");
const counter3 = new Counter("Counter C");

counter1.increment();
counter1.increment();
counter2.increment();

console.log(`${counter1.name}: ${counter1.getCount()} clicks`);
console.log(`${counter2.name}: ${counter2.getCount()} clicks`);
console.log(`${counter3.name}: ${counter3.getCount()} clicks`);
console.log(`\nTotal Counter Instances: ${Counter.getTotalInstances()}`);

console.log("\n✓ Static properties/methods belong to constructor, not instances");

// ============================================
// 9. COMPARING INSTANCES
// ============================================

console.log("\n📌 9. COMPARING INSTANCES");
console.log("=".repeat(70));

console.log("\n9.1 Instance Type Checking:");
console.log("-".repeat(50));

const myCar = new Car("Tesla", "Model 3", 2024, "white");
const myPerson = new Person("Alice", "Wonder", 25);

console.log("Is myCar a Car?", myCar instanceof Car);
console.log("Is myCar a Person?", myCar instanceof Person);
console.log("Is myPerson a Person?", myPerson instanceof Person);
console.log("Is myPerson a Car?", myPerson instanceof Car);

console.log("\n✓ Use 'instanceof' to check object type");

console.log("\n9.2 Constructor Property:");
console.log("-".repeat(50));
console.log("myCar constructor:", myCar.constructor.name);
console.log("myPerson constructor:", myPerson.constructor.name);

console.log("\n✓ Every instance has a 'constructor' property");

// ============================================
// 10. SUMMARY
// ============================================

console.log("\n📌 10. SUMMARY");
console.log("=".repeat(70));

console.log("\n🎯 Key Takeaways:");
console.log("  ✓ Constructors are blueprints for creating objects");
console.log("  ✓ Use 'new' keyword to create instances");
console.log("  ✓ 'this' refers to the object being created");
console.log("  ✓ Constructor names start with capital letters (convention)");
console.log("  ✓ Add methods to prototype for memory efficiency");
console.log("  ✓ Each instance has its own property values");
console.log("  ✓ All instances share prototype methods");
console.log("  ✓ Constructors enable object-oriented programming");
console.log("  ✓ Use default parameters for flexibility");
console.log("  ✓ Add validation to ensure data integrity");

console.log("\n💡 Best Practices:");
console.log("  • Always use 'new' keyword when creating instances");
console.log("  • Use capital letters for constructor names");
console.log("  • Define methods on prototype, not in constructor");
console.log("  • Add parameter validation when needed");
console.log("  • Use default parameters for optional values");
console.log("  • Consider ES6 classes for modern code");
console.log("  • Use static properties for shared data");
console.log("  • Document your constructors clearly");

console.log("\n🚫 Common Mistakes:");
console.log("  ✗ Forgetting the 'new' keyword");
console.log("  ✗ Defining methods inside constructor (memory waste)");
console.log("  ✗ Using arrow functions as constructors (won't work)");
console.log("  ✗ Not validating constructor parameters");
console.log("  ✗ Starting constructor names with lowercase");
console.log("  ✗ Returning values from constructor unnecessarily");

console.log("\n📊 When to Use Constructors:");
console.log("  ✓ Creating multiple objects with same structure");
console.log("  ✓ Building object-oriented applications");
console.log("  ✓ Need for inheritance and prototypes");
console.log("  ✓ Want to use instanceof for type checking");
console.log("  ✓ Creating reusable object templates");

console.log("\n🔄 Modern Alternative:");
console.log("  • ES6 Classes provide cleaner syntax");
console.log("  • Classes are syntactic sugar over constructors");
console.log("  • Both work the same way under the hood");
console.log("  • Choose based on project requirements");

// ============================================
// END OF DEMONSTRATION
// ============================================

console.log("\n╔════════════════════════════════════════════════════════════╗");
console.log("║          END OF CONSTRUCTORS GUIDE                         ║");
console.log("╚════════════════════════════════════════════════════════════╝");
console.log("\n✨ Master constructors to build scalable applications!");
console.log("🚀 Next: Explore ES6 Classes, Inheritance, and Advanced OOP!\n");