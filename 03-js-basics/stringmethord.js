// ===== STRING METHODS DEMONSTRATION =====
// String: A sequence of characters used to represent text
// Strings in JavaScript are immutable (cannot be changed after creation)

let username = "Rudra";
console.log("Original username:", username); // Output: Rudra

// ===== 1. typeof Operator =====
// Returns the data type of a variable
// Syntax: typeof variable
console.log("Type of username:", typeof username); // Output: string

// ===== 2. length Property =====
// Returns the number of characters in a string (not a method, it's a property)
// Syntax: string.length
console.log("Length of username:", username.length); // Output: 5

// ===== 3. toUpperCase() Method =====
// Converts all characters in the string to uppercase letters
// Does NOT modify the original string, returns a new string
// Syntax: string.toUpperCase()
console.log("Uppercase:", username.toUpperCase()); // Output: RUDRA
console.log("Original still:", username); // Output: Rudra (unchanged)

// ===== 4. toLowerCase() Method =====
// Converts all characters in the string to lowercase letters
// Does NOT modify the original string, returns a new string
// Syntax: string.toLowerCase()
console.log("Lowercase:", username.toLowerCase()); // Output: rudra

// ===== 5. charAt(index) Method =====
// Returns the character at a specified index position
// Index starts at 0: R=0, u=1, d=2, r=3, a=4
// If index is out of range, returns empty string ""
// Syntax: string.charAt(index)
console.log("Character at index 2:", username.charAt(2)); // Output: d
console.log("Character at index 0:", username.charAt(0)); // Output: R

// ===== 6. indexOf(searchValue) Method =====
// Finds the FIRST occurrence of a substring and returns its index
// Returns -1 if the substring is not found
// Case-sensitive search
// Syntax: string.indexOf(searchValue)
console.log("Index of 'd':", username.indexOf('d')); // Output: 2
console.log("Index of 'x':", username.indexOf('x')); // Output: -1 (not found)

// ===== 7. lastIndexOf(searchValue) Method =====
// Finds the LAST occurrence of a substring and returns its index
// Returns -1 if the substring is not found
// Useful when a character appears multiple times
// Syntax: string.lastIndexOf(searchValue)
console.log("Last index of 'r':", username.lastIndexOf('r')); // Output: 3
console.log("Last index of 'u':", username.lastIndexOf('u')); // Output: 1

// ===== 8. substring(start, end) Method =====
// Extracts characters between two indices (start to end-1)
// End index is NOT included in the result
// Cannot accept negative values (treats them as 0)
// Syntax: string.substring(startIndex, endIndex)
console.log("Substring (1,4):", username.substring(1, 4)); // Output: udr (indices 1,2,3)

// ===== 9. slice(start, end) Method =====
// Similar to substring, but can accept negative indices
// Negative index counts from the end: -1 is last character

// End index is NOT included in the result

// Syntax: string.slice(startIndex, endIndex)
console.log("Slice (1,4):", username.slice(1, 4)); // Output: udr
console.log("Slice (-3):", username.slice(-3)); // Output: dra (last 3 characters)
console.log("Slice (username.length - 3):", username.slice(username.length - 3)); // Output: dra (last 3 characters)
console.log("Slice (username.indexOf('d')):", username.slice(username.indexOf('d'))); // Output: dra

// ===== 10. replace(searchValue, newValue) Method =====
// Replaces the FIRST occurrence of a value with another value
// Does NOT modify the original string
// Case-sensitive
// To replace all occurrences, use replaceAll() or regex with /g flag
// Syntax: string.replace(oldValue, newValue)
console.log("Replace 'Rudra' with 'John':", username.replace('Rudra', 'John')); // Output: John
console.log("Replace 'u' with 'U':", username.replace('u', 'U')); // Output: RUdra (only first 'u')

// ===== 11. includes(searchValue) Method =====
// Checks if a string contains a specified substring
// Returns true if found, false if not found
// Case-sensitive
// Syntax: string.includes(searchValue)
console.log("Includes 'dra':", username.includes('dra')); // Output: true
console.log("Includes 'xyz':", username.includes('xyz')); // Output: false

// ===== 12. startsWith(searchValue) Method =====
// Checks if a string starts with a specified substring
// Returns true or false
// Case-sensitive
// Syntax: string.startsWith(searchValue)
console.log("Starts with 'Ru':", username.startsWith('Ru')); // Output: true
console.log("Starts with 'ru':", username.startsWith('ru')); // Output: false (case-sensitive)

console.log("###############################"); 
if (username.startsWith(' ')) {
    console.log("Username starts with space (incorrect!)");
} else {
    console.log("Username does not start with space (correct!)");
 } 
