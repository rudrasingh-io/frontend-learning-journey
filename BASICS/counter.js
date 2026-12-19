// ===== INTERACTIVE COUNTER PRO =====
// Advanced counter with animations, history, and stats

// ===== STATE VARIABLES =====
let count = 0;
let totalClicks = 0;
let maxValue = 0;
let minValue = 0;
let history = [];

// ===== DOM ELEMENTS =====
const counterValue = document.getElementById('counter-value');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');
const increment5Btn = document.getElementById('increment5');
const decrement5Btn = document.getElementById('decrement5');
const increment10Btn = document.getElementById('increment10');
const decrement10Btn = document.getElementById('decrement10');
const totalClicksDisplay = document.getElementById('total-clicks');
const maxValueDisplay = document.getElementById('max-value');
const minValueDisplay = document.getElementById('min-value');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history');

// ===== UTILITY FUNCTIONS =====

// Update counter display with animation
function updateDisplay() {
    counterValue.textContent = count;
    
    // Trigger bounce animation
    counterValue.classList.remove('animate');
    void counterValue.offsetWidth; // Force reflow
    counterValue.classList.add('animate');
    
    // Update color based on value
    counterValue.classList.remove('positive', 'negative', 'zero');
    if (count > 0) {
        counterValue.classList.add('positive');
    } else if (count < 0) {
        counterValue.classList.add('negative');
    } else {
        counterValue.classList.add('zero');
    }
}

// Update statistics
function updateStats() {
    if (count > maxValue) {
        maxValue = count;
        maxValueDisplay.textContent = maxValue;
    }
    if (count < minValue) {
        minValue = count;
        minValueDisplay.textContent = minValue;
    }
    totalClicksDisplay.textContent = totalClicks;
}

// Add action to history
function addToHistory(action, value) {
    const timestamp = new Date().toLocaleTimeString();
    const historyItem = {
        action: action,
        value: value,
        timestamp: timestamp
    };
    
    history.unshift(historyItem); // Add to beginning
    
    // Keep only last 20 items
    if (history.length > 20) {
        history.pop();
    }
    
    updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
    if (history.length === 0) {
        historyList.innerHTML = '<div style="text-align: center; color: #999;">No actions yet. Start counting!</div>';
        return;
    }
    
    historyList.innerHTML = history.map(item => {
        let emoji = '🔵';
        if (item.action.includes('+')) emoji = '🟢';
        if (item.action.includes('-')) emoji = '🔴';
        if (item.action.includes('Reset')) emoji = '🔄';
        
        return `<div class="history-item">${emoji} ${item.action} → <strong>${item.value}</strong> <small>(${item.timestamp})</small></div>`;
    }).join('');
}

// Main update function
function updateCounter(change, actionDescription) {
    count += change;
    totalClicks++;
    
    updateDisplay();
    updateStats();
    addToHistory(actionDescription, count);
    
    console.log(`${actionDescription} | Count: ${count} | Total Clicks: ${totalClicks}`);
}

// ===== EVENT LISTENERS =====

// Increment by 1
incrementBtn.onclick = function() {
    updateCounter(1, '+1');
};

// Decrement by 1
decrementBtn.onclick = function() {
    updateCounter(-1, '-1');
};

// Increment by 5
increment5Btn.onclick = function() {
    updateCounter(5, '+5');
};

// Decrement by 5
decrement5Btn.onclick = function() {
    updateCounter(-5, '-5');
};

// Increment by 10
increment10Btn.onclick = function() {
    updateCounter(10, '+10');
};

// Decrement by 10
decrement10Btn.onclick = function() {
    updateCounter(-10, '-10');
};

// Reset counter
resetBtn.onclick = function() {
    count = 0;
    totalClicks++;
    updateDisplay();
    updateStats();
    addToHistory('Reset to 0', count);
    console.log('Reset | Count: 0');
};

// Clear history
clearHistoryBtn.onclick = function() {
    history = [];
    updateHistoryDisplay();
    console.log('History cleared');
};

// ===== VISUAL EFFECTS =====

// Add click ripple effect to buttons
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});
    
// ===== INITIALIZATION =====
console.log('🎯 Interactive Counter Pro initialized!');
console.log('💡 Features:');
console.log('   • Multiple increment/decrement values');
console.log('   • History tracking (last 20 actions)');
console.log('   • Statistics (total clicks, max, min)');
console.log('   • Smooth animations and color changes');
console.log('\n📊 Current Stats:');
console.log(`   Count: ${count} | Clicks: ${totalClicks} | Max: ${maxValue} | Min: ${minValue}`);

// Initialize display
updateDisplay();
updateHistoryDisplay();