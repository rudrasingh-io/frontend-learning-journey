// ============================================
// 📅 JAVASCRIPT DATE OBJECT GUIDE
// ============================================
// Understanding Date objects and time manipulation
// Author: JavaScript Learning Series
// Topic: Working with Dates and Times
// ============================================


console.log("\n" + "=".repeat(70));
console.log("📅 JAVASCRIPT DATE OBJECT");
console.log("=".repeat(70) + "\n");


// ============================================
// 📌 SECTION 1: What is the Date Object?
// ============================================
console.log("╔══════════════════════════════════════════════════════════════════╗");
console.log("║           📌 SECTION 1: What is the Date Object?              ║");
console.log("╚══════════════════════════════════════════════════════════════════╝\n");

console.log("📖 DEFINITION:");
console.log("   Date object = Objects that contain values representing dates and times");
console.log("   These date objects can be created, changed, and formatted.\n");

console.log("💡 KEY FEATURES:");
console.log("   ✓ Represents a single moment in time");
console.log("   ✓ Stored as milliseconds since January 1, 1970 UTC (Unix Epoch)");
console.log("   ✓ Can be created in multiple ways");
console.log("   ✓ Provides methods to get and set date/time components\n");

console.log("⚙️  SYNTAX:");
console.log("   new Date()                    // Current date and time");
console.log("   new Date(year, month, day)    // Specific date");
console.log("   new Date('2023-10-30')        // ISO string format\n");


// ============================================
// 🔨 SECTION 2: Creating Date Objects
// ============================================
console.log("\n" + "─".repeat(70));
console.log("🔨 SECTION 2: Creating Date Objects");
console.log("─".repeat(70) + "\n");

// Method 1: Current date and time
console.log("📌 METHOD 1: Current Date and Time\n");
const date = new Date();
console.log("Code:");
console.log("   const date = new Date();\n");
console.log("Result:");
console.log("   " + date);
console.log("\n💬 This creates a Date object with the current date and time.\n");


// Method 2: Specific date with parameters
console.log("\n📌 METHOD 2: Specific Date (Parameters)\n");
const date1 = new Date(2023, 9, 30, 12, 0, 0);
console.log("Code:");
console.log("   const date1 = new Date(2023, 9, 30, 12, 0, 0);\n");
console.log("Parameters:");
console.log("   Year:    2023");
console.log("   Month:   9 (October - months are 0-indexed!)");
console.log("   Day:     30");
console.log("   Hours:   12");
console.log("   Minutes: 0");
console.log("   Seconds: 0\n");
console.log("Result:");
console.log("   " + date1);
console.log("\n⚠️  IMPORTANT: Months are 0-indexed (0 = January, 11 = December)\n");


// Method 3: ISO 8601 format
console.log("\n📌 METHOD 3: ISO 8601 String Format\n");
const date3 = new Date("2023-10-30T12:00:00Z");
console.log("Code:");
console.log("   const date3 = new Date('2023-10-30T12:00:00Z');\n");
console.log("Result:");
console.log("   " + date3);
console.log("\n💡 The 'Z' at the end indicates UTC (Coordinated Universal Time)\n");


// ============================================
// 📥 SECTION 3: Getting Date Components
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📥 SECTION 3: Getting Date Components");
console.log("─".repeat(70) + "\n");

const currentDate = new Date();

console.log("📝 CURRENT DATE:");
console.log("   " + currentDate + "\n");

// Get individual components
const year = currentDate.getFullYear();
const month = currentDate.getMonth() + 1;  // Add 1 because months are 0-indexed
const day = currentDate.getDate();
const dayOfWeek = currentDate.getDay();
const hours = currentDate.getHours();
const minutes = currentDate.getMinutes();
const seconds = currentDate.getSeconds();
const milliseconds = currentDate.getMilliseconds();

console.log("🔧 EXTRACTING COMPONENTS:\n");

console.log("   getFullYear():");
console.log("   Year:              " + year);

console.log("\n   getMonth() + 1:");
console.log("   Month:             " + month + " (Note: getMonth() returns " + currentDate.getMonth() + ", 0-indexed)");

console.log("\n   getDate():");
console.log("   Day:               " + day);

console.log("\n   getDay():");
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
console.log("   Day of Week:       " + dayOfWeek + " (" + dayNames[dayOfWeek] + ")");
console.log("   (0 = Sunday, 6 = Saturday)");

console.log("\n   getHours():");
console.log("   Hours:             " + hours);

console.log("\n   getMinutes():");
console.log("   Minutes:           " + minutes);

