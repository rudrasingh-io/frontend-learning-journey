// ===== JAVASCRIPT TYPE CONVERSION DEMO =====

console.log("===== 1. ORIGINAL VALUES =====");
let age = 18;
let name = "Rudra";
console.log("age:", age, "| type:", typeof age); // number
console.log("name:", name, "| type:", typeof name); // string

console.log("\n===== 2. TYPE CONVERSIONS =====");
let x = "Rudra";
let y = "Rudra";
let z = "Rudra";

x = Number(x);      // Convert string to number
y = String(y);      // Convert to string (already a string)
z = Boolean(z);     // Convert to boolean

console.log("Number('Rudra'):", x, "| type:", typeof x); // NaN (Not a Number) - type: number
console.log("String('Rudra'):", y, "| type:", typeof y); // Rudra - type: string
console.log("Boolean('Rudra'):", z, "| type:", typeof z); // true - type: boolean

console.log("\n===== 3. USING .toString() METHOD =====");
const pi = 3.14;
console.log("pi.toString():", pi.toString(), "| original type:", typeof pi); // "3.14" but pi is still number

console.log("\n===== 4. TYPE COERCION IN OPERATIONS =====");
console.log("18 + 'Rudra' =", age + name); // "18Rudra" (concatenation)
console.log("typeof (18 + 'Rudra') =", typeof (age + name)); // string
console.log("18 + Number('Rudra') =", age + Number(name)); // NaN
console.log("typeof (18 + Number('Rudra')) =", typeof (age + Number(name))); // number

console.log("\n===== 5. SPECIAL TYPES IN JAVASCRIPT =====");
console.log("typeof NaN =", typeof NaN); // number (surprising!)
console.log("typeof Infinity =", typeof Infinity); // number
console.log("typeof null =", typeof null); // object (known JavaScript quirk)
console.log("typeof undefined =", typeof undefined); // undefined

console.log("\n===== 6. BOOLEAN CONVERSION EXAMPLES =====");
console.log("Boolean('') =", Boolean('')); // false (empty string)
console.log("Boolean('Rudra') =", Boolean('Rudra')); // true (non-empty string)
console.log("Boolean(0) =", Boolean(0)); // false
console.log("Boolean(18) =", Boolean(18)); // true
console.log("Boolean(null) =", Boolean(null)); // false
console.log("Boolean(undefined) =", Boolean(undefined)); // false

