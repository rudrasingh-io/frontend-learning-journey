console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║       JAVASCRIPT NESTED OBJECTS - COMPREHENSIVE GUIDE        ║");
console.log("╚══════════════════════════════════════════════════════════════╝");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📚 SECTION 1: WHAT ARE NESTED OBJECTS?
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📌 1. WHAT ARE NESTED OBJECTS?");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("💡 Definition:");
console.log("   Nested objects are objects inside of other objects.");
console.log("   They allow you to represent more complex data structures.");
console.log("   A child object is enclosed by a parent object.");
console.log("");

console.log("📦 Common Examples:");
console.log("   • Person → { Address, ContactInfo }");
console.log("   • ShoppingCart → { Items, Shipping, Payment }");
console.log("   • Company → { Employee, Department, Location }");
console.log("   • User → { Profile, Settings, Preferences }");
console.log("");

console.log("✨ Benefits:");
console.log("   • Organize related data logically");
console.log("   • Model real-world relationships");
console.log("   • Group properties by category");
console.log("   • Reduce namespace pollution");
console.log("   • Create hierarchical data structures");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 👤 SECTION 2: BASIC NESTED OBJECT - USER EXAMPLE
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("👤 2. BASIC NESTED OBJECT - USER EXAMPLE");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Creating a user object with nested address:");
console.log("");

const user = {
    name: 'John Doe',
    age: 30,
    address: {
        street: '123 Main St',
        city: 'Anytown',
        country: 'USA'
    },
    hobbies: ['reading', 'gaming', 'hiking'],
    isActive: true
};

console.log("User Object Structure:");
console.log("─────────────────────────────────────");
console.log(JSON.stringify(user, null, 2));
console.log("─────────────────────────────────────");
console.log("");

console.log("📊 Object Hierarchy:");
console.log("   user (Parent Object)");
console.log("   ├─ name: 'John Doe'");
console.log("   ├─ age: 30");
console.log("   ├─ address (Nested Object)");
console.log("   │  ├─ street: '123 Main St'");
console.log("   │  ├─ city: 'Anytown'");
console.log("   │  └─ country: 'USA'");
console.log("   ├─ hobbies (Nested Array)");
console.log("   │  ├─ [0]: 'reading'");
console.log("   │  ├─ [1]: 'gaming'");
console.log("   │  └─ [2]: 'hiking'");
console.log("   └─ isActive: true");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔍 SECTION 3: ACCESSING NESTED PROPERTIES
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔍 3. ACCESSING NESTED PROPERTIES");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("Method 1: Dot Notation (Most Common)");
console.log("─────────────────────────────────────");
console.log("   user.name =", user.name);
console.log("   user.age =", user.age);
console.log("   user.address.street =", user.address.street);
console.log("   user.address.city =", user.address.city);
console.log("   user.address.country =", user.address.country);
console.log("   user.isActive =", user.isActive);
console.log("");

console.log("Method 2: Bracket Notation");
console.log("─────────────────────────────────────");
console.log("   user['name'] =", user['name']);
console.log("   user['address']['street'] =", user['address']['street']);
console.log("   user['address']['city'] =", user['address']['city']);
console.log("");

console.log("Method 3: Accessing Nested Arrays");
console.log("─────────────────────────────────────");
console.log("   user.hobbies =", user.hobbies);
console.log("   user.hobbies[0] =", user.hobbies[0]);
console.log("   user.hobbies[1] =", user.hobbies[1]);
console.log("   user.hobbies[2] =", user.hobbies[2]);
console.log("");

console.log("💡 Key Points:");
console.log("   • Dot notation: object.property.nestedProperty");
console.log("   • Bracket notation: object['property']['nested']");
console.log("   • Array access: object.array[index]");
console.log("   • Can mix notations: object.nested['property']");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📦 SECTION 4: DESTRUCTURING NESTED OBJECTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📦 4. DESTRUCTURING NESTED OBJECTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Extracting properties using destructuring:");
console.log("");

// Destructure nested address object
const { 
    name: userName, 
    age: userAge, 
    address: { street, city, country }, 
    hobbies, 
    isActive 
} = user;

console.log("Destructured Variables:");
console.log("─────────────────────────────────────");
console.log("   userName =", userName);
console.log("   userAge =", userAge);
console.log("   street =", street, "(from nested address)");
console.log("   city =", city, "(from nested address)");
console.log("   country =", country, "(from nested address)");
console.log("   hobbies =", hobbies);
console.log("   hobbies[0] =", hobbies[0]);
console.log("   hobbies[1] =", hobbies[1]);
console.log("   hobbies[2] =", hobbies[2]);
console.log("   hobbies.length =", hobbies.length);
console.log("   isActive =", isActive);
console.log("");

