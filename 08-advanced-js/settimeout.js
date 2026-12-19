// ============================================
// setTimeout() - JavaScript Timing Function
// ============================================
// setTimeout() = function in Javascript that allows you to schedule
//                the execution of a function after an amount of time (milliseconds)
//                Times are approximate (varies based on the workload of the Javascript runtime env.)
//                Syntax: setTimeout(callback, delay);

// clearTimeout() = function in Javascript that allows you to cancel a scheduled timeout
//                  Syntax: clearTimeout(timeoutID);
//                  timeoutID is the value returned by setTimeout() when you schedule the function

// ============================================
// Basic Examples (Logged to Console)
// ============================================

// Example 1: setTimeout with named function
function delayedGreeting() {
    console.log("Hello after 2 seconds!");
}
setTimeout(delayedGreeting, 2000);

// Example 2: setTimeout with arrow function
setTimeout(() => {
    console.log("Hello after 4 seconds!");
}, 4000);

// Example 3: Using clearTimeout to cancel a timeout
const timeoutID = setTimeout(() => {
    console.log("Hello after 6 seconds!");
}, 6000);

// Cancel the scheduled timeout before it executes
clearTimeout(timeoutID);
console.log("Timeout cancelled before execution.");

// ============================================
// Interactive Demo Functions
// ============================================

// Global variable to store the timeout ID
let timerID = null;

/**
 * Starts a 3-second timer and displays a message when complete
 */
function startTimer() {
    const messageElement = document.getElementById("timerMessage");
    
    // Clear any existing timer
    if (timerID) {
        clearTimeout(timerID);
    }
    
    // Display starting message
    messageElement.innerText = "⏳ Timer started... waiting 3 seconds";
    messageElement.style.color = "#667eea";
    console.log("Timer started!");
    
    // Set new timer
    timerID = setTimeout(() => {
        messageElement.innerText = "✅ Time's up! Timer completed!";
        messageElement.style.color = "#28a745";
        console.log("Timer finished after 3 seconds!");
        timerID = null; // Reset timer ID
    }, 3000);
}

/**
 * Cancels the active timer if one is running
 */
function cancelTimer() {
    const messageElement = document.getElementById("timerMessage");
    
    if (timerID) {
        clearTimeout(timerID);
        messageElement.innerText = "🚫 Timer cancelled successfully!";
        messageElement.style.color = "#dc3545";
        console.log("Timer cancelled before it finished.");
        timerID = null; // Reset timer ID
    } else {
        messageElement.innerText = "⚠️ No active timer to cancel!";
        messageElement.style.color = "#ffc107";
        console.log("No active timer found.");
    }
}

// ============================================
// setInterval() - Repeating Timer Function
// ============================================
// setInterval() = function in Javascript that allows you to repeatedly execute
//                 a function at specified intervals (milliseconds)
//                 Continues to run until you call clearInterval()
//                 Syntax: setInterval(callback, interval);

// clearInterval() = function in Javascript that allows you to stop a repeating interval
//                   Syntax: clearInterval(intervalID);
//                   intervalID is the value returned by setInterval() when you schedule the function

// ============================================
// setInterval Demo Functions
// ============================================

// Global variables for interval demo
let intervalID = null;
let count = 0;

/**
 * Starts a repeating counter that increments every second
 */
function startCounter() {
    const messageElement = document.getElementById("counterMessage");
    
    // If already running, don't start another
    if (intervalID) {
        messageElement.innerText = "⚠️ Counter is already running!";
        messageElement.style.color = "#ffc107";
        return;
    }
    
    // Start counting
    messageElement.innerText = `🔢 Count: ${count}`;
    messageElement.style.color = "#667eea";
    console.log("Counter started!");
    
    // Set interval to increment every second
    intervalID = setInterval(() => {
        count++;
        messageElement.innerText = `🔢 Count: ${count}`;
        messageElement.style.color = "#28a745";
        console.log(`Count: ${count}`);
    }, 1000);
}

/**
 * Stops the running counter
 */
function stopCounter() {
    const messageElement = document.getElementById("counterMessage");
    
    if (intervalID) {
        clearInterval(intervalID);
        messageElement.innerText = `⏹️ Counter stopped at: ${count}`;
        messageElement.style.color = "#dc3545";
        console.log(`Counter stopped at: ${count}`);
        intervalID = null;
    } else {
        messageElement.innerText = "⚠️ No active counter to stop!";
        messageElement.style.color = "#ffc107";
        console.log("No active counter found.");
    }
}

/**
 * Resets the counter to zero
 */
function resetCounter() {
    const messageElement = document.getElementById("counterMessage");
    
    // Stop the interval if running
    if (intervalID) {
        clearInterval(intervalID);
        intervalID = null;
    }
    
    // Reset count
    count = 0;
    messageElement.innerText = "🔄 Counter reset to 0";
    messageElement.style.color = "#667eea";
    console.log("Counter reset!");
}