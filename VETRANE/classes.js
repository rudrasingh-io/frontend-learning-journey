// ╔═══════════════════════════════════════════════════════════════╗
// ║           JAVASCRIPT ES6 CLASSES - COMPREHENSIVE GUIDE        ║
// ╚═══════════════════════════════════════════════════════════════╝

console.log("\n╔═══════════════════════════════════════════════════════════════╗");
console.log("║           JAVASCRIPT ES6 CLASSES - CONSOLE EXAMPLES           ║");
console.log("╚═══════════════════════════════════════════════════════════════╝\n");

// ═══════════════════════════════════════════════════════════════
// 1. WHAT ARE CLASSES?
// ═══════════════════════════════════════════════════════════════
console.log("📚 1. WHAT ARE CLASSES?");
console.log("─────────────────────────────────────────────────────────────────");
console.log("💡 Classes are ES6 templates for creating objects.");
console.log("   They provide cleaner syntax than constructor functions.");
console.log("   Classes support OOP concepts like inheritance & encapsulation.\n");

console.log("✅ Key Features:");
console.log("   • No 'function' keyword needed for methods");
console.log("   • Cleaner and more structured syntax");
console.log("   • Built-in inheritance with 'extends'");
console.log("   • Support for static methods");
console.log("   • Getters and setters\n");


// ═══════════════════════════════════════════════════════════════
// 2. BASIC CLASS STRUCTURE
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🏗️  2. BASIC CLASS STRUCTURE");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    // Method - no 'function' keyword needed
    displayProduct() {
        console.log(`   📦 Product: ${this.name}`);
        console.log(`   💰 Price: $${this.price.toFixed(2)}`);
    }

    calculateTotal(salesTax) {
        return this.price + (this.price * salesTax);
    }
}

console.log("📌 Creating Product instances with 'new' keyword:\n");

const salesTax = 0.07; // 7% sales tax

const product1 = new Product("Shirt", 19.99);
const product2 = new Product("Pants", 22.50);
const product3 = new Product("Underwear", 100.00);

console.log("Product 1:");
product1.displayProduct();
const total1 = product1.calculateTotal(salesTax);
console.log(`   💳 Total with tax (7%): $${total1.toFixed(2)}\n`);

console.log("Product 2:");
product2.displayProduct();
const total2 = product2.calculateTotal(salesTax);
console.log(`   💳 Total with tax (7%): $${total2.toFixed(2)}\n`);

console.log("Product 3:");
product3.displayProduct();
const total3 = product3.calculateTotal(salesTax);
console.log(`   💳 Total with tax (7%): $${total3.toFixed(2)}\n`);


// ═══════════════════════════════════════════════════════════════
// 3. CLASS WITH MULTIPLE METHODS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔧 3. CLASS WITH MULTIPLE METHODS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class Calculator {
    constructor(brand) {
        this.brand = brand;
    }

    add(a, b) {
        return a + b;
    }

    subtract(a, b) {
        return a - b;
    }

    multiply(a, b) {
        return a * b;
    }

    divide(a, b) {
        if (b === 0) return "Cannot divide by zero!";
        return a / b;
    }
}

const calc = new Calculator("Casio FX-991");
console.log(`📱 Calculator: ${calc.brand}\n`);
console.log(`   10 + 5 = ${calc.add(10, 5)}`);
console.log(`   10 - 5 = ${calc.subtract(10, 5)}`);
console.log(`   10 × 5 = ${calc.multiply(10, 5)}`);
console.log(`   10 ÷ 5 = ${calc.divide(10, 5)}`);
console.log(`   10 ÷ 0 = ${calc.divide(10, 0)}\n`);


// ═══════════════════════════════════════════════════════════════
// 4. STATIC METHODS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("⚡ 4. STATIC METHODS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("💡 Static methods belong to the class itself, not instances.\n");

class MathHelper {
    static square(num) {
        return num * num;
    }

    static cube(num) {
        return num * num * num;
    }

    static circleArea(radius) {
        return Math.PI * radius * radius;
    }

