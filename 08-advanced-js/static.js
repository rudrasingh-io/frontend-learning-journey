// ╔═══════════════════════════════════════════════════════════════╗
// ║         JAVASCRIPT STATIC KEYWORD - COMPREHENSIVE GUIDE       ║
// ╚═══════════════════════════════════════════════════════════════╝

console.log("\n╔═══════════════════════════════════════════════════════════════╗");
console.log("║         JAVASCRIPT STATIC KEYWORD - CONSOLE EXAMPLES          ║");
console.log("╚═══════════════════════════════════════════════════════════════╝\n");

// ═══════════════════════════════════════════════════════════════
// 1. WHAT IS THE STATIC KEYWORD?
// ═══════════════════════════════════════════════════════════════
console.log("📚 1. WHAT IS THE STATIC KEYWORD?");
console.log("─────────────────────────────────────────────────────────────────");
console.log("💡 The 'static' keyword defines properties or methods that");
console.log("   belong to the CLASS ITSELF, not to objects created from the class.\n");

console.log("✅ Key Concepts:");
console.log("   • Class owns static members, not the objects");
console.log("   • A class can have BOTH static and instance members");
console.log("   • Static members are accessed using the CLASS NAME");
console.log("   • NO need to create an object to use static members\n");


// ═══════════════════════════════════════════════════════════════
// 2. STATIC METHODS - BASIC EXAMPLE
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("⚡ 2. STATIC METHODS - MATHUTILS CLASS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class MathUtils {
    // Static method to add two numbers
    static add(a, b) {
        return a + b;
    }
    
    // Static method to subtract two numbers
    static subtract(a, b) {
        return a - b;
    }
    
    static pi = 3.14159; // Static property for Pi
    static e = 2.71828;  // Static property for Euler's number
    
    static area(radius) { // Static method to calculate area of circle
        return this.pi * radius * radius; // Use static property pi
    }
    
    static circumference(radius) { // Static method to calculate circumference
        return 2 * this.pi * radius; // Use static property pi
    }
}

console.log("📌 Calling Static Methods (NO object creation needed):\n");
console.log("   MathUtils.add(5, 3) =", MathUtils.add(5, 3));
console.log("   MathUtils.subtract(10, 4) =", MathUtils.subtract(10, 4));
console.log();

console.log("📌 Accessing Static Properties:\n");
console.log("   MathUtils.pi =", MathUtils.pi);
console.log("   MathUtils.e =", MathUtils.e);
console.log();

console.log("📌 Using Static Properties in Static Methods:\n");
console.log("   Area of circle (r=5) =", MathUtils.area(5).toFixed(2));
console.log("   Circumference (r=5) =", MathUtils.circumference(5).toFixed(2));
console.log();


// ═══════════════════════════════════════════════════════════════
// 3. STATIC vs INSTANCE - THE KEY DIFFERENCE
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔍 3. STATIC vs INSTANCE - KEY DIFFERENCE");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("❌ Trying to access static members via an INSTANCE:\n");

const mathInstance = new MathUtils();
console.log("   const mathInstance = new MathUtils();");
console.log("   mathInstance.add =", mathInstance.add);     // undefined ❌
console.log("   mathInstance.pi =", mathInstance.pi);       // undefined ❌
console.log();

console.log("✅ Accessing static members via the CLASS NAME:\n");
console.log("   MathUtils.add(2, 3) =", MathUtils.add(2, 3));  // Works! ✅
console.log("   MathUtils.pi =", MathUtils.pi);                 // Works! ✅
console.log();

console.log("💡 RULE: Static members MUST be accessed via the class name!");
console.log("   Syntax: ClassName.staticMember\n");


// ═══════════════════════════════════════════════════════════════
// 4. PRACTICAL EXAMPLE - USER COUNTER
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("👥 4. PRACTICAL EXAMPLE - USER COUNTER");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("💡 Using static property to track total number of users.\n");

class User {
    static userCount = 0; // Static property to track number of users
    
    constructor(username) {
        this.username = username;  // Instance property
        User.userCount++;          // Increment static counter
    }
    
    static getUserCount() {
        console.log(`   📊 Total users: ${User.userCount} online`);
    }
    
    sayHello() {  // Instance method
        console.log(`   👋 Hello, I'm ${this.username}!`);
    }
}

console.log("Creating User instances:\n");

const user1 = new User("Spongebob");
const user2 = new User("Patrick");
const user3 = new User("Sandy");

console.log("User 1 details:");
console.log(`   Username: ${user1.username}`);
user1.sayHello();
console.log();

console.log("User 2 details:");
console.log(`   Username: ${user2.username}`);
user2.sayHello();
console.log();

console.log("User 3 details:");
console.log(`   Username: ${user3.username}`);
user3.sayHello();
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("❌ Trying to access STATIC property via instance:\n");
console.log("   user1.userCount =", user1.userCount);  // undefined ❌
console.log();