console.log("💡 Destructuring Syntax:");
console.log("   const { property, nested: { childProp } } = object");
console.log("");

console.log("✅ Benefits of Destructuring:");
console.log("   • Cleaner, more readable code");
console.log("   • Extract multiple properties at once");
console.log("   • Rename variables during extraction");
console.log("   • Set default values for missing properties");
console.log("");

console.log("📊 Data Types:");
console.log("   typeof hobbies =", typeof hobbies, "(arrays are objects in JavaScript)");
console.log("   Array.isArray(hobbies) =", Array.isArray(hobbies));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🌍 SECTION 5: NESTED OBJECTS WITH CLASSES - COUNTRY EXAMPLE
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🌍 5. NESTED OBJECTS WITH CLASSES - COUNTRY EXAMPLE");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Creating a Country class:");
console.log("");

class Country {
    constructor(name, capital, population) {
        this.name = name;
        this.capital = capital;
        this.population = population;
    }

    getInfo() {
        return `${this.name} - Capital: ${this.capital}, Population: ${this.population.toLocaleString()}`;
    }
}

console.log("Country Class Definition:");
console.log("─────────────────────────────────────");
console.log("   class Country {");
console.log("       constructor(name, capital, population) {");
console.log("           this.name = name;");
console.log("           this.capital = capital;");
console.log("           this.population = population;");
console.log("       }");
console.log("   }");
console.log("");

console.log("Creating a single Country instance:");
console.log("─────────────────────────────────────");
const countryIndia = new Country('India', 'New Delhi', 1393409038);

console.log("   Country Name:", countryIndia.name);
console.log("   Country Capital:", countryIndia.capital);
console.log("   Country Population:", countryIndia.population.toLocaleString());
console.log("   Full Info:", countryIndia.getInfo());
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📊 SECTION 6: ARRAY OF NESTED OBJECTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📊 6. ARRAY OF NESTED OBJECTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Creating an array of Country objects:");
console.log("");

const countries = [
    new Country('USA', 'Washington, D.C.', 331002651),
    new Country('Canada', 'Ottawa', 37742154),
    new Country('Mexico', 'Mexico City', 128932753),
    new Country('Brazil', 'Brasília', 212559417),
    new Country('India', 'New Delhi', 1393409038)
];

console.log("Countries Array Created:");
console.log("   Total countries:", countries.length);
console.log("");

console.log("Accessing Array Elements:");
console.log("─────────────────────────────────────");
console.log("Country 1 (Index 0):");
console.log("   Name:", countries[0].name);
console.log("   Capital:", countries[0].capital);
console.log("   Population:", countries[0].population.toLocaleString());
console.log("");

console.log("Country 2 (Index 1):");
console.log("   Name:", countries[1].name);
console.log("   Capital:", countries[1].capital);
console.log("   Population:", countries[1].population.toLocaleString());
console.log("");

console.log("Country 3 (Index 2):");
console.log("   Name:", countries[2].name);
console.log("   Capital:", countries[2].capital);
console.log("   Population:", countries[2].population.toLocaleString());
console.log("");

console.log("Country 4 (Index 3):");
console.log("   Name:", countries[3].name);
console.log("   Capital:", countries[3].capital);
console.log("   Population:", countries[3].population.toLocaleString());
console.log("");

console.log("Country 5 (Index 4):");
console.log("   Name:", countries[4].name);
console.log("   Capital:", countries[4].capital);
console.log("   Population:", countries[4].population.toLocaleString());
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔁 SECTION 7: ITERATING OVER NESTED OBJECTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔁 7. ITERATING OVER NESTED OBJECTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("Method 1: forEach Loop");
console.log("─────────────────────────────────────");
countries.forEach((countryItem, index) => {
    console.log(`   ${index + 1}. ${countryItem.name} - ${countryItem.capital}`);
});
console.log("");

console.log("Method 2: for...of Loop");
console.log("─────────────────────────────────────");
for (const countryItem of countries) {
    console.log(`   • ${countryItem.getInfo()}`);
}
console.log("");

console.log("Method 3: map() for Transformation");
console.log("─────────────────────────────────────");
const countryNames = countries.map(c => c.name);
console.log("   Country names:", countryNames.join(', '));
console.log("");