console.log("\n   getSeconds():");
console.log("   Seconds:           " + seconds);

console.log("\n   getMilliseconds():");
console.log("   Milliseconds:      " + milliseconds + "\n");


// ============================================
// 📤 SECTION 4: Setting Date Components
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📤 SECTION 4: Setting Date Components");
console.log("─".repeat(70) + "\n");

const date4 = new Date();

console.log("📝 BEFORE MODIFICATIONS:");
console.log("   " + date4 + "\n");

console.log("🔧 APPLYING MODIFICATIONS:\n");

date4.setFullYear(2025);
console.log("   date4.setFullYear(2025)");

date4.setMonth(9);  // October (0-indexed)
console.log("   date4.setMonth(9)          // October");

date4.setDate(12);
console.log("   date4.setDate(12)");

date4.setHours(4);
console.log("   date4.setHours(4)");

date4.setMinutes(10);
console.log("   date4.setMinutes(10)");

date4.setSeconds(7);
console.log("   date4.setSeconds(7)");

date4.setMilliseconds(200);
console.log("   date4.setMilliseconds(200)\n");

console.log("✅ AFTER MODIFICATIONS:");
console.log("   " + date4);
console.log("\n💡 Result: October 12, 2025 at 04:10:07.200\n");


// ============================================
// 🎨 SECTION 5: Formatting Dates
// ============================================
console.log("\n" + "─".repeat(70));
console.log("🎨 SECTION 5: Formatting Dates");
console.log("─".repeat(70) + "\n");

const formatDate = new Date();

console.log("📝 CURRENT DATE:");
console.log("   " + formatDate + "\n");

// Custom formatting - YYYY-MM-DD
const fYear = formatDate.getFullYear();
const fMonth = String(formatDate.getMonth() + 1).padStart(2, '0');
const fDay = String(formatDate.getDate()).padStart(2, '0');
const formattedDate = `${fYear}-${fMonth}-${fDay}`;

console.log("📌 CUSTOM FORMAT 1: YYYY-MM-DD\n");
console.log("Code:");
console.log("   const year = date.getFullYear();");
console.log("   const month = String(date.getMonth() + 1).padStart(2, '0');");
console.log("   const day = String(date.getDate()).padStart(2, '0');");
console.log("   const formatted = `${year}-${month}-${day}`;\n");
console.log("Result:");
console.log("   " + formattedDate + "\n");


// Custom formatting - HH:MM:SS
const fHours = String(formatDate.getHours()).padStart(2, '0');
const fMinutes = String(formatDate.getMinutes()).padStart(2, '0');
const fSeconds = String(formatDate.getSeconds()).padStart(2, '0');
const formattedTime = `${fHours}:${fMinutes}:${fSeconds}`;

console.log("📌 CUSTOM FORMAT 2: HH:MM:SS\n");
console.log("Code:");
console.log("   const hours = String(date.getHours()).padStart(2, '0');");
console.log("   const minutes = String(date.getMinutes()).padStart(2, '0');");
console.log("   const seconds = String(date.getSeconds()).padStart(2, '0');");
console.log("   const formatted = `${hours}:${minutes}:${seconds}`;\n");
console.log("Result:");
console.log("   " + formattedTime + "\n");

console.log("💡 padStart(2, '0') ensures two-digit format:");
console.log("   5 → '05', 12 → '12'\n");


// Built-in formatting methods
console.log("\n📌 BUILT-IN FORMATTING METHODS\n");

console.log("toLocaleDateString():");
console.log("   " + formatDate.toLocaleDateString('en-US'));

console.log("\ntoLocaleTimeString():");
console.log("   " + formatDate.toLocaleTimeString('en-US'));

console.log("\ntoISOString():");
console.log("   " + formatDate.toISOString());

console.log("\ntoDateString():");
console.log("   " + formatDate.toDateString());

console.log("\ntoTimeString():");
console.log("   " + formatDate.toTimeString() + "\n");


// ============================================
// 🧮 SECTION 6: Date Calculations
// ============================================
console.log("\n" + "─".repeat(70));
console.log("🧮 SECTION 6: Date Calculations");
console.log("─".repeat(70) + "\n");

const now = new Date();

console.log("📝 STARTING DATE:");
console.log("   " + now.toDateString() + "\n");


// Add 7 days
console.log("📌 EXAMPLE 1: Add 7 Days\n");
console.log("Code:");
console.log("   const oneWeekLater = new Date(");
console.log("       now.getTime() + 7 * 24 * 60 * 60 * 1000");
console.log("   );\n");

const oneWeekLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