console.log("###############################");  

// ===== 13. endsWith(searchValue) Method =====
// Checks if a string ends with a specified substring
// Returns true or false
// Case-sensitive
// Syntax: string.endsWith(searchValue)
console.log("Ends with 'ra':", username.endsWith('ra')); // Output: true
console.log("Ends with 'Ra':", username.endsWith('Ra')); // Output: false (case-sensitive)

// ===== 14. split(separator) Method =====
// Splits a string into an array of substrings based on a separator
// The separator is removed from the result
// Useful for breaking strings into words or characters
// Syntax: string.split(separator)
console.log("Split by 'u':", username.split('u')); // Output: ['R', 'dra']
console.log("Split by '':", username.split('')); // Output: ['R','u','d','r','a'] (each character)

// ===== 15. trim() Method =====
// Removes whitespace from BOTH ends of a string
// Whitespace includes spaces, tabs, and newlines
// Does NOT remove spaces in the middle
// Also available: trimStart() and trimEnd()
// Syntax: string.trim()
let spacedUsername = "   " + username + "   ";
console.log("Before trim:", spacedUsername); // Output: "   Rudra   "
console.log("After trim:", spacedUsername.trim()); // Output: "Rudra"

// ===== 16. concat(string1, string2, ...) Method =====
// Joins two or more strings together
// Alternative to using the + operator
// Returns a new string
// Syntax: string1.concat(string2, string3, ...)
console.log("Concatenated with ' Pratap':", username.concat('Pratap')); // Output: Rudra Pratap
console.log("Multiple concat:", username.concat(' ', 'Pratap', ' ', 'Singh')); // Output: Rudra Pratap Singh

// ===== 17. repeat(count) Method =====
// Returns a new string with the original string repeated a specified number of times
// Useful for creating patterns or padding
// Syntax: string.repeat(count)
console.log("Repeat username 3 times:", username.repeat(3)); // Output: RudraRudraRudra
console.log("Repeat '-' 10 times:", '-'.repeat(10)); // Output: ----------

// ===== 18. padStart(targetLength, padString) Method =====
// Pads the current string with another string from the START (left side)
// Keeps padding until the string reaches the target length
// If padString is too long, it will be truncated
// Useful for formatting numbers, creating fixed-width strings
// Syntax: string.padStart(targetLength, padString)
let number = "5";
console.log("Original number:", number); // Output: 5
console.log("PadStart with zeros:", number.padStart(3, '0')); // Output: 005
console.log("PadStart to length 5:", number.padStart(5, '0')); // Output: 00005

let price = "99";
console.log("Price with $:", price.padStart(5, '$')); // Output: $$$99

let code = "42";
console.log("Code padded:", code.padStart(6, 'X')); // Output: XXXX42

// ===== 19. padEnd(targetLength, padString) Method =====
// Pads the current string with another string from the END (right side)
// Keeps padding until the string reaches the target length
// If padString is too long, it will be truncated
// Useful for aligning text, creating table-like output
// Syntax: string.padEnd(targetLength, padString)
console.log("Original number:", number); // Output: 5
console.log("PadEnd with zeros:", number.padEnd(3, '0')); // Output: 500
console.log("PadEnd to length 5:", number.padEnd(5, '0')); // Output: 50000

let name = "Rudra";
console.log("Name padded with dots:", name.padEnd(10, '.')); // Output: Rudra.....

let label = "Price";
console.log("Label padded:", label.padEnd(15, ' ') + "$100"); // Output: Price          $100

// Practical Example: Creating formatted table
console.log("\n===== PRACTICAL PADDING EXAMPLE =====");
console.log("Name".padEnd(15) + "Age".padStart(5) + "  " + "City".padEnd(12));
console.log("Rudra".padEnd(15) + "25".padStart(5) + "  " + "Delhi".padEnd(12));
console.log("John".padEnd(15) + "30".padStart(5) + "  " + "Mumbai".padEnd(12));
console.log("Alice".padEnd(15) + "28".padStart(5) + "  " + "Bangalore".padEnd(12));

// ===== METHOD CHAINING =====
// Multiple methods can be called in sequence (chained together)
// Each method returns a new string that the next method operates on
// Very powerful for complex string transformations
let complexExample = "  Hello, Rudra!  ";
console.log("\n===== METHOD CHAINING EXAMPLE =====");
console.log("Original string:", complexExample);

