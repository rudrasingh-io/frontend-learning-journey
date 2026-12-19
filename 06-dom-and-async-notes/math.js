// ============================================
// Math Module - Reusable Mathematical Functions
// ============================================
// This module contains constants and functions for
// calculating circle and sphere properties

// ============================================
// Exported Constants
// ============================================

/**
 * Value of PI (π) - The ratio of a circle's circumference to its diameter
 * Using 3.14 for simplicity (actual value: 3.14159265359...)
 */
export const PI = 3.14;

// ============================================
// Circle Calculations
// ============================================

/**
 * Calculate the area of a circle
 * Formula: A = π × r²
 * 
 * @param {number} radius - The radius of the circle
 * @returns {number} - The area of the circle
 * 
 * Example:
 * getCircleArea(5) returns 78.5
 */
function getCircleArea(radius) {
    return PI * radius * radius;
}

/**
 * Calculate the circumference of a circle
 * Formula: C = 2 × π × r
 * 
 * @param {number} radius - The radius of the circle
 * @returns {number} - The circumference of the circle
 * 
 * Example:
 * getCircleCircumference(5) returns 31.4
 */
function getCircleCircumference(radius) {
    return 2 * PI * radius;
}

// ============================================
// Sphere Calculations
// ============================================

/**
 * Calculate the volume of a sphere
 * Formula: V = (4/3) × π × r³
 * 
 * @param {number} radius - The radius of the sphere
 * @returns {number} - The volume of the sphere
 * 
 * Example:
 * getVolume(5) returns 523.33
 */
function getVolume(radius) {
    return (4 / 3) * PI * Math.pow(radius, 3);
}

// ============================================
// Named Exports
// ============================================
// Export multiple items at once
// These can be imported individually or all together in other files
export { getCircleArea, getCircleCircumference, getVolume };

// ============================================
// Notes on ES6 Module Exports
// ============================================
/*
There are two main export patterns:

1. INLINE EXPORT (used for PI above):
   export const PI = 3.14;

2. EXPORT LIST (used below):
   export { item1, item2, item3 };

Both work the same way, choose based on your preference:
- Inline: Good for constants and single items
- Export list: Good for organizing exports at the end
*/