console.log("Calculation:");
console.log("   7 days × 24 hours × 60 minutes × 60 seconds × 1000 ms");
console.log("   = 604,800,000 milliseconds\n");

console.log("Result:");
console.log("   " + oneWeekLater.toDateString() + "\n");


// Subtract 30 days
console.log("\n📌 EXAMPLE 2: Subtract 30 Days\n");
console.log("Code:");
console.log("   const oneMonthEarlier = new Date(");
console.log("       now.getTime() - 30 * 24 * 60 * 60 * 1000");
console.log("   );\n");

const oneMonthEarlier = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

console.log("Result:");
console.log("   " + oneMonthEarlier.toDateString() + "\n");


// Calculate difference between dates
console.log("\n📌 EXAMPLE 3: Calculate Difference Between Dates\n");

const startDate = new Date('2023-10-01');
const endDate = new Date('2023-10-30');

console.log("Start Date: " + startDate.toDateString());
console.log("End Date:   " + endDate.toDateString() + "\n");

console.log("Code:");
console.log("   const diffInMs = date2 - date1;");
console.log("   const diffInDays = Math.floor(diffInMs / (24 * 60 * 60 * 1000));\n");

const diffInMs = endDate - startDate;
const diffInDays = Math.floor(diffInMs / (24 * 60 * 60 * 1000));

console.log("Difference:");
console.log("   Milliseconds: " + diffInMs);
console.log("   Days:         " + diffInDays + " days\n");


// ============================================
// 📊 SECTION 7: Time Conversion Reference
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📊 SECTION 7: Time Conversion Reference");
console.log("─".repeat(70) + "\n");

console.log("╔════════════════════════════════════════════════════════════════╗");
console.log("║                  TIME CONVERSION TABLE                         ║");
console.log("╠════════════════════════════════════════════════════════════════╣");
console.log("║ Unit          │ Milliseconds                                   ║");
console.log("╠════════════════════════════════════════════════════════════════╣");
console.log("║ 1 second      │ 1,000 ms                                       ║");
console.log("║ 1 minute      │ 60,000 ms      (60 × 1,000)                    ║");
console.log("║ 1 hour        │ 3,600,000 ms   (60 × 60 × 1,000)               ║");
console.log("║ 1 day         │ 86,400,000 ms  (24 × 60 × 60 × 1,000)          ║");
console.log("║ 1 week        │ 604,800,000 ms (7 × 24 × 60 × 60 × 1,000)      ║");
console.log("╚════════════════════════════════════════════════════════════════╝\n");


// ============================================
// 📋 SECTION 8: Common Methods Summary
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📋 SECTION 8: Common Methods Summary");
console.log("─".repeat(70) + "\n");

console.log("╔════════════════════════════════════════════════════════════════╗");
console.log("║                    GET METHODS                                 ║");
console.log("╠════════════════════════════════════════════════════════════════╣");
console.log("║ Method              │ Returns                                  ║");
console.log("╠════════════════════════════════════════════════════════════════╣");
console.log("║ getFullYear()       │ 4-digit year (2023)                      ║");
console.log("║ getMonth()          │ Month (0-11, 0 = January)                ║");
console.log("║ getDate()           │ Day of month (1-31)                      ║");
console.log("║ getDay()            │ Day of week (0-6, 0 = Sunday)            ║");
console.log("║ getHours()          │ Hours (0-23)                             ║");
console.log("║ getMinutes()        │ Minutes (0-59)                           ║");
console.log("║ getSeconds()        │ Seconds (0-59)                           ║");
console.log("║ getMilliseconds()   │ Milliseconds (0-999)                     ║");
console.log("║ getTime()           │ Milliseconds since Unix Epoch            ║");
console.log("╚════════════════════════════════════════════════════════════════╝\n");

console.log("╔════════════════════════════════════════════════════════════════╗");
console.log("║                    SET METHODS                                 ║");
console.log("╠════════════════════════════════════════════════════════════════╣");
console.log("║ Method                  │ Description                          ║");
console.log("╠════════════════════════════════════════════════════════════════╣");
console.log("║ setFullYear(year)       │ Set year                             ║");
console.log("║ setMonth(month)         │ Set month (0-11)                     ║");
console.log("║ setDate(day)            │ Set day of month (1-31)              ║");
console.log("║ setHours(hours)         │ Set hours (0-23)                     ║");
console.log("║ setMinutes(minutes)     │ Set minutes (0-59)                   ║");
console.log("║ setSeconds(seconds)     │ Set seconds (0-59)                   ║");
console.log("║ setMilliseconds(ms)     │ Set milliseconds (0-999)             ║");
console.log("║ setTime(ms)             │ Set time from Unix Epoch             ║");
console.log("╚════════════════════════════════════════════════════════════════╝\n");


