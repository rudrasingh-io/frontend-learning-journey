console.log("\n" + "=".repeat(60));
console.log("       🌟 JAVASCRIPT SUPER KEYWORD GUIDE 🌟");
console.log("=".repeat(60) + "\n");

// ============================================
// 1. WHAT IS THE SUPER KEYWORD?
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║          📚 SECTION 1: What is Super Keyword?            ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📌 Definition:");
console.log("   The 'super' keyword is used in classes to:");
console.log("   • Call the constructor of a parent (superclass)");
console.log("   • Access properties and methods of a parent class\n");

console.log("💡 Key Concept:");
console.log("   • this  = refers to THIS object (current instance)");
console.log("   • super = refers to the PARENT (superclass)\n");

console.log("✨ Two Main Uses:");
console.log("   1. super()          - Call parent constructor");
console.log("   2. super.method()   - Call parent methods\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 2. PARENT CLASS - ANIMAL
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║           📦 SECTION 2: Creating Parent Class            ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.alive = true;
    }
    
    move(speed) {
        console.log(`   ${this.name} is moving at ${speed} km/h`);
    }
}

console.log("✅ Parent Class Created: Animal");
console.log("   Constructor parameters: name, age");
console.log("   Properties: name, age, alive");
console.log("   Methods: move(speed)\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 3. CHILD CLASSES - EXTENDING ANIMAL
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║      🐰🐟🦅 SECTION 3: Creating Child Classes           ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class Rabbit extends Animal {
    constructor(name, age, runspeed) {
        super(name, age);  // Call parent constructor
        this.runspeed = runspeed;
    }
    
    run() {
        console.log(`   🐰 ${this.name} is running at ${this.runspeed} km/h`);
        super.move(this.runspeed);  // Call parent method
    }
}

class Fish extends Animal {
    constructor(name, age, swimspeed) {
        super(name, age);  // Call parent constructor
        this.swimspeed = swimspeed;
    }
    
    swim() {
        console.log(`   🐟 ${this.name} is swimming at ${this.swimspeed} km/h`);
        super.move(this.swimspeed);  // Call parent method
    }
}

class Hawk extends Animal {
    constructor(name, age, flyspeed) {
        super(name, age);  // Call parent constructor
        this.flyspeed = flyspeed;
    }
    
    fly() {
        console.log(`   🦅 ${this.name} is flying at ${this.flyspeed} km/h`);
        super.move(this.flyspeed);  // Call parent method
    }
}

console.log("✅ Child Class 1: Rabbit extends Animal");
console.log("   • Uses: super(name, age) in constructor");
console.log("   • Adds: runspeed property");
console.log("   • Method: run() - calls super.move()\n");

console.log("✅ Child Class 2: Fish extends Animal");
console.log("   • Uses: super(name, age) in constructor");
console.log("   • Adds: swimspeed property");
console.log("   • Method: swim() - calls super.move()\n");

console.log("✅ Child Class 3: Hawk extends Animal");
console.log("   • Uses: super(name, age) in constructor");
console.log("   • Adds: flyspeed property");
console.log("   • Method: fly() - calls super.move()\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 4. CREATING INSTANCES
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║         🎯 SECTION 4: Creating Instances                 ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

let rabbit1 = new Rabbit("Bunny", 2, 25);
let fish1 = new Fish("Nemo", 1, 5);
let hawk1 = new Hawk("Eagle", 4, 50);

console.log("📌 Creating Instances:\n");
console.log("   const rabbit1 = new Rabbit('Bunny', 2, 25);");
console.log("   const fish1 = new Fish('Nemo', 1, 5);");
console.log("   const hawk1 = new Hawk('Eagle', 4, 50);\n");

console.log("✅ Instances Created Successfully!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 5. INSPECTING OBJECTS
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║        🔍 SECTION 5: Inspecting Objects                  ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📦 Rabbit Object:");
console.log(rabbit1);
console.log("");

console.log("📦 Fish Object:");
console.log(fish1);
console.log("");

console.log("📦 Hawk Object:");
console.log(hawk1);
console.log("");

console.log("💡 Notice: All objects have:");
console.log("   ✓ name, age, alive (from parent via super)");
console.log("   ✓ Their own speed property (runspeed/swimspeed/flyspeed)\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 6. CALLING METHODS
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║       🚀 SECTION 6: Calling Child Methods                ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📌 Calling rabbit1.run():");
rabbit1.run();
console.log("   ↳ Child method prints message");
console.log("   ↳ Then calls super.move() from parent\n");

console.log("📌 Calling fish1.swim():");
fish1.swim();
console.log("   ↳ Child method prints message");
console.log("   ↳ Then calls super.move() from parent\n");

console.log("📌 Calling hawk1.fly():");
hawk1.fly();
console.log("   ↳ Child method prints message");
console.log("   ↳ Then calls super.move() from parent\n");

console.log("✅ Each child method successfully calls parent method via super!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 7. ACCESSING INHERITED PROPERTIES
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║      📊 SECTION 7: Inherited Properties                  ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📌 Accessing 'alive' property (inherited from Animal):\n");
console.log("   rabbit1.alive = " + rabbit1.alive);
console.log("   fish1.alive   = " + fish1.alive);
console.log("   hawk1.alive   = " + hawk1.alive);
console.log("\n✅ All inherit 'alive' property from parent!\n");

console.log("📌 Accessing 'name' property (set via super in constructor):\n");
console.log("   rabbit1.name = '" + rabbit1.name + "'");
console.log("   fish1.name   = '" + fish1.name + "'");
console.log("   hawk1.name   = '" + hawk1.name + "'");
console.log("\n✅ All have name set via super(name, age)!\n");

console.log("📌 Accessing 'age' property (set via super in constructor):\n");
console.log("   rabbit1.age = " + rabbit1.age);
console.log("   fish1.age   = " + fish1.age);
console.log("   hawk1.age   = " + hawk1.age);
console.log("\n✅ All have age set via super(name, age)!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 8. SUPER() IN CONSTRUCTOR - DETAILED
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║    🔧 SECTION 8: How super() Works in Constructor        ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📌 What Happens When: new Rabbit('Bunny', 2, 25)\n");
console.log("   Step 1: Rabbit constructor is called");
console.log("   Step 2: super(name, age) calls Animal constructor");
console.log("   Step 3: Animal constructor sets this.name and this.age");
console.log("   Step 4: Control returns to Rabbit constructor");
console.log("   Step 5: Rabbit sets this.runspeed");
console.log("   Step 6: Object creation complete!\n");

console.log("⚠️ IMPORTANT RULES:");
console.log("   1. super() MUST be called before using 'this'");
console.log("   2. super() MUST be called in child constructor");
console.log("   3. Pass parent's required parameters to super()\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 9. SUPER.METHOD() - DETAILED
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║       🎯 SECTION 9: How super.method() Works             ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📌 Example: rabbit1.run() calls super.move()\n");
console.log("   Inside run() method:");
console.log("   1. Print child-specific message");
console.log("   2. Call super.move(this.runspeed)");
console.log("   3. Parent's move() method executes");
console.log("   4. Returns to child method\n");

console.log("💡 Benefits of using super.method():");
console.log("   ✓ Reuse parent code without duplication");
console.log("   ✓ Extend parent behavior with additional actions");
console.log("   ✓ Maintain consistency across parent and children");
console.log("   ✓ Changes to parent method affect all children\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 10. DEMONSTRATION - PERSON & STUDENT
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║    🎓 SECTION 10: Another Example - Person & Student     ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    introduce() {
        return `Hello, I'm ${this.name}, ${this.age} years old`;
    }
}

class Student extends Person {
    constructor(name, age, grade, school) {
        super(name, age);  // Call parent constructor
        this.grade = grade;
        this.school = school;
    }
    
    introduce() {
        const parentIntro = super.introduce();  // Call parent method
        return `${parentIntro}. I'm in grade ${this.grade} at ${this.school}`;
    }
}

const person1 = new Person("John", 30);
const student1 = new Student("Alice", 16, "10", "Lincoln High");

console.log("📌 Parent Class: Person");
console.log("   person1.introduce():");
console.log("   " + person1.introduce() + "\n");

console.log("📌 Child Class: Student (extends Person)");
console.log("   student1.introduce():");
console.log("   " + student1.introduce() + "\n");

console.log("✅ Student uses super.introduce() and adds more info!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 11. METHOD OVERRIDING WITH SUPER
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║     ♻️  SECTION 11: Method Overriding with Super         ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

class Shape {
    constructor(name) {
        this.name = name;
    }
    
    describe() {
        return `This is a ${this.name}`;
    }
}

class Circle extends Shape {
    constructor(radius) {
        super("Circle");
        this.radius = radius;
    }
    
    describe() {
        const parentDesc = super.describe();  // Get parent description
        return `${parentDesc} with radius ${this.radius}`;
    }
    
    area() {
        return Math.PI * this.radius ** 2;
    }
}

const shape1 = new Shape("Generic Shape");
const circle1 = new Circle(5);

console.log("📌 Parent describe():");
console.log("   " + shape1.describe() + "\n");

console.log("📌 Child describe() (overridden with super):");
console.log("   " + circle1.describe());
console.log("   Area: " + circle1.area().toFixed(2) + " square units\n");

console.log("✅ Child overrides method but still uses parent via super!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 12. WITHOUT SUPER VS WITH SUPER
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║      ❌ SECTION 12: Without super vs With super ✅        ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("❌ WITHOUT super (WRONG):");
console.log(`
   class Rabbit extends Animal {
       constructor(name, age, runspeed) {
           // ❌ ERROR! Must call super() first
           this.name = name;        // ReferenceError!
           this.age = age;
           this.runspeed = runspeed;
       }
   }
`);

console.log("✅ WITH super (CORRECT):");
console.log(`
   class Rabbit extends Animal {
       constructor(name, age, runspeed) {
           super(name, age);        // ✅ Correct! Call parent first
           this.runspeed = runspeed; // Then set child properties
       }
   }
`);

console.log("⚠️ Rule: You MUST call super() before using 'this' in child!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 13. INSTANCEOF CHECK
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║       🔍 SECTION 13: Checking Instance Relationships     ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("📌 Testing rabbit1 with instanceof:\n");
console.log("   rabbit1 instanceof Rabbit  = " + (rabbit1 instanceof Rabbit));
console.log("   rabbit1 instanceof Animal  = " + (rabbit1 instanceof Animal));
console.log("   rabbit1 instanceof Object  = " + (rabbit1 instanceof Object));
console.log("   rabbit1 instanceof Fish    = " + (rabbit1 instanceof Fish) + "\n");

console.log("📌 Testing fish1 with instanceof:\n");
console.log("   fish1 instanceof Fish     = " + (fish1 instanceof Fish));
console.log("   fish1 instanceof Animal   = " + (fish1 instanceof Animal));
console.log("   fish1 instanceof Rabbit   = " + (fish1 instanceof Rabbit) + "\n");

console.log("✅ Child instances are also instances of parent class!\n");

console.log("-".repeat(60) + "\n");

// ============================================
// 14. SUMMARY & BEST PRACTICES
// ============================================

console.log("╔════════════════════════════════════════════════════════════╗");
console.log("║         📝 SECTION 14: Summary & Best Practices          ║");
console.log("╚════════════════════════════════════════════════════════════╝\n");

console.log("🎯 KEY POINTS ABOUT SUPER:\n");

console.log("1️⃣ super() - Call Parent Constructor");
console.log("   • Used in child constructor");
console.log("   • MUST be called before using 'this'");
console.log("   • Pass parent's required parameters\n");

console.log("2️⃣ super.method() - Call Parent Methods");
console.log("   • Reuse parent functionality");
console.log("   • Can be called from child methods");
console.log("   • Avoids code duplication\n");

console.log("3️⃣ super.property - Access Parent Properties");
console.log("   • Less common usage");
console.log("   • Usually inherited properties accessed via 'this'\n");

console.log("✅ BEST PRACTICES:\n");
console.log("   ✓ Always call super() first in child constructor");
console.log("   ✓ Pass all required parent parameters to super()");
console.log("   ✓ Use super.method() to reuse parent logic");
console.log("   ✓ Don't duplicate parent code - use super instead");
console.log("   ✓ Document when and why you use super\n");

console.log("❌ COMMON MISTAKES TO AVOID:\n");
console.log("   ✗ Using 'this' before calling super()");
console.log("   ✗ Forgetting to call super() in child constructor");
console.log("   ✗ Passing wrong parameters to super()");
console.log("   ✗ Duplicating parent code instead of using super\n");

console.log("💡 REMEMBER:\n");
console.log("   • this  = current object (child instance)");
console.log("   • super = parent class");
console.log("   • super() = call parent constructor");
console.log("   • super.method() = call parent method\n");

console.log("=".repeat(60));
console.log("     ✨ Super Keyword Guide Complete! ✨");
console.log("     Master super to build powerful class hierarchies! 🚀");
console.log("=".repeat(60) + "\n");
