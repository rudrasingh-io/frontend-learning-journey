// ============================================
// DICE ROLLER GAME - JAVASCRIPT
// ============================================

// Global variables to track history
let rollHistory = [];

// Update the dice count display when input changes
document.addEventListener('DOMContentLoaded', function() {
    const diceInput = document.getElementById('diceCount');
    const diceDisplay = document.getElementById('diceDisplay');
    
    diceInput.addEventListener('input', function() {
        diceDisplay.textContent = this.value;
    });
});

// Main dice rolling function
function rollDice() {
    // Get number of dice from input
    const diceCount = parseInt(document.getElementById('diceCount').value);
    
    // Validate input
    if (diceCount < 1 || diceCount > 6 || isNaN(diceCount)) {
        alert('Please enter a number between 1 and 6!');
        return;
    }
    
    // Array to store rolled values
    const rolls = [];
    let totalSum = 0;
    
    // Roll each die
    for (let i = 0; i < diceCount; i++) {
        const value = Math.floor(Math.random() * 6) + 1;
        rolls.push(value);
        totalSum += value;
    }
    
    // Display results
    displayDice(rolls, totalSum);
    
    // Add to history
    addToHistory(diceCount, rolls, totalSum);
    
    // Log to console for debugging
    console.log(`Rolled ${diceCount} dice: ${rolls.join(', ')} = ${totalSum}`);
}

// Function to display dice with visual representation
function displayDice(rolls, totalSum) {
    const diceContainer = document.getElementById('diceContainer');
    const resultText = document.getElementById('resultText');
    
    // Clear previous dice
    diceContainer.innerHTML = '';
    
    // Update result text
    if (rolls.length === 1) {
        resultText.textContent = `You rolled a ${totalSum}!`;
    } else {
        resultText.textContent = `Total: ${totalSum} (${rolls.join(' + ')})`;
    }
    
    // Create dice elements with dot patterns
    rolls.forEach((value, index) => {
        setTimeout(() => {
            const diceElement = document.createElement('div');
            diceElement.className = 'dice';
            
            // Create dice face with dots
            const diceFace = document.createElement('div');
            diceFace.className = `dice-face face-${value}`;
            
            // Add dots based on value
            for (let i = 0; i < value; i++) {
                const dot = document.createElement('div');
                dot.className = 'dot';
                diceFace.appendChild(dot);
            }
            
            diceElement.appendChild(diceFace);
            diceContainer.appendChild(diceElement);
        }, index * 100); // Stagger animation
    });
}

// Function to add roll to history
function addToHistory(diceCount, rolls, total) {
    // Add to history array
    const historyEntry = {
        diceCount: diceCount,
        rolls: rolls,
        total: total,
        timestamp: new Date().toLocaleTimeString()
    };
    
    rollHistory.unshift(historyEntry); // Add to beginning
    
    // Keep only last 10 rolls
    if (rollHistory.length > 10) {
        rollHistory.pop();
    }
    
    // Update history display
    updateHistoryDisplay();
}

// Function to update history display
function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    const clearBtn = document.getElementById('clearBtn');
    
    if (rollHistory.length === 0) {
        historyList.innerHTML = '<p style="text-align: center; color: #999;">No rolls yet. Start rolling!</p>';
        clearBtn.style.display = 'none';
        return;
    }
    
    // Show clear button
    clearBtn.style.display = 'block';
    
    // Create history items
    historyList.innerHTML = '';
    
    rollHistory.forEach((entry, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        const rollInfo = document.createElement('div');
        if (entry.diceCount === 1) {
            rollInfo.innerHTML = `<strong>🎲 ${entry.total}</strong>`;
        } else {
            rollInfo.innerHTML = `<strong>🎲×${entry.diceCount}</strong> ${entry.rolls.join(' + ')} = ${entry.total}`;
        }
        
        const timestamp = document.createElement('div');
        timestamp.style.color = '#999';
        timestamp.style.fontSize = '0.9rem';
        timestamp.textContent = entry.timestamp;
        
        historyItem.appendChild(rollInfo);
        historyItem.appendChild(timestamp);
        historyList.appendChild(historyItem);
    });
}

// Function to clear history
function clearHistory() {
    if (confirm('Are you sure you want to clear the roll history?')) {
        rollHistory = [];
        
        // Reset displays
        document.getElementById('resultText').textContent = 'Roll the dice to start!';
        document.getElementById('diceContainer').innerHTML = '';
        
        updateHistoryDisplay();
        
        console.log('History cleared!');
    }
}

// Keyboard support - Press Enter to roll
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        rollDice();
    }
});

// Add sound effect on roll (optional - commented out)
/*
function playRollSound() {
    const audio = new Audio('dice-roll.mp3');
    audio.play();
}
*/

console.log('🎲 Dice Roller Game Loaded! Press Enter or click the button to roll.');
console.log('✓ Features: Multiple dice, roll history, animations');
console.log('✓ You can roll 1-6 dice at once!'); 