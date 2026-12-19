// ╔═══════════════════════════════════════════════════════════════╗
// ║        JAVASCRIPT INHERITANCE - COMPREHENSIVE GUIDE           ║
// ╚═══════════════════════════════════════════════════════════════╝

console.log("\n╔═══════════════════════════════════════════════════════════════╗");
console.log("║        JAVASCRIPT INHERITANCE - CONSOLE EXAMPLES              ║");
console.log("╚═══════════════════════════════════════════════════════════════╝\n");

// ═══════════════════════════════════════════════════════════════
// 1. WHAT IS INHERITANCE?
// ═══════════════════════════════════════════════════════════════
console.log("📚 1. WHAT IS INHERITANCE?");
console.log("─────────────────────────────────────────────────────────────────");
console.log("💡 Inheritance allows a NEW class (child) to inherit properties");
console.log("   and methods from an EXISTING class (parent).\n");

console.log("✅ Key Benefits:");
console.log("   • CODE REUSABILITY - Write once, use in multiple classes");
console.log("   • LOGICAL STRUCTURE - Model real-world relationships");
console.log("   • MAINTAINABILITY - Change parent affects all children");
console.log("   • EXTENSIBILITY - Add specific features to children\n");


// ═══════════════════════════════════════════════════════════════
// 2. BASIC INHERITANCE - PARENT CLASS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🧬 2. BASIC INHERITANCE - ANIMAL HIERARCHY");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("📌 Creating Parent Class (Animal):\n");

// Base class (parent)
class Animal {
    alive = true; // All animals are alive by default
    
    constructor(name) {
        this.name = name;
    }
    
    eat() {
        console.log(`   🍽️  ${this.name} is eating`);
    }
    
    sleep() {
        console.log(`   😴 ${this.name} is sleeping`);
    }
}

console.log("✅ Parent class 'Animal' created with:");
console.log("   • Property: alive (default: true)");
console.log("   • Method: eat()");
console.log("   • Method: sleep()\n");


// ═══════════════════════════════════════════════════════════════
// 3. CHILD CLASSES - EXTENDING ANIMAL
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("👶 3. CHILD CLASSES - EXTENDING ANIMAL");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("📌 Creating Child Classes (Rabbit, Fish, Hawk):\n");

// Derived classes (children)
class Rabbit extends Animal {
    run() {
        console.log(`   🏃 ${this.name} is running`);
    }
}

class Fish extends Animal {
    swim() {
        console.log(`   🏊 ${this.name} is swimming`);
    }
}

class Hawk extends Animal {
    fly() {
        console.log(`   ✈️  ${this.name} is flying`);
    }
}

console.log("✅ Three child classes created:");
console.log("   🐰 Rabbit - extends Animal + run() method");
console.log("   🐟 Fish   - extends Animal + swim() method");
console.log("   🦅 Hawk   - extends Animal + fly() method\n");


// ═══════════════════════════════════════════════════════════════
// 4. CREATING INSTANCES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🎯 4. CREATING INSTANCES & TESTING INHERITANCE");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

const rabbit = new Rabbit("Bunny");
const fish = new Fish("Nemo");
const hawk = new Hawk("Skye");

console.log("Creating instances:\n");
console.log("   const rabbit = new Rabbit('Bunny');");
console.log("   const fish = new Fish('Nemo');");
console.log("   const hawk = new Hawk('Skye');\n");

console.log("─────────────────────────────────────────────────────────────────");
console.log("🐰 RABBIT Instance:");
console.log("─────────────────────────────────────────────────────────────────");
console.log(rabbit);
console.log("\nInherited Methods:");
rabbit.eat();
rabbit.sleep();
console.log("\nOwn Method:");
rabbit.run();
console.log();

console.log("─────────────────────────────────────────────────────────────────");
console.log("🐟 FISH Instance:");
console.log("─────────────────────────────────────────────────────────────────");
console.log(fish);
console.log("\nInherited Methods:");
fish.eat();
fish.sleep();
console.log("\nOwn Method:");
fish.swim();
console.log();

console.log("─────────────────────────────────────────────────────────────────");
console.log("🦅 HAWK Instance:");
console.log("─────────────────────────────────────────────────────────────────");
console.log(hawk);
console.log("\nInherited Methods:");
hawk.eat();
hawk.sleep();
console.log("\nOwn Method:");
hawk.fly();
console.log();


// ═══════════════════════════════════════════════════════════════
// 5. INHERITED PROPERTIES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("📦 5. INHERITED PROPERTIES");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("Checking inherited 'alive' property:\n");
console.log(`   🐰 Is rabbit alive? ${rabbit.alive} ✅`);
console.log(`   🐟 Is fish alive? ${fish.alive} ✅`);
console.log(`   🦅 Is hawk alive? ${hawk.alive} ✅\n`);

