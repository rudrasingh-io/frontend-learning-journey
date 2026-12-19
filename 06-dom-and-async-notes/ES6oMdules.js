// ============================================
// ES6 Modules - Main Application File
// ============================================
// ES6 Module = An external file that contains reusable code
//              that can be imported into other JavaScript files
//              Can contain variables, classes, functions and more
//              Introduced as part of ECMAScript 2015 (ES6) update

// ============================================
// Importing from math.js Module
// ============================================
// Using named imports with curly braces {}
// Import specific exports: PI constant and three functions
import { PI, getCircleArea, getCircleCircumference, getVolume } from './math.js';

// ============================================
// Using Imported Constants and Functions
// ============================================

console.log('%c📦 ES6 Modules Demo', 'color: #667eea; font-size: 18px; font-weight: bold;');
console.log('%c=====================================', 'color: #764ba2;');

// Display the imported PI constant
console.log("\n🔢 Value of PI:", PI);

// Calculate and display circle area
const radius = 5;
const area = getCircleArea(radius);
console.log(`\n📐 Area of circle with radius ${radius}:`, area.toFixed(2));

// Calculate and display circle circumference
const circumference = getCircleCircumference(radius);
console.log(`⭕ Circumference of circle with radius ${radius}:`, circumference.toFixed(2));

// Calculate and display sphere volume
const volume = getVolume(radius);
console.log(`🌐 Volume of sphere with radius ${radius}:`, volume.toFixed(2));

console.log('\n%c=====================================', 'color: #764ba2;');
console.log('%c✅ All calculations completed!', 'color: #28a745; font-weight: bold;');

// ============================================
// How ES6 Modules Work
// ============================================
/*
1. EXPORT (math.js):
   - Define functions and constants
   - Use 'export' keyword to make them available
   - Can export individually or at the end

2. IMPORT (this file):
   - Use 'import' keyword to bring in exports
   - Specify what to import in curly braces { }
   - Include the file path (must end with .js)

3. MODULE SCOPE:
   - Each module has its own scope
   - Variables/functions are private by default
   - Only exported items are accessible

4. BENEFITS:
   - Code reusability across multiple files
   - Better organization and maintainability
   - Avoid global scope pollution
   - Easier dependency management
*/

// ============================================
// Alternative Import Syntaxes
// ============================================

// Import everything as a namespace object:
// import * as math from './math.js';
// Usage: math.PI, math.getCircleArea(5)

// Rename imports with 'as':
// import { getCircleArea as calculateArea } from './math.js';
// Usage: calculateArea(5)

// Import default export (if available):
// import myFunction from './math.js';

// Mix default and named imports:
// import myDefault, { PI, getCircleArea } from './math.js';