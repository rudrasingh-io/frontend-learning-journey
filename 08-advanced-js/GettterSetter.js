console.log("\n" + "=".repeat(60));
console.log("     🎯 JAVASCRIPT GETTERS & SETTERS GUIDE 🎯");
console.log("=".repeat(60) + "\n");

// ============================================
// 1. WHAT ARE GETTERS & SETTERS?
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║        📚 SECTION 1: What are Getters & Setters?         ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📌 Definitions:");
console.log("   • GETTER = special method that makes a property READABLE");
console.log("   • SETTER = special method that makes a property WRITABLE\n");

console.log("💡 Purpose:");
console.log("   1. Create computed properties (calculated values)");
console.log("   2. Add validation logic when reading/writing");
console.log("   3. Control access to private properties");
console.log("   4. Format data automatically\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 2. PROBLEM: WITHOUT VALIDATION
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║      ❌ SECTION 2: Problem Without Validation            ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class Rectangle {
    constructor(height, width) {
        this.height = height;
        this.width = width;
    }
}

console.log("✅ Creating valid rectangle:");
const rect1 = new Rectangle(10, 20);
console.log("   const rect1 = new Rectangle(10, 20);");
console.log("   rect1.height:", rect1.height, "✓");
console.log("   rect1.width:", rect1.width, "✓\n");

console.log("❌ Creating INVALID rectangle (no validation):");
const rect3 = new Rectangle(-1000000, "pizza");
console.log("   const rect3 = new Rectangle(-1000000, 'pizza');");
console.log("   rect3.height:", rect3.height, "❌ (negative!)");
console.log("   rect3.width:", rect3.width, "❌ (string!)\n");

console.log("⚠️ PROBLEMS:");
console.log("   • No validation - any value accepted");
console.log("   • Negative numbers allowed");
console.log("   • Wrong data types allowed");
console.log("   • Invalid objects can be created\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 3. SOLUTION: WITH GETTERS & SETTERS
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║     ✅ SECTION 3: Solution with Getters & Setters        ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class ValidatedRectangle {
    constructor(height, width) {
        this.height = height;  // Calls setter
        this.width = width;    // Calls setter
    }
    
    // SETTER for width (with validation)
    set width(newWidth) {
        if (newWidth <= 0) {
            console.warn("   ⚠️ Width must be positive! Setting default value 1");
            this._width = 1;
        } else {
            this._width = newWidth;
        }
    }
    
    // SETTER for height (with validation)
    set height(newHeight) {
        if (newHeight <= 0) {
            console.warn("   ⚠️ Height must be positive! Setting default value 1");
            this._height = 1;
        } else {
            this._height = newHeight;
        }
    }
    
    // GETTER for width
    get width() {
        return this._width.toFixed(2);  // Format to 2 decimals
    }
    
    // GETTER for height
    get height() {
        return this._height.toFixed(2);
    }
}

console.log("📌 Creating ValidatedRectangle class:");
console.log("   • Setters validate input values");
console.log("   • Getters format output to 2 decimals");
console.log("   • Uses _property convention for private storage\n");

console.log("✅ Creating valid rectangle:");
const rect2 = new ValidatedRectangle(10, 20);
console.log("   const rect2 = new ValidatedRectangle(10, 20);");
console.log("   rect2.height:", rect2.height, "✓");
console.log("   rect2.width:", rect2.width, "✓\n");

console.log("❌ Attempting to create INVALID rectangle:");
const rect4 = new ValidatedRectangle(-5, 0);
console.log("   const rect4 = new ValidatedRectangle(-5, 0);");
console.log("   rect4.height:", rect4.height, "(defaulted to 1.00)");
console.log("   rect4.width:", rect4.width, "(defaulted to 1.00)\n");

console.log("✅ Validation Success!");
console.log("   Invalid values replaced with safe defaults\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 4. COMPUTED PROPERTIES WITH GETTERS
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║      🧮 SECTION 4: Computed Properties with Getters      ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class SmartRectangle {
    constructor(height, width) {
        this.height = height;
        this.width = width;
    }
    
    set width(newWidth) {
        if (newWidth <= 0) {
            this._width = 1;
        } else {
            this._width = newWidth;
        }
    }
    
    set height(newHeight) {
        if (newHeight <= 0) {
            this._height = 1;
        } else {
            this._height = newHeight;
        }
    }
    
    get width() {
        return this._width;
    }
    
    get height() {
        return this._height;
    }
    
    // COMPUTED PROPERTY: Area (not stored, calculated on-the-fly)
    get area() {
        return (this._height * this._width).toFixed(2);
    }
    
    // COMPUTED PROPERTY: Perimeter (not stored, calculated on-the-fly)
    get perimeter() {
        return (2 * (this._height + this._width)).toFixed(2);
    }
}

console.log("💡 Key Concept: Computed Properties");
console.log("   • area and perimeter are NOT in constructor");
console.log("   • They don't exist as stored properties");
console.log("   • Calculated on-the-fly when accessed");
console.log("   • Always reflect current width/height values\n");

const rect5 = new SmartRectangle(10, 20);
console.log("📌 Creating SmartRectangle:");
console.log("   const rect5 = new SmartRectangle(10, 20);\n");

console.log("📊 Accessing properties:");
console.log("   rect5.width =", rect5.width);
console.log("   rect5.height =", rect5.height);
console.log("   rect5.area =", rect5.area, "(10 × 20)");
console.log("   rect5.perimeter =", rect5.perimeter, "(2 × (10 + 20))\n");

console.log("✅ Computed properties work like regular properties!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 5. PRACTICAL EXAMPLE: PERSON CLASS
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║        👤 SECTION 5: Practical Example - Person          ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class Person {
    constructor(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    
    // GETTER: Full name (computed from first + last)
    get fullName() {
        return `${this._firstName} ${this._lastName}`;
    }
    
    // SETTER: Full name (splits into first and last)
    set fullName(name) {
        const parts = name.split(" ");
        this._firstName = parts[0] || "";
        this._lastName = parts[1] || "";
    }
    
    // SETTER: First name (auto-capitalize)
    set firstName(name) {
        this._firstName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    }
    
    // GETTER: First name
    get firstName() {
        return this._firstName;
    }
    
    // SETTER: Last name (auto-capitalize)
    set lastName(name) {
        this._lastName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
    }
    
    // GETTER: Last name
    get lastName() {
        return this._lastName;
    }
    
    // SETTER: Age (validation)
    set age(newAge) {
        if (newAge < 0 || newAge > 150) {
            console.warn("   ⚠️ Age must be between 0 and 150! Setting to 0");
            this._age = 0;
        } else {
            this._age = newAge;
        }
    }
    
    // GETTER: Age
    get age() {
        return this._age;
    }
    
    // GETTER: Birth year (computed)
    get birthYear() {
        const currentYear = new Date().getFullYear();
        return currentYear - this._age;
    }
}

console.log("📌 Creating Person with lowercase input:");
const person1 = new Person("john", "DOE", 30);
console.log("   const person1 = new Person('john', 'DOE', 30);\n");

console.log("✅ Automatic Formatting:");
console.log("   Input:  'john' → Output:", person1.firstName);
console.log("   Input:  'DOE'  → Output:", person1.lastName);
console.log("   Age:", person1.age);
console.log("\n📊 Computed Properties:");
console.log("   fullName:", person1.fullName);
console.log("   birthYear:", person1.birthYear, "(calculated)\n");

console.log("📌 Setting fullName (splits automatically):");
person1.fullName = "jane smith";
console.log("   person1.fullName = 'jane smith';\n");

console.log("✅ After Setting Full Name:");
console.log("   firstName:", person1.firstName, "(auto-capitalized)");
console.log("   lastName:", person1.lastName, "(auto-capitalized)");
console.log("   fullName:", person1.fullName, "\n");

console.log("📌 Testing age validation:");
person1.age = 200;
console.log("   person1.age = 200;");
console.log("   Result: age =", person1.age, "(invalid age rejected)\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 6. TEMPERATURE CLASS EXAMPLE
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║       🌡️  SECTION 6: Temperature Conversion              ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class Temperature {
    constructor(celsius) {
        this._celsius = celsius;
    }
    
    // GETTER & SETTER: Celsius
    get celsius() {
        return this._celsius.toFixed(2);
    }
    
    set celsius(value) {
        this._celsius = value;
    }
    
    // GETTER & SETTER: Fahrenheit (computed conversion)
    get fahrenheit() {
        return ((this._celsius * 9/5) + 32).toFixed(2);
    }
    
    set fahrenheit(value) {
        this._celsius = (value - 32) * 5/9;
    }
    
    // GETTER & SETTER: Kelvin (computed conversion)
    get kelvin() {
        return (this._celsius + 273.15).toFixed(2);
    }
    
    set kelvin(value) {
        this._celsius = value - 273.15;
    }
}

const temp = new Temperature(0);
console.log("📌 Creating Temperature object:");
console.log("   const temp = new Temperature(0);\n");

console.log("📊 Water Freezing Point (0°C):");
console.log("   Celsius:", temp.celsius, "°C");
console.log("   Fahrenheit:", temp.fahrenheit, "°F");
console.log("   Kelvin:", temp.kelvin, "K\n");

temp.fahrenheit = 212;
console.log("📌 Setting water boiling point:");
console.log("   temp.fahrenheit = 212;\n");

console.log("📊 Water Boiling Point (212°F):");
console.log("   Celsius:", temp.celsius, "°C");
console.log("   Fahrenheit:", temp.fahrenheit, "°F");
console.log("   Kelvin:", temp.kelvin, "K\n");

console.log("✅ Automatic conversion between temperature scales!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 7. BANK ACCOUNT EXAMPLE
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║       💰 SECTION 7: Bank Account with Validation         ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class BankAccount {
    constructor(owner, balance = 0) {
        this.owner = owner;
        this._balance = balance;
    }
    
    // GETTER: Balance (formatted as currency)
    get balance() {
        return `$${this._balance.toFixed(2)}`;
    }
    
    // GETTER: Raw balance (for calculations)
    get balanceValue() {
        return this._balance;
    }
    
    // SETTER: Deposit (only positive amounts)
    set deposit(amount) {
        if (amount > 0) {
            this._balance += amount;
            console.log(`   ✅ Deposited $${amount.toFixed(2)}`);
        } else {
            console.error(`   ❌ Deposit amount must be positive!`);
        }
    }
    
    // SETTER: Withdraw (with balance check)
    set withdraw(amount) {
        if (amount > 0) {
            if (amount <= this._balance) {
                this._balance -= amount;
                console.log(`   ✅ Withdrew $${amount.toFixed(2)}`);
            } else {
                console.error(`   ❌ Insufficient funds! Balance: $${this._balance.toFixed(2)}`);
            }
        } else {
            console.error(`   ❌ Withdrawal amount must be positive!`);
        }
    }
}

const account = new BankAccount("Alice", 1000);
console.log("📌 Creating Bank Account:");
console.log("   const account = new BankAccount('Alice', 1000);\n");

console.log("💵 Initial Balance:", account.balance, "\n");

console.log("📌 Making deposit:");
account.deposit = 500;
console.log("   Current balance:", account.balance, "\n");

console.log("📌 Making withdrawal:");
account.withdraw = 300;
console.log("   Current balance:", account.balance, "\n");

console.log("📌 Attempting invalid withdrawal:");
account.withdraw = 5000;
console.log("   Current balance:", account.balance, "\n");

console.log("📌 Attempting negative deposit:");
account.deposit = -100;
console.log("   Current balance:", account.balance, "\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 8. SUMMARY & BEST PRACTICES
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║         📝 SECTION 8: Summary & Best Practices           ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("🎯 KEY CONCEPTS:\n");

console.log("1️⃣ GETTERS:");
console.log("   • Make properties readable");
console.log("   • Syntax: get propertyName() { return value; }");
console.log("   • Access like property: obj.propertyName");
console.log("   • No parameters allowed");
console.log("   • Should return a value\n");

console.log("2️⃣ SETTERS:");
console.log("   • Make properties writable");
console.log("   • Syntax: set propertyName(value) { ... }");
console.log("   • Assign like property: obj.propertyName = value");
console.log("   • Exactly one parameter");
console.log("   • Can include validation logic\n");

console.log("3️⃣ COMPUTED PROPERTIES:");
console.log("   • Calculated from other properties");
console.log("   • Not stored in constructor");
console.log("   • Only need getter (no setter)");
console.log("   • Examples: area, perimeter, fullName\n");

console.log("4️⃣ PRIVATE PROPERTIES:");
console.log("   • Use underscore: _propertyName");
console.log("   • Convention to indicate internal use");
console.log("   • Access via getters/setters only\n");

console.log("✅ BEST PRACTICES:\n");
console.log("   ✓ Always validate in setters");
console.log("   ✓ Use _property for internal storage");
console.log("   ✓ Keep getters/setters simple and fast");
console.log("   ✓ Don't modify state in getters");
console.log("   ✓ Provide default values for invalid input");
console.log("   ✓ Use for computed properties");
console.log("   ✓ Document expected value ranges\n");

console.log("❌ AVOID:\n");
console.log("   ✗ Heavy operations in getters");
console.log("   ✗ Returning different types");
console.log("   ✗ Circular dependencies");
console.log("   ✗ Side effects in getters");
console.log("   ✗ Forgetting validation in setters\n");

console.log("💡 COMMON USE CASES:\n");
console.log("   • Validation (age, price, dimensions)");
console.log("   • Formatting (currency, dates, names)");
console.log("   • Computed values (area, total, fullName)");
console.log("   • Unit conversion (temperature, distance)");
console.log("   • Encapsulation (hiding internal details)\n");

console.log("=".repeat(60));
console.log("     ✨ Getters & Setters Guide Complete! ✨");
console.log("     Master property control for better code! 🚀");
console.log("=".repeat(60) + "\n");