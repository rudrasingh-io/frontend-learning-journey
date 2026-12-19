// ============================================
// 3D Digital Clock - JavaScript
// ============================================
// This clock displays real-time updates with 12/24-hour format options
// Uses setInterval() to update every second

// Global variables
let is24HourFormat = false;
let animationEnabled = true;

/**
 * Main function to update the clock display
 */
function updateClock() {
    const now = new Date();
    
    // Get current time components
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    let timeString;
    
    if (is24HourFormat) {
        // 24-hour format (00:00:00)
        timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    } else {
        // 12-hour format with AM/PM
        const meridiem = (hours >= 12) ? 'PM' : 'AM';
        const displayHours = (hours % 12) || 12; // Convert 0 to 12 for midnight
        timeString = `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${meridiem}`;
    }
    
    // Update clock display
    document.getElementById("clock").innerText = timeString;
    
    // Update date display
    updateDate();
    
    // Log to console
    console.log("Current time:", timeString);
}

/**
 * Update the date display
 */
function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('en-US', options);
    document.getElementById("dateDisplay").innerText = `📅 ${dateString}`;
}

/**
 * Toggle between 12-hour and 24-hour format
 */
function toggleFormat() {
    is24HourFormat = !is24HourFormat;
    updateClock(); // Immediately update to show new format
    
    // Visual feedback
    const btn = event.target;
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 100);
    
    console.log(`Format changed to: ${is24HourFormat ? '24-hour' : '12-hour'}`);
}

/**
 * Toggle floating animation on/off
 */
function toggleAnimation() {
    animationEnabled = !animationEnabled;
    const clockElement = document.getElementById("clock");
    
    if (animationEnabled) {
        clockElement.style.animation = 'float 3s ease-in-out infinite';
    } else {
        clockElement.style.animation = 'none';
    }
    
    // Visual feedback
    const btn = event.target;
    btn.innerText = animationEnabled ? '✨ Toggle Animation' : '🚫 Animation Off';
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 100);
    
    console.log(`Animation ${animationEnabled ? 'enabled' : 'disabled'}`);
}

// ============================================
// Initialize Clock
// ============================================

// Initial call to set the clock immediately
updateClock();

// Set an interval to update the clock every second
setInterval(updateClock, 1000);

// Add welcome message to console
console.log('%c⏰ 3D Digital Clock Initialized!', 'color: #00d9ff; font-size: 16px; font-weight: bold;');
console.log('%cFeatures: 12/24h format toggle, 3D effects, real-time updates', 'color: #7e22ce; font-size: 12px;');