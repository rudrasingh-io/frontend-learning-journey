// ============================================
// Interactive Stopwatch - JavaScript
// ============================================
// A fully functional stopwatch with start, stop, and reset features
// Uses Date.now() for accurate time tracking and setInterval() for updates

// ============================================
// Global Variables
// ============================================
const display = document.getElementById("stopwatch");
const statusIndicator = document.getElementById("statusIndicator");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let startTime = 0;          // Timestamp when stopwatch started
let elapsedTime = 0;        // Total elapsed time in milliseconds
let timerInterval = null;   // Reference to setInterval
let running = false;        // Current state of stopwatch

// ============================================
// Main Functions
// ============================================

/**
 * Start the stopwatch
 * Records the start time and begins updating the display
 */
function startStopwatch() {
    if (!running) {
        // Calculate start time accounting for any previous elapsed time
        startTime = Date.now() - elapsedTime;
        
        // Update display every 100ms (10 times per second)
        timerInterval = setInterval(updateDisplay, 100);
        
        running = true;
        updateButtonStates();
        updateStatusIndicator();
        
        // Add visual feedback
        display.classList.add('running');
        
        console.log('⏱️ Stopwatch started!');
    }
}

/**
 * Stop (pause) the stopwatch
 * Saves the current elapsed time and stops updates
 */
function stopStopwatch() {
    if (running) {
        // Stop the interval
        clearInterval(timerInterval);
        
        // Save elapsed time
        elapsedTime = Date.now() - startTime;
        
        running = false;
        updateButtonStates();
        updateStatusIndicator();
        
        // Remove visual feedback
        display.classList.remove('running');
        
        console.log('⏸️ Stopwatch stopped at:', formatTime(elapsedTime));
    }
}

/**
 * Reset the stopwatch to zero
 * Clears all timers and resets display
 */
function resetStopwatch() {
    // Clear any running interval
    clearInterval(timerInterval);
    
    // Reset all variables
    elapsedTime = 0;
    running = false;
    
    // Update display and UI
    updateDisplay();
    updateButtonStates();
    updateStatusIndicator();
    display.classList.remove('running');
    
    console.log('🔄 Stopwatch reset!');
}

/**
 * Update the stopwatch display
 * Calculates current elapsed time and formats it
 */
function updateDisplay() {
    // Calculate time elapsed
    const timeElapsed = running ? Date.now() - startTime : elapsedTime;
    
    // Convert milliseconds to hours, minutes, seconds, and milliseconds
    const hours = Math.floor(timeElapsed / (1000 * 60 * 60)) % 24;
    const minutes = Math.floor(timeElapsed / (1000 * 60)) % 60;
    const seconds = Math.floor(timeElapsed / 1000) % 60;
    const milliseconds = Math.floor((timeElapsed % 1000) / 10); // Get centiseconds (00-99)
    
    // Format and display with milliseconds
    display.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds)}`;
}

/**
 * Pad numbers with leading zeros for consistent display
 * 
 * This function ensures all numbers are displayed with at least 2 digits
 * by adding a leading zero if the number is single-digit.
 * 
 * How it works:
 * 1. String(number) - Converts the number to a string
 * 2. padStart(2, '0') - Adds '0' at the start if string length < 2
 * 
 * Examples:
 * - pad(5)   → "05"  (adds one 0)
 * - pad(45)  → "45"  (already 2 digits)
 * - pad(123) → "123" (more than 2 digits, no change)
 * - pad(0)   → "00"  (adds one 0)
 * 
 * Why we need it:
 * Without pad: 5:3:9    ❌ Looks uneven
 * With pad:    05:03:09 ✅ Looks professional
 * 
 * @param {number} number - Number to pad (0-99 typically)
 * @returns {string} - Padded string with minimum 2 characters (e.g., "05")
 */
function pad(number) {
    return String(number).padStart(2, '0');
}

/**
 * Format time for console logging
 * @param {number} milliseconds - Time in milliseconds
 * @returns {string} - Formatted time string
 */
function formatTime(milliseconds) {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60)) % 24;
    const minutes = Math.floor(milliseconds / (1000 * 60)) % 60;
    const seconds = Math.floor(milliseconds / 1000) % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(ms)}`;
}

// ============================================
// UI Update Functions
// ============================================

/**
 * Update button enabled/disabled states based on stopwatch state
 */
function updateButtonStates() {
    if (running) {
        startBtn.disabled = true;
        stopBtn.disabled = false;
    } else {
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }
}

/**
 * Update the status indicator visual state
 */
function updateStatusIndicator() {
    if (running) {
        statusIndicator.classList.add('running');
    } else {
        statusIndicator.classList.remove('running');
    }
}

// ============================================
// Event Listeners
// ============================================
startBtn.addEventListener("click", startStopwatch);
stopBtn.addEventListener("click", stopStopwatch);
resetBtn.addEventListener("click", resetStopwatch);

// ============================================
// Initialization
// ============================================

// Set initial display
updateDisplay();
updateButtonStates();
updateStatusIndicator();

// Welcome message in console
console.log('%c⏱️ Interactive Stopwatch Initialized!', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cFeatures: Start, Stop, Reset with accurate time tracking', 'color: #764ba2; font-size: 12px;');