    static max(a, b) {
        return a > b ? a : b;
    }
}

console.log("📌 Calling static methods on the class (not instances):\n");
console.log(`   5² = ${MathHelper.square(5)}`);
console.log(`   3³ = ${MathHelper.cube(3)}`);
console.log(`   Circle area (r=10): ${MathHelper.circleArea(10).toFixed(2)}`);
console.log(`   Max(25, 17): ${MathHelper.max(25, 17)}\n`);

console.log("❌ Cannot call static methods on instances:");
console.log("   const helper = new MathHelper();");
console.log("   helper.square(5); // This would cause an ERROR!\n");


// ═══════════════════════════════════════════════════════════════
// 5. INHERITANCE - EXTENDING CLASSES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔗 5. INHERITANCE - EXTENDING CLASSES");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("💡 Child classes inherit properties & methods from parent classes.\n");

class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    makeSound() {
        return "Some generic animal sound";
    }

    displayInfo() {
        console.log(`   Name: ${this.name}`);
        console.log(`   Age: ${this.age} years`);
    }
}

class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, age); // Call parent constructor
        this.breed = breed;
    }

    makeSound() {
        return "Woof! Woof! 🐕";
    }

    displayInfo() {
        super.displayInfo(); // Call parent method
        console.log(`   Breed: ${this.breed}`);
        console.log(`   Sound: ${this.makeSound()}`);
    }
}

class Cat extends Animal {
    constructor(name, age, color) {
        super(name, age);
        this.color = color;
    }

    makeSound() {
        return "Meow! 🐱";
    }

    displayInfo() {
        super.displayInfo();
        console.log(`   Color: ${this.color}`);
        console.log(`   Sound: ${this.makeSound()}`);
    }
}

const dog1 = new Dog("Buddy", 3, "Golden Retriever");
const cat1 = new Cat("Whiskers", 2, "Orange");

console.log("🐕 Dog Instance:");
dog1.displayInfo();
console.log();

console.log("🐱 Cat Instance:");
cat1.displayInfo();
console.log();


// ═══════════════════════════════════════════════════════════════
// 6. GETTERS AND SETTERS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🎯 6. GETTERS AND SETTERS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("💡 Control access to properties with validation.\n");

class Rectangle {
    constructor(width, height) {
        this._width = width;
        this._height = height;
    }

    // Getter - access like a property
    get area() {
        return this._width * this._height;
    }

    get perimeter() {
        return 2 * (this._width + this._height);
    }

    get width() {
        return this._width;
    }

    // Setter - validate before setting
    set width(value) {
        if (value > 0) {
            this._width = value;
        } else {
            console.log("   ❌ Width must be positive!");
        }
    }

    get height() {
        return this._height;
    }

    set height(value) {
        if (value > 0) {
            this._height = value;
        } else {
            console.log("   ❌ Height must be positive!");
        }
    }
}

const rect = new Rectangle(10, 5);

console.log("📐 Rectangle Created:");
console.log(`   Width: ${rect.width}, Height: ${rect.height}`);
console.log(`   Area: ${rect.area}`);
console.log(`   Perimeter: ${rect.perimeter}\n`);

console.log("Changing width to 20:");
rect.width = 20;
console.log(`   New Area: ${rect.area}`);
console.log(`   New Perimeter: ${rect.perimeter}\n`);

console.log("Trying to set negative width:");
rect.width = -5; // Triggers validation
console.log();


// ═══════════════════════════════════════════════════════════════
// 7. PRACTICAL EXAMPLE - USER MANAGEMENT SYSTEM
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("👥 7. PRACTICAL EXAMPLE - USER MANAGEMENT");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class User {
    constructor(username, email) {
        this.username = username;
        this.email = email;
        this.isActive = true;
        this.createdDate = new Date();
    }

    deactivate() {
        this.isActive = false;
        console.log(`   ❌ User ${this.username} deactivated`);
    }

    activate() {
        this.isActive = true;
        console.log(`   ✅ User ${this.username} activated`);
    }

    displayProfile() {
        console.log(`   👤 Username: ${this.username}`);
        console.log(`   📧 Email: ${this.email}`);
        console.log(`   📊 Status: ${this.isActive ? '✅ Active' : '❌ Inactive'}`);
        console.log(`   📅 Created: ${this.createdDate.toLocaleDateString()}`);
    }
}