const capitals = countries.map(c => c.capital);
console.log("   Capitals:", capitals.join(', '));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔗 SECTION 8: DEEPLY NESTED OBJECTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔗 8. DEEPLY NESTED OBJECTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Example: Company with multiple nesting levels:");
console.log("");

const company = {
    name: 'Tech Corp',
    founded: 2015,
    location: {
        country: 'USA',
        state: 'California',
        city: 'San Francisco',
        office: {
            building: 'Building A',
            floor: 5,
            room: {
                number: 501,
                capacity: 20,
                equipment: {
                    computers: 15,
                    monitors: 30,
                    printers: 2
                }
            }
        }
    },
    employees: 150
};

console.log("Company Object Structure:");
console.log("─────────────────────────────────────");
console.log(JSON.stringify(company, null, 2));
console.log("─────────────────────────────────────");
console.log("");

console.log("Accessing Deeply Nested Properties:");
console.log("─────────────────────────────────────");
console.log("   company.name =", company.name);
console.log("   company.location.country =", company.location.country);
console.log("   company.location.state =", company.location.state);
console.log("   company.location.city =", company.location.city);
console.log("   company.location.office.building =", company.location.office.building);
console.log("   company.location.office.floor =", company.location.office.floor);
console.log("   company.location.office.room.number =", company.location.office.room.number);
console.log("   company.location.office.room.capacity =", company.location.office.room.capacity);
console.log("   company.location.office.room.equipment.computers =", company.location.office.room.equipment.computers);
console.log("   company.location.office.room.equipment.monitors =", company.location.office.room.equipment.monitors);
console.log("   company.location.office.room.equipment.printers =", company.location.office.room.equipment.printers);
console.log("");

console.log("⚠️ Warning About Deep Nesting:");
console.log("   • Can become hard to read and maintain");
console.log("   • Risk of errors if property doesn't exist");
console.log("   • Use optional chaining (?.) for safety");
console.log("   • Consider flattening overly complex structures");
console.log("   • Keep nesting depth reasonable (max 3-4 levels)");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🛡️ SECTION 9: SAFE ACCESS WITH OPTIONAL CHAINING
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🛡️ 9. SAFE ACCESS WITH OPTIONAL CHAINING");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Preventing errors with optional chaining:");
console.log("");

const userWithAddress = {
    name: 'Alice',
    age: 28,
    address: {
        city: 'New York',
        zipCode: '10001'
    }
};

const userWithoutAddress = {
    name: 'Bob',
    age: 32
    // No address property!
};

console.log("User 1 (has address):");
console.log("   Name:", userWithAddress.name);
console.log("   City:", userWithAddress.address.city, "✓");
console.log("");

console.log("User 2 (no address):");
console.log("   Name:", userWithoutAddress.name);
console.log("   Accessing address.city directly would throw ERROR!");
console.log("");

console.log("❌ Without Optional Chaining:");
console.log("   userWithoutAddress.address.city");
console.log("   → TypeError: Cannot read property 'city' of undefined");
console.log("");

console.log("✅ With Optional Chaining:");
console.log("   userWithoutAddress.address?.city =", userWithoutAddress.address?.city);
console.log("   → Returns undefined (no error!)");
console.log("");

console.log("✅ With Default Value:");
console.log("   userWithAddress.address?.city ?? 'Unknown' =", userWithAddress.address?.city ?? 'Unknown');
console.log("   userWithoutAddress.address?.city ?? 'Unknown' =", userWithoutAddress.address?.city ?? 'Unknown');
console.log("");

console.log("💡 Optional Chaining Syntax:");
console.log("   object?.property?.nested");
console.log("   object?.['property']?.['nested']");
console.log("   object?.method?.()");
console.log("   array?.[index]");
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🔄 SECTION 10: MODIFYING NESTED OBJECTS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🔄 10. MODIFYING NESTED OBJECTS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("📖 Updating nested properties:");
console.log("");

const product = {
    id: 101,
    name: 'Laptop',
    specs: {
        cpu: 'Intel i5',
        ram: 8,
        storage: {
            type: 'SSD',
            capacity: 256
        }
    },
    price: 799
};

console.log("Original Product:");
console.log("─────────────────────────────────────");
console.log(JSON.stringify(product, null, 2));
console.log("");

console.log("Modifying nested properties:");
console.log("─────────────────────────────────────");

// Update nested properties
product.specs.ram = 16;
product.specs.storage.capacity = 512;
product.price = 899;

console.log("   product.specs.ram = 16");
console.log("   product.specs.storage.capacity = 512");
console.log("   product.price = 899");
console.log("");