console.log("Modifying 'alive' property for fish instance:\n");
fish.alive = false;
console.log(`   fish.alive = false;\n`);

console.log("After modification:");
console.log(`   🐰 Is rabbit alive? ${rabbit.alive} (unchanged)`);
console.log(`   🐟 Is fish alive? ${fish.alive} (changed)`);
console.log(`   🦅 Is hawk alive? ${hawk.alive} (unchanged)\n`);

console.log("✅ Each instance has its own copy of inherited properties!\n");


// ═══════════════════════════════════════════════════════════════
// 6. CHECKING NAMES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🏷️  6. INSTANCE NAMES");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("Names passed to constructors:\n");
console.log(`   🐰 Rabbit name: "${rabbit.name}"`);
console.log(`   🐟 Fish name: "${fish.name}"`);
console.log(`   🦅 Hawk name: "${hawk.name}"\n`);


// ═══════════════════════════════════════════════════════════════
// 7. PROTOTYPE CHAIN
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔗 7. PROTOTYPE CHAIN");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("Animal.prototype (methods available to all children):");
console.log(Animal.prototype);
console.log();

console.log("Rabbit.prototype (inherits from Animal):");
console.log(Rabbit.prototype);
console.log();


// ═══════════════════════════════════════════════════════════════
// 8. UNIQUE METHODS PER CHILD
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🎨 8. UNIQUE METHODS PER CHILD");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("Each child class has unique methods:\n");

console.log("Rabbit's unique method:");
rabbit.run();
console.log();

console.log("Hawk's unique method:");
hawk.fly();
console.log();

console.log("Fish's unique method:");
fish.swim();
console.log();


// ═══════════════════════════════════════════════════════════════
// 9. METHOD AVAILABILITY - ERROR DEMONSTRATION
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("⚠️  9. METHOD AVAILABILITY & ERRORS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("❌ Attempting to call method not available to class:\n");
console.log("   fish.run(); // ERROR: fish has no method run()\n");

try {
    fish.run();
} catch (error) {
    console.log(`   ❌ Error: ${error.message}\n`);
}

console.log("✅ Each child only has access to:");
console.log("   • Inherited methods from parent (eat, sleep)");
console.log("   • Their own unique methods (run, swim, or fly)\n");


// ═══════════════════════════════════════════════════════════════
// 10. PRACTICAL EXAMPLE - VEHICLE HIERARCHY
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🚗 10. PRACTICAL EXAMPLE - VEHICLE HIERARCHY");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class Vehicle {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    
    start() {
        console.log(`   🔑 ${this.brand} ${this.model} is starting...`);
    }
    
    stop() {
        console.log(`   🛑 ${this.brand} ${this.model} has stopped.`);
    }
    
    displayInfo() {
        console.log(`   📋 ${this.year} ${this.brand} ${this.model}`);
    }
}

class Car extends Vehicle {
    constructor(brand, model, year, doors) {
        super(brand, model, year);
        this.doors = doors;
    }
    
    honk() {
        console.log(`   📯 Beep beep!`);
    }
}

class Motorcycle extends Vehicle {
    constructor(brand, model, year, type) {
        super(brand, model, year);
        this.type = type;
    }
    
    wheelie() {
        console.log(`   🤸 Doing a wheelie!`);
    }
}

console.log("Creating Vehicle instances:\n");

const car = new Car("Toyota", "Camry", 2024, 4);
const motorcycle = new Motorcycle("Harley-Davidson", "Sportster", 2024, "Cruiser");

console.log("🚗 CAR:");
console.log("─────────────────────────────────────────────────────────────────");
car.displayInfo();
console.log(`   🚪 Doors: ${car.doors}`);
car.start();
car.honk();
car.stop();
console.log();

console.log("🏍️  MOTORCYCLE:");
console.log("─────────────────────────────────────────────────────────────────");
motorcycle.displayInfo();
console.log(`   🏍️  Type: ${motorcycle.type}`);
motorcycle.start();
motorcycle.wheelie();
motorcycle.stop();
console.log();


// ═══════════════════════════════════════════════════════════════
// 11. USING super() IN CONSTRUCTORS
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔝 11. USING super() IN CONSTRUCTORS");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    introduce() {
        console.log(`   👋 Hi, I'm ${this.name}, ${this.age} years old`);
    }
}

class Student extends Person {
    constructor(name, age, grade, school) {
        super(name, age); // Call parent constructor
        this.grade = grade;
        this.school = school;
    }
    
    study() {
        console.log(`   📚 ${this.name} is studying`);
    }
    