// Step-by-step breakdown:
// 1. trim() removes spaces: "Hello, Rudra!"
// 2. toUpperCase() converts to: "HELLO, RUDRA!"
// 3. replace() changes to: "HELLO, JOHN!"
// 4. split(', ') creates array: ["HELLO", "JOHN!"]
// 5. [1] gets second element: "JOHN!"
let result = complexExample.trim().toUpperCase().replace('RUDRA', 'JOHN').split(', ')[1];
console.log("Complex method chaining result:", result); // Output: JOHN!

// ===== SUMMARY =====
console.log("\n===== KEY POINTS =====");
console.log("✅ Strings are immutable - methods return NEW strings");
console.log("✅ Most methods are case-sensitive");
console.log("✅ Index positions start at 0");
console.log("✅ Negative indices (in slice) count from the end");
console.log("✅ Method chaining allows complex operations in one line");
console.log("✅ Always check for -1 when using indexOf/lastIndexOf");

const email =`rudra@example.com`;
console.log("\n===== PRACTICAL EMAIL EXAMPLE =====");
console.log(`${email}`);
console.log("Email username:", email.slice(0, email.indexOf('@'))); // Output: rudra
console.log("Email domain:", email.slice(email.indexOf('@') + 1)); // Output: example.com

// ===== PRACTICAL EXAMPLE: NAME FORMATTER =====
// This example shows how to format a name with proper capitalization
// First letter uppercase, rest lowercase

let nick = window.prompt("Enter your name:");
console.log("\n===== NAME FORMATTER EXAMPLE =====");
console.log("You entered name:", nick);

// Check if user clicked Cancel or entered empty string
if (nick === null || nick.trim() === '') {
    console.log("⚠️ No name entered. Using default name.");
    nick = "Guest";
} else {
    nick = nick.trim(); // Remove whitespace from both ends
    console.log("After trimming:", nick);
}

// ===== METHOD 1: Step-by-Step Approach =====
console.log("\n--- Method 1: Step by Step ---");

// Step 1: Get the first character
let letter = nick.charAt(0);
console.log("1. First character:", letter); // Example: "r" from "rudra"

// Step 2: Convert first character to uppercase
letter = letter.toUpperCase();
console.log("2. First char uppercase:", letter); // Example: "R"

// Step 3: Get all remaining characters (from index 1 to end)
let extraLetters = nick.slice(1);
console.log("3. Remaining characters:", extraLetters); // Example: "udra"

// Step 4: Convert remaining characters to lowercase
extraLetters = extraLetters.toLowerCase();
console.log("4. Remaining lowercase:", extraLetters); // Example: "udra"

// Step 5: Combine first letter with remaining letters
let result3 = letter + extraLetters;
console.log("5. Final formatted name:", result3); // Example: "Rudra"

// ===== METHOD 2: Method Chaining (More Efficient) =====
console.log("\n--- Method 2: Method Chaining ---");

// This does the same thing in ONE line:
// 1. charAt(0).toUpperCase() - Get first char and make it uppercase
// 2. slice(1).toLowerCase() - Get rest of string and make it lowercase
// 3. Concatenate them with +
let result4 = nick.charAt(0).toUpperCase() + nick.slice(1).toLowerCase();
console.log("Chained result:", result4); // Example: "Rudra"

// ===== COMPARISON =====
console.log("\n--- Comparison ---");
console.log("Step-by-step result:", result3);
console.log("Method chaining result:", result4);
console.log("Are they equal?", result3 === result4); // Should be true

// ===== MORE EXAMPLES =====
console.log("\n--- Additional Examples ---");

// Example with all lowercase input
let lowercase = "john";
let formatted1 = lowercase.charAt(0).toUpperCase() + lowercase.slice(1).toLowerCase();
console.log(`"${lowercase}" formatted to "${formatted1}"`); // "john" → "John"

// Example with all uppercase input
let uppercase = "MARY";
let formatted2 = uppercase.charAt(0).toUpperCase() + uppercase.slice(1).toLowerCase();
console.log(`"${uppercase}" formatted to "${formatted2}"`); // "MARY" → "Mary"

// Example with mixed case input
let mixedCase = "aLiCe";
let formatted3 = mixedCase.charAt(0).toUpperCase() + mixedCase.slice(1).toLowerCase();
console.log(`"${mixedCase}" formatted to "${formatted3}"`); // "aLiCe" → "Alice"

// ===== KEY POINTS =====
console.log("\n===== KEY POINTS =====");
console.log("✅ charAt(0) gets the first character");
console.log("✅ slice(1) gets everything from index 1 to the end");
console.log("✅ Method chaining makes code cleaner and more efficient");
console.log("✅ This pattern is useful for proper name capitalization");

// ===== END OF FILE =====