console.log("Modified Product:");
console.log("─────────────────────────────────────");
console.log(JSON.stringify(product, null, 2));
console.log("");

console.log("Adding new nested properties:");
console.log("─────────────────────────────────────");

product.specs.gpu = 'NVIDIA GTX 1650';
product.warranty = {
    years: 2,
    coverage: 'Full'
};

console.log("   product.specs.gpu = 'NVIDIA GTX 1650'");
console.log("   product.warranty = { years: 2, coverage: 'Full' }");
console.log("");

console.log("Final Product:");
console.log("─────────────────────────────────────");
console.log(JSON.stringify(product, null, 2));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 🎯 SECTION 11: PRACTICAL PATTERNS
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("🎯 11. PRACTICAL NESTED OBJECT PATTERNS");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("Pattern 1: User Profile");
console.log("─────────────────────────────────────");
const userProfile = {
    user: {
        info: { id: 1, username: 'john_doe' },
        settings: { theme: 'dark', notifications: true },
        preferences: { language: 'en', timezone: 'UTC-5' }
    }
};
console.log(JSON.stringify(userProfile, null, 2));
console.log("");

console.log("Pattern 2: API Response");
console.log("─────────────────────────────────────");
const apiResponse = {
    status: 'success',
    data: {
        user: { id: 1, name: 'Alice' },
        posts: [{ id: 1, title: 'Hello' }]
    },
    meta: { timestamp: Date.now(), version: '1.0' }
};
console.log(JSON.stringify(apiResponse, null, 2));
console.log("");

console.log("Pattern 3: Shopping Cart");
console.log("─────────────────────────────────────");
const shoppingCart = {
    cart: {
        items: [
            { id: 1, name: 'Keyboard', price: 79.99, qty: 1 },
            { id: 2, name: 'Mouse', price: 29.99, qty: 2 }
        ],
        total: 139.97,
        shipping: { method: 'Express', cost: 9.99 }
    }
};
console.log(JSON.stringify(shoppingCart, null, 2));
console.log("");

// ═══════════════════════════════════════════════════════════════════
// 📋 SECTION 12: SUMMARY & BEST PRACTICES
// ═══════════════════════════════════════════════════════════════════

console.log("════════════════════════════════════════════════════════");
console.log("📋 12. SUMMARY & BEST PRACTICES");
console.log("════════════════════════════════════════════════════════");
console.log("");

console.log("✅ DO:");
console.log("   ✓ Group related properties logically");
console.log("   ✓ Use descriptive property names");
console.log("   ✓ Keep nesting shallow (2-3 levels max)");
console.log("   ✓ Use optional chaining (?.) for safety");
console.log("   ✓ Document complex structures");
console.log("   ✓ Consider TypeScript for type definitions");
console.log("   ✓ Use destructuring for cleaner code");
console.log("");

console.log("❌ DON'T:");
console.log("   ✗ Don't nest too deeply (avoid >4 levels)");
console.log("   ✗ Don't duplicate data across objects");
console.log("   ✗ Don't access without existence checks");
console.log("   ✗ Don't mix unrelated data in same object");
console.log("   ✗ Don't over-complicate simple structures");
console.log("");

console.log("💡 Key Techniques:");
console.log("   1. Dot notation: object.nested.property");
console.log("   2. Bracket notation: object['nested']['property']");
console.log("   3. Destructuring: const { nested: { prop } } = object");
console.log("   4. Optional chaining: object?.nested?.property");
console.log("   5. Nullish coalescing: value ?? default");
console.log("");

console.log("🎯 Common Use Cases:");
console.log("   • User profiles with address/settings");
console.log("   • API responses with nested data");
console.log("   • Configuration objects");
console.log("   • Shopping carts with items/shipping");
console.log("   • Database records with metadata");
console.log("   • Form data with multiple sections");
console.log("");

console.log("📚 Quick Reference:");
console.log("   Access: user.address.city");
console.log("   Destructure: const { address: { city } } = user");
console.log("   Safe access: user?.address?.city");
console.log("   Default: user?.city ?? 'Unknown'");
console.log("   Array: users[0].address.city");
console.log("   Modify: user.address.city = 'New York'");
console.log("");

console.log("╔══════════════════════════════════════════════════════════════╗");
console.log("║          ✅ NESTED OBJECTS GUIDE COMPLETE!                   ║");
console.log("║   Master nested objects for better data organization! 🚀     ║");
console.log("╚══════════════════════════════════════════════════════════════╝");