console.log("✅ Accessing STATIC property via class name:\n");
console.log("   User.userCount =", User.userCount);  // 3 ✅
console.log();

console.log("✅ Calling STATIC method:");
User.getUserCount();
console.log();


// ═══════════════════════════════════════════════════════════════
// 5. STATIC COUNTER - DETAILED EXAMPLE
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔢 5. STATIC COUNTER - PRODUCT TRACKING");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class Product {
    static totalProducts = 0;     // Static counter
    static categories = new Set(); // Static collection
    
    constructor(name, price, category) {
        this.id = ++Product.totalProducts;  // Auto-increment ID
        this.name = name;
        this.price = price;
        this.category = category;
        Product.categories.add(category);   // Track categories
    }
    
    static getTotalProducts() {
        return Product.totalProducts;
    }
    
    static getCategories() {
        return Array.from(Product.categories);
    }
    
    displayInfo() {
        console.log(`   📦 Product #${this.id}: ${this.name}`);
        console.log(`      Category: ${this.category}`);
        console.log(`      Price: $${this.price.toFixed(2)}`);
    }
}

console.log("Creating Product instances:\n");

const product1 = new Product("Laptop", 999.99, "Electronics");
const product2 = new Product("Desk", 299.99, "Furniture");
const product3 = new Product("Mouse", 29.99, "Electronics");
const product4 = new Product("Chair", 199.99, "Furniture");
const product5 = new Product("Keyboard", 79.99, "Electronics");

console.log("Product 1:");
product1.displayInfo();
console.log();

console.log("Product 2:");
product2.displayInfo();
console.log();

console.log("Product 3:");
product3.displayInfo();
console.log();

console.log("Product 4:");
product4.displayInfo();
console.log();

console.log("Product 5:");
product5.displayInfo();
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("📊 Static Data Summary:");
console.log("─────────────────────────────────────────────────────────────────");
console.log(`   Total Products Created: ${Product.getTotalProducts()}`);
console.log(`   Categories: ${Product.getCategories().join(', ')}`);
console.log();


// ═══════════════════════════════════════════════════════════════
// 6. STATIC UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🛠️  6. STATIC UTILITY FUNCTIONS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class StringUtils {
    static capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    static reverse(str) {
        return str.split('').reverse().join('');
    }
    
    static wordCount(str) {
        return str.trim().split(/\s+/).length;
    }
    
    static isPalindrome(str) {
        const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
        return cleaned === cleaned.split('').reverse().join('');
    }
}

console.log("📌 String Utility Functions (All Static):\n");

const text = "hello world";
console.log(`   Original: "${text}"`);
console.log(`   Capitalized: "${StringUtils.capitalize(text)}"`);
console.log(`   Reversed: "${StringUtils.reverse(text)}"`);
console.log(`   Word Count: ${StringUtils.wordCount(text)}`);
console.log();

const palindrome = "racecar";
console.log(`   Is "${palindrome}" a palindrome? ${StringUtils.isPalindrome(palindrome)}`);
console.log(`   Is "${text}" a palindrome? ${StringUtils.isPalindrome(text)}`);
console.log();


// ═══════════════════════════════════════════════════════════════
// 7. STATIC CONFIGURATION SETTINGS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("⚙️  7. STATIC CONFIGURATION SETTINGS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class AppConfig {
    static appName = "MyApp";
    static version = "1.0.0";
    static maxUsers = 100;
    static apiUrl = "https://api.example.com";
    static debug = true;
    
    static displayConfig() {
        console.log("   ╔═══════════════════════════════════════╗");
        console.log("   ║        APPLICATION CONFIG             ║");
        console.log("   ╠═══════════════════════════════════════╣");
        console.log(`   ║ App Name:    ${AppConfig.appName.padEnd(23)}║`);
        console.log(`   ║ Version:     ${AppConfig.version.padEnd(23)}║`);
        console.log(`   ║ Max Users:   ${String(AppConfig.maxUsers).padEnd(23)}║`);
        console.log(`   ║ Debug Mode:  ${String(AppConfig.debug).padEnd(23)}║`);
        console.log("   ╚═══════════════════════════════════════╝");
    }
    
    static setDebugMode(value) {
        AppConfig.debug = value;
        console.log(`   🔧 Debug mode set to: ${value}`);
    }
}

console.log("📌 Application Configuration:\n");
AppConfig.displayConfig();
console.log();

console.log("Changing debug mode:\n");
AppConfig.setDebugMode(false);
console.log();


// ═══════════════════════════════════════════════════════════════
// 8. STATIC FACTORY METHODS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🏭 8. STATIC FACTORY METHODS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("💡 Static methods can be used to create objects with preset values.\n");

class Color {
    constructor(r, g, b) {
        this.r = r;
        this.g = g;
        this.b = b;
    }
    
    // Static factory methods
    static red() {
        return new Color(255, 0, 0);
    }
    