class AdminUser extends User {
    constructor(username, email, permissions) {
        super(username, email);
        this.role = "Administrator";
        this.permissions = permissions;
    }

    displayProfile() {
        super.displayProfile();
        console.log(`   🔑 Role: ${this.role}`);
        console.log(`   🛡️  Permissions: ${this.permissions.join(', ')}`);
    }

    grantPermission(permission) {
        if (!this.permissions.includes(permission)) {
            this.permissions.push(permission);
            console.log(`   ✅ Granted permission: ${permission}`);
        }
    }
}

const user1 = new User("john_doe", "john@example.com");
const admin1 = new AdminUser("admin_sarah", "sarah@example.com", ["read", "write", "delete"]);

console.log("Regular User:");
user1.displayProfile();
console.log();

console.log("Admin User:");
admin1.displayProfile();
console.log();

console.log("Admin granting new permission:");
admin1.grantPermission("manage_users");
console.log(`   Updated permissions: ${admin1.permissions.join(', ')}\n`);


// ═══════════════════════════════════════════════════════════════
// 8. SHOPPING CART EXAMPLE
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🛒 8. SHOPPING CART SYSTEM");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class CartItem {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    getSubtotal() {
        return this.price * this.quantity;
    }
}

class ShoppingCart {
    constructor() {
        this.items = [];
        this.taxRate = 0.08; // 8% tax
    }

    addItem(name, price, quantity) {
        const item = new CartItem(name, price, quantity);
        this.items.push(item);
        console.log(`   ✅ Added: ${name} (×${quantity})`);
    }

    removeItem(name) {
        const index = this.items.findIndex(item => item.name === name);
        if (index !== -1) {
            this.items.splice(index, 1);
            console.log(`   ❌ Removed: ${name}`);
        }
    }

    getSubtotal() {
        return this.items.reduce((total, item) => total + item.getSubtotal(), 0);
    }

    getTax() {
        return this.getSubtotal() * this.taxRate;
    }

    getTotal() {
        return this.getSubtotal() + this.getTax();
    }

    displayCart() {
        console.log("\n   📦 CART CONTENTS:");
        console.log("   ─────────────────────────────────────────────");
        
        this.items.forEach((item, index) => {
            console.log(`   ${index + 1}. ${item.name}`);
            console.log(`      Price: $${item.price.toFixed(2)} × ${item.quantity} = $${item.getSubtotal().toFixed(2)}`);
        });
        
        console.log("   ─────────────────────────────────────────────");
        console.log(`   Subtotal: $${this.getSubtotal().toFixed(2)}`);
        console.log(`   Tax (8%): $${this.getTax().toFixed(2)}`);
        console.log(`   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
        console.log(`   💰 TOTAL: $${this.getTotal().toFixed(2)}`);
        console.log("   ─────────────────────────────────────────────\n");
    }
}

const cart = new ShoppingCart();

console.log("Building shopping cart:\n");
cart.addItem("Laptop", 999.99, 1);
cart.addItem("Mouse", 29.99, 2);
cart.addItem("Keyboard", 79.99, 1);
cart.addItem("USB Cable", 9.99, 3);

cart.displayCart();


// ═══════════════════════════════════════════════════════════════
// 9. CLASS WITH STATIC COUNTER
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔢 9. STATIC COUNTER EXAMPLE");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class Player {
    static totalPlayers = 0; // Static property

    constructor(name, level) {
        this.name = name;
        this.level = level;
        this.id = ++Player.totalPlayers; // Increment static counter
    }

    displayInfo() {
        console.log(`   🎮 Player #${this.id}: ${this.name} (Level ${this.level})`);
    }

    static getTotalPlayers() {
        return Player.totalPlayers;
    }

    static resetCounter() {
        Player.totalPlayers = 0;
        console.log("   🔄 Player counter reset!\n");
    }
}

console.log("Creating players:\n");

const player1 = new Player("Alice", 25);
const player2 = new Player("Bob", 18);
const player3 = new Player("Charlie", 32);

player1.displayInfo();
player2.displayInfo();
player3.displayInfo();

console.log(`\n   📊 Total Players: ${Player.getTotalPlayers()}\n`);


// ═══════════════════════════════════════════════════════════════
// 10. BANK ACCOUNT WITH PRIVATE PROPERTIES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🏦 10. BANK ACCOUNT EXAMPLE");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class BankAccount {
    constructor(accountHolder, initialBalance) {
        this.accountHolder = accountHolder;
        this._balance = initialBalance; // Convention: _ for private
        this.transactions = [];
    }