// ============================================
// 🎓 SECTION 9: Best Practices
// ============================================
console.log("\n" + "─".repeat(70));
console.log("🎓 SECTION 9: Best Practices");
console.log("─".repeat(70) + "\n");

console.log("✅ DO:");
console.log("   ✓ Always add 1 to getMonth() when displaying to users");
console.log("   ✓ Use ISO string format for storing dates");
console.log("   ✓ Use getTime() for date comparisons");
console.log("   ✓ Use toLocaleDateString() for user-friendly display");
console.log("   ✓ Use padStart() for consistent two-digit formatting");
console.log("   ✓ Handle timezone differences carefully\n");

console.log("❌ DON'T:");
console.log("   ✗ Don't forget that months are 0-indexed");
console.log("   ✗ Don't manually parse date strings");
console.log("   ✗ Don't ignore timezone differences");
console.log("   ✗ Don't assume all months have 30 days");
console.log("   ✗ Don't modify date objects without creating copies\n");

console.log("💡 TIPS:");
console.log("   • Use Date.now() for current timestamp");
console.log("   • Consider libraries like Moment.js or Day.js for complex operations");
console.log("   • Store dates as ISO strings in databases");
console.log("   • Test with different timezones");
console.log("   • Use UTC methods (getUTCHours, etc.) for server-side work\n");


// ============================================
// 🚀 SECTION 10: Practical Examples
// ============================================
console.log("\n" + "─".repeat(70));
console.log("🚀 SECTION 10: Practical Examples");
console.log("─".repeat(70) + "\n");

// Example 1: Age calculator
console.log("📌 EXAMPLE 1: Calculate Age\n");

const birthDate = new Date('1990-05-15');
const today = new Date();
const ageInMs = today - birthDate;
const ageInYears = Math.floor(ageInMs / (365.25 * 24 * 60 * 60 * 1000));

console.log("Birth Date: " + birthDate.toDateString());
console.log("Today:      " + today.toDateString());
console.log("Age:        " + ageInYears + " years old\n");


// Example 2: Check if date is weekend
console.log("\n📌 EXAMPLE 2: Check if Weekend\n");

const checkDate = new Date();
const isWeekend = checkDate.getDay() === 0 || checkDate.getDay() === 6;

console.log("Date:       " + checkDate.toDateString());
console.log("Day of Week: " + dayNames[checkDate.getDay()]);
console.log("Is Weekend? " + (isWeekend ? "Yes ✅" : "No ❌") + "\n");


// Example 3: Days until event
console.log("\n📌 EXAMPLE 3: Days Until Event\n");

const eventDate = new Date('2024-12-25');
const currentDate2 = new Date();
const daysUntil = Math.ceil((eventDate - currentDate2) / (24 * 60 * 60 * 1000));

console.log("Event Date: " + eventDate.toDateString());
console.log("Today:      " + currentDate2.toDateString());
console.log("Days Until: " + (daysUntil > 0 ? daysUntil + " days" : "Event passed") + "\n");


// ============================================
// 📖 SECTION 11: Summary
// ============================================
console.log("\n" + "─".repeat(70));
console.log("📖 SECTION 11: Summary");
console.log("─".repeat(70) + "\n");

console.log("🎯 KEY TAKEAWAYS:\n");
console.log("   1️⃣  Date objects represent a moment in time");
console.log("   2️⃣  Months are 0-indexed (0 = January, 11 = December)");
console.log("   3️⃣  Use get methods to retrieve date components");
console.log("   4️⃣  Use set methods to modify date components");
console.log("   5️⃣  Format dates using built-in methods or custom formatting");
console.log("   6️⃣  Calculate date differences using getTime()");
console.log("   7️⃣  1 day = 86,400,000 milliseconds");
console.log("   8️⃣  Always handle timezones carefully\n");

console.log("🚀 COMMON USE CASES:");
console.log("   • Display current date and time");
console.log("   • Calculate age from birthdate");
console.log("   • Create countdowns and timers");
console.log("   • Schedule events and reminders");
console.log("   • Log timestamps");
console.log("   • Format dates for different locales\n");


console.log("\n" + "=".repeat(70));
console.log("✅ DATE OBJECT GUIDE COMPLETE!");
console.log("=".repeat(70) + "\n");

console.log("💡 Practice working with dates to master time-based applications!");
console.log("📅 Check the HTML file for interactive demos!\n");