    static green() {
        return new Color(0, 255, 0);
    }
    
    static blue() {
        return new Color(0, 0, 255);
    }
    
    static black() {
        return new Color(0, 0, 0);
    }
    
    static white() {
        return new Color(255, 255, 255);
    }
    
    static random() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return new Color(r, g, b);
    }
    
    toRGB() {
        return `rgb(${this.r}, ${this.g}, ${this.b})`;
    }
}

console.log("📌 Using Static Factory Methods:\n");

const redColor = Color.red();
const greenColor = Color.green();
const randomColor = Color.random();

console.log(`   Red Color: ${redColor.toRGB()}`);
console.log(`   Green Color: ${greenColor.toRGB()}`);
console.log(`   Random Color: ${randomColor.toRGB()}`);
console.log();

console.log("✅ Factory methods make object creation cleaner and more intuitive!\n");


// ═══════════════════════════════════════════════════════════════
// 9. COMBINING STATIC AND INSTANCE MEMBERS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔄 9. COMBINING STATIC AND INSTANCE MEMBERS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class BankAccount {
    static bankName = "Global Bank";      // Static property
    static interestRate = 0.03;           // Static property (3%)
    static totalAccounts = 0;             // Static counter
    
    constructor(accountHolder, balance) {
        this.accountNumber = ++BankAccount.totalAccounts;  // Use static counter
        this.accountHolder = accountHolder;
        this.balance = balance;
    }
    
    // Instance method using static property
    calculateInterest() {
        return this.balance * BankAccount.interestRate;
    }
    
    // Instance method
    displayInfo() {
        console.log(`   ╔════════════════════════════════════════════╗`);
        console.log(`   ║  Bank: ${BankAccount.bankName.padEnd(36)}║`);
        console.log(`   ║  Account #${String(this.accountNumber).padEnd(32)}║`);
        console.log(`   ║  Holder: ${this.accountHolder.padEnd(34)}║`);
        console.log(`   ║  Balance: $${String(this.balance.toFixed(2)).padEnd(31)}║`);
        console.log(`   ║  Interest: $${String(this.calculateInterest().toFixed(2)).padEnd(30)}║`);
        console.log(`   ╚════════════════════════════════════════════╝`);
    }
    
    // Static method
    static getTotalAccounts() {
        return BankAccount.totalAccounts;
    }
    
    static setInterestRate(rate) {
        BankAccount.interestRate = rate;
        console.log(`   ✅ Interest rate updated to ${(rate * 100).toFixed(1)}%`);
    }
}

console.log("Creating Bank Accounts:\n");

const account1 = new BankAccount("John Smith", 5000);
const account2 = new BankAccount("Jane Doe", 8500);
const account3 = new BankAccount("Bob Wilson", 12000);

account1.displayInfo();
console.log();

account2.displayInfo();
console.log();

account3.displayInfo();
console.log();

console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(`📊 Total Accounts Created: ${BankAccount.getTotalAccounts()}`);
console.log();


// ═══════════════════════════════════════════════════════════════
// 10. SUMMARY & BEST PRACTICES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("✅ SUMMARY & BEST PRACTICES");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("📌 KEY CONCEPTS:");
console.log("   1. Static members belong to the CLASS, not objects");
console.log("   2. Access static members via CLASS NAME (ClassName.member)");
console.log("   3. Static members are SHARED across all instances");
console.log("   4. NO need to create objects to use static members");
console.log("   5. Classes can have BOTH static and instance members\n");

console.log("✅ USE STATIC FOR:");
console.log("   • Utility functions (StringUtils, MathUtils)");
console.log("   • Constants and configuration (PI, E, settings)");
console.log("   • Counters and tracking (totalUsers, productCount)");
console.log("   • Factory methods (Color.red(), Color.blue())");
console.log("   • Helper functions that don't need instance data\n");

console.log("❌ DON'T USE STATIC FOR:");
console.log("   • Data unique to each object");
console.log("   • Methods that need instance properties");
console.log("   • Behavior that varies per object\n");

console.log("💡 BENEFITS:");
console.log("   ✓ Organize code and avoid global namespace pollution");
console.log("   ✓ Use less memory (one copy per class)");
console.log("   ✓ Cleaner and more intuitive code");
console.log("   ✓ Especially useful for mathematical operations");
console.log("   ✓ Great for configuration and helper functions");
console.log("   ✓ Static members can be inherited by subclasses\n");

console.log("⚠️  REMEMBER:");
console.log("   • ClassName.staticMember ✅  (Correct)");
console.log("   • objectName.staticMember ❌ (Returns undefined)\n");

console.log("╔═══════════════════════════════════════════════════════════════╗");
console.log("║          STATIC KEYWORD MASTERED! 🎉                          ║");
console.log("║  Use static members to write cleaner, organized code! 🚀     ║");
console.log("╚═══════════════════════════════════════════════════════════════╝");