    displayInfo() {
        console.log(`   📋 Student: ${this.name}`);
        console.log(`      Age: ${this.age}`);
        console.log(`      Grade: ${this.grade}`);
        console.log(`      School: ${this.school}`);
    }
}

console.log("Creating Student (extends Person):\n");

const student1 = new Student("Alice", 16, "10th", "Lincoln High");
const student2 = new Student("Bob", 17, "11th", "Washington High");

console.log("Student 1:");
student1.displayInfo();
student1.introduce();
student1.study();
console.log();

console.log("Student 2:");
student2.displayInfo();
student2.introduce();
student2.study();
console.log();

console.log("✅ super() called parent constructor to initialize name and age!\n");


// ═══════════════════════════════════════════════════════════════
// 12. METHOD OVERRIDING
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔄 12. METHOD OVERRIDING");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

class Shape {
    constructor(name) {
        this.name = name;
    }
    
    calculateArea() {
        console.log(`   ❓ Area calculation not implemented for ${this.name}`);
    }
}

class Circle extends Shape {
    constructor(radius) {
        super("Circle");
        this.radius = radius;
    }
    
    calculateArea() {
        const area = Math.PI * this.radius * this.radius;
        console.log(`   🔵 ${this.name} area: ${area.toFixed(2)}`);
    }
}

class Rectangle extends Shape {
    constructor(width, height) {
        super("Rectangle");
        this.width = width;
        this.height = height;
    }
    
    calculateArea() {
        const area = this.width * this.height;
        console.log(`   🔲 ${this.name} area: ${area.toFixed(2)}`);
    }
}

console.log("Method Overriding Example:\n");

const shape = new Shape("Generic Shape");
const circle = new Circle(5);
const rectangle = new Rectangle(10, 6);

console.log("Parent class method:");
shape.calculateArea();
console.log();

console.log("Child classes override parent method:");
circle.calculateArea();
rectangle.calculateArea();
console.log();

console.log("✅ Each child provides its own implementation of calculateArea()!\n");


// ═══════════════════════════════════════════════════════════════
// 13. INSTANCEOF OPERATOR
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔍 13. INSTANCEOF OPERATOR");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("Checking instance relationships:\n");

console.log("Rabbit instance:");
console.log(`   rabbit instanceof Rabbit: ${rabbit instanceof Rabbit} ✅`);
console.log(`   rabbit instanceof Animal: ${rabbit instanceof Animal} ✅`);
console.log(`   rabbit instanceof Fish: ${rabbit instanceof Fish} ❌\n`);

console.log("Fish instance:");
console.log(`   fish instanceof Fish: ${fish instanceof Fish} ✅`);
console.log(`   fish instanceof Animal: ${fish instanceof Animal} ✅`);
console.log(`   fish instanceof Rabbit: ${fish instanceof Rabbit} ❌\n`);

console.log("✅ Children are instances of both their class AND parent class!\n");


// ═══════════════════════════════════════════════════════════════
// 14. SUMMARY & BEST PRACTICES
// ═══════════════════════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("✅ SUMMARY & BEST PRACTICES");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

console.log("📌 KEY CONCEPTS:");
console.log("   1. Use 'extends' keyword to create inheritance");
console.log("   2. Children inherit ALL parent properties and methods");
console.log("   3. Children can add their own unique members");
console.log("   4. Use super() to call parent constructor");
console.log("   5. Use super.method() to call parent methods");
console.log("   6. Children can override parent methods\n");

console.log("✅ BEST PRACTICES:");
console.log("   • Use inheritance for 'is-a' relationships");
console.log("   • Keep inheritance hierarchies shallow (2-3 levels max)");
console.log("   • Always call super() first in child constructors");
console.log("   • Override methods when child needs different behavior");
console.log("   • Use meaningful class names that show relationships");
console.log("   • Document inheritance relationships clearly\n");

console.log("❌ AVOID:");
console.log("   • Deep inheritance chains (hard to maintain)");
console.log("   • Forgetting super() in child constructors");
console.log("   • Using inheritance for 'has-a' relationships (use composition)");
console.log("   • Circular inheritance");
console.log("   • Overriding methods unnecessarily\n");

console.log("💡 WHEN TO USE:");
console.log("   ✓ Model real-world hierarchies (Animal → Dog, Cat)");
console.log("   ✓ Share common functionality (Vehicle → Car, Bike)");
console.log("   ✓ Create specialized versions of general classes");
console.log("   ✓ Implement polymorphism (same method, different behavior)\n");

console.log("╔═══════════════════════════════════════════════════════════════╗");
console.log("║            INHERITANCE MASTERED! 🎉                           ║");
console.log("║  Build powerful class hierarchies with confidence! 🚀        ║");
console.log("╚═══════════════════════════════════════════════════════════════╝");