    deposit(amount) {
        if (amount > 0) {
            this._balance += amount;
            this.transactions.push({ type: 'deposit', amount, date: new Date() });
            console.log(`   ✅ Deposited: $${amount.toFixed(2)}`);
            console.log(`   💰 New Balance: $${this._balance.toFixed(2)}`);
        } else {
            console.log("   ❌ Invalid deposit amount!");
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this._balance) {
            this._balance -= amount;
            this.transactions.push({ type: 'withdrawal', amount, date: new Date() });
            console.log(`   ✅ Withdrew: $${amount.toFixed(2)}`);
            console.log(`   💰 New Balance: $${this._balance.toFixed(2)}`);
        } else {
            console.log("   ❌ Insufficient funds or invalid amount!");
        }
    }

    get balance() {
        return this._balance;
    }

    displayStatement() {
        console.log(`\n   📄 ACCOUNT STATEMENT`);
        console.log(`   ─────────────────────────────────────────────`);
        console.log(`   Account Holder: ${this.accountHolder}`);
        console.log(`   Current Balance: $${this._balance.toFixed(2)}`);
        console.log(`   Total Transactions: ${this.transactions.length}`);
        console.log(`   ─────────────────────────────────────────────\n`);
    }
}

const account1 = new BankAccount("John Smith", 1000);

console.log("🏦 Account Created: John Smith\n");
console.log("Initial balance: $1000.00\n");

console.log("Transaction 1 - Deposit:");
account1.deposit(500);
console.log();

console.log("Transaction 2 - Withdrawal:");
account1.withdraw(200);
console.log();

console.log("Transaction 3 - Invalid withdrawal:");
account1.withdraw(2000);
console.log();

account1.displayStatement();


// ═══════════════════════════════════════════════════════════════
// 11. SUMMARY & BEST PRACTICES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("✅ SUMMARY & BEST PRACTICES");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("📌 KEY CONCEPTS:");
console.log("   1. Classes are templates for creating objects");
console.log("   2. Use constructor() for initialization");
console.log("   3. Methods don't need 'function' keyword");
console.log("   4. Static methods belong to the class, not instances");
console.log("   5. Use 'extends' for inheritance");
console.log("   6. Call super() in child constructors");
console.log("   7. Getters/setters control property access\n");

console.log("✅ BEST PRACTICES:");
console.log("   • Start class names with capital letters (PascalCase)");
console.log("   • Use meaningful class and method names");
console.log("   • Keep classes focused on single responsibility");
console.log("   • Use static methods for utility functions");
console.log("   • Validate data in setters");
console.log("   • Document complex class behavior");
console.log("   • Prefer composition over deep inheritance\n");

console.log("❌ AVOID:");
console.log("   • Don't use 'function' keyword in class methods");
console.log("   • Don't forget super() in child constructors");
console.log("   • Don't create overly complex class hierarchies");
console.log("   • Don't modify built-in class prototypes");
console.log("   • Don't use classes for simple data structures\n");

console.log("╔═══════════════════════════════════════════════════════════════╗");
console.log("║            ES6 CLASSES - COMPLETE! 🎉                         ║");
console.log("║  Master classes for modern JavaScript development! 🚀        ║");
console.log("╚═══════════════════════════════════════════════════════════════╝");