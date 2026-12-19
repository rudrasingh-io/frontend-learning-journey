// ============================================
// ROCK PAPER SCISSORS GAME - COMPREHENSIVE VERSION
// ============================================

/*
🎮 GAME OVERVIEW
This is a classic Rock Paper Scissors game where you play against the computer.
The game uses JavaScript to handle user interactions, determine winners, and track scores.

📚 KEY CONCEPTS DEMONSTRATED:
• DOM Manipulation (querySelector, getElementById)
• Event Listeners (click events)
• Random Number Generation (Math.random)
• Conditional Logic (if/else statements)
• Object Management (score tracking)
• Array Methods (forEach)
• Template Literals (dynamic strings)
• Functions (modular code organization)
*/

console.log("🎮 Rock Paper Scissors Game Loaded!");
console.log("=" .repeat(50));

// ============================================
// GLOBAL VARIABLES & DOM ELEMENTS
// ============================================

// Get all choice buttons (NodeList)
const choices = document.querySelectorAll('.choice');

// Get result display element
const result = document.getElementById('result');

// Get reset button
const resetBtn = document.getElementById('reset-btn');

// Score tracking object
const scoreBoard = {
    player: 0,
    computer: 0,
    ties: 0,
    totalGames: 0
};

// Available choices array
const choicesArray = ['rock', 'paper', 'scissors'];

// Choice emojis for display
const choiceEmojis = {
    rock: '👊',
    paper: '📄',
    scissors: '✂️'
};

console.log("✅ Game initialized with choices:", choicesArray);

// ============================================
// EVENT LISTENERS
// ============================================

// Add click event to each choice button
choices.forEach(choice => {
    choice.addEventListener('click', playGame);
    console.log(`🎯 Event listener added to: ${choice.id}`);
});

// Add click event to reset button
if (resetBtn) {
    resetBtn.addEventListener('click', resetGame);
    console.log("🔄 Reset button listener added");
}

// ============================================
// MAIN GAME FUNCTION
// ============================================

function playGame(event) {
    console.log("\n" + "=".repeat(50));
    console.log("🎲 NEW ROUND STARTED");
    console.log("=".repeat(50));
    
    // Get player's choice from clicked button
    let playerChoice = event.target.id;
    
    // If user clicks on icon or text inside button, get parent button's id
    if (!playerChoice || playerChoice === '') {
        playerChoice = event.target.closest('.choice').id;
    }
    
    console.log("👤 Player chose:", playerChoice);
    
    // Get computer's random choice
    const computerChoice = getComputerChoice();
    console.log("🤖 Computer chose:", computerChoice);
    
    // Determine winner
    const winner = determineWinner(playerChoice, computerChoice);
    console.log("🏆 Winner:", winner);
    
    // Update scores
    updateScore(winner);
    
    // Display result with animation
    displayResult(playerChoice, computerChoice, winner);
    
    // Update statistics
    updateStatistics();
    
    console.log("📊 Current Score - Player:", scoreBoard.player, "| Computer:", scoreBoard.computer, "| Ties:", scoreBoard.ties);
}

// ============================================
// COMPUTER CHOICE GENERATION
// ============================================

function getComputerChoice() {
    // Generate random index (0, 1, or 2)
    const randomIndex = Math.floor(Math.random() * choicesArray.length);
    
    // Get choice from array using random index
    const choice = choicesArray[randomIndex];
    
    console.log("   🎲 Random index:", randomIndex, "→", choice);
    
    return choice;
}

// ============================================
// WINNER DETERMINATION LOGIC
// ============================================

function determineWinner(player, computer) {
    console.log("\n🧮 Calculating winner...");
    console.log("   Player:", player, "vs Computer:", computer);
    
    // Check for tie
    if (player === computer) {
        console.log("   Result: TIE - Same choice");
        return 'tie';
    }
    
    // Check all winning conditions for player
    if ((player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')) {
        console.log("   Result: PLAYER WINS");
        console.log("   Reason:", getReason(player, computer));
        return 'player';
    }
    
    // Otherwise computer wins
    console.log("   Result: COMPUTER WINS");
    console.log("   Reason:", getReason(computer, player));
    return 'computer';
}

// ============================================
// GET WIN REASON
// ============================================

function getReason(winner, loser) {
    const reasons = {
        'rock-scissors': 'Rock crushes Scissors',
        'paper-rock': 'Paper covers Rock',
        'scissors-paper': 'Scissors cut Paper'
    };
    return reasons[`${winner}-${loser}`] || '';
}

// ============================================
// SCORE UPDATE
// ============================================

function updateScore(winner) {
    console.log("\n📈 Updating scores...");
    
    // Increment total games
    scoreBoard.totalGames++;
    
    // Update winner's score
    if (winner === 'player') {
        scoreBoard.player++;
        console.log("   ✅ Player score increased to:", scoreBoard.player);
    } else if (winner === 'computer') {
        scoreBoard.computer++;
        console.log("   ✅ Computer score increased to:", scoreBoard.computer);
    } else {
        scoreBoard.ties++;
        console.log("   🤝 Tie count increased to:", scoreBoard.ties);
    }
    
    // Update display
    updateScoreDisplay();
}

// ============================================
// SCORE DISPLAY UPDATE
// ============================================

function updateScoreDisplay() {
    const userScoreElement = document.getElementById('user-score');
    const computerScoreElement = document.getElementById('computer-score');
    
    if (userScoreElement) {
        userScoreElement.textContent = scoreBoard.player;
    }
    
    if (computerScoreElement) {
        computerScoreElement.textContent = scoreBoard.computer;
    }
    
    console.log("   📺 Display updated");
}

// ============================================
// RESULT DISPLAY WITH ANIMATIONS
// ============================================

function displayResult(playerChoice, computerChoice, winner) {
    console.log("\n🎨 Displaying result...");
    
    if (!result) return;
    
    // Remove previous animation classes
    result.className = 'result';
    
    // Get reason for win/loss
    const reason = getReason(
        winner === 'player' ? playerChoice : computerChoice,
        winner === 'player' ? computerChoice : playerChoice
    );
    
    // Create result text with emojis
    let resultText = `
        <div class="result-text">
            <div style="font-size: 1.5rem; margin-bottom: 15px;">
                ${choiceEmojis[playerChoice]} <strong>You</strong> chose <strong>${playerChoice.toUpperCase()}</strong>
            </div>
            <div style="font-size: 1.5rem; margin-bottom: 15px;">
                ${choiceEmojis[computerChoice]} <strong>Computer</strong> chose <strong>${computerChoice.toUpperCase()}</strong>
            </div>
            <hr style="margin: 20px 0; border: 1px solid rgba(255,255,255,0.3);">
    `;
    
    // Add winner announcement
    if (winner === 'tie') {
        resultText += `
            <div style="font-size: 2rem; font-weight: bold; margin-top: 15px;">
                🤝 IT'S A TIE!
            </div>
            <div style="font-size: 1.2rem; margin-top: 10px; opacity: 0.9;">
                Same choice - Try again!
            </div>
        `;
        result.classList.add('tie');
    } else if (winner === 'player') {
        resultText += `
            <div style="font-size: 2rem; font-weight: bold; margin-top: 15px;">
                🎉 YOU WIN! 🎉
            </div>
            <div style="font-size: 1.2rem; margin-top: 10px; opacity: 0.9;">
                ${reason}
            </div>
        `;
        result.classList.add('win');
    } else {
        resultText += `
            <div style="font-size: 2rem; font-weight: bold; margin-top: 15px;">
                😔 COMPUTER WINS
            </div>
            <div style="font-size: 1.2rem; margin-top: 10px; opacity: 0.9;">
                ${reason}
            </div>
        `;
        result.classList.add('lose');
    }
    
    resultText += '</div>';
    result.innerHTML = resultText;
    
    console.log("   ✅ Result displayed with", winner, "animation");
}

// ============================================
// STATISTICS UPDATE
// ============================================

function updateStatistics() {
    // Update total games
    const totalGamesElement = document.getElementById('total-games');
    if (totalGamesElement) {
        totalGamesElement.textContent = scoreBoard.totalGames;
    }
    
    // Calculate and update win rate
    const winRateElement = document.getElementById('win-rate');
    if (winRateElement) {
        const winRate = scoreBoard.totalGames > 0 
            ? Math.round((scoreBoard.player / scoreBoard.totalGames) * 100) 
            : 0;
        winRateElement.textContent = winRate + '%';
    }
    
    // Update tie count
    const tieCountElement = document.getElementById('tie-count');
    if (tieCountElement) {
        tieCountElement.textContent = scoreBoard.ties;
    }
    
    console.log("📊 Statistics updated:");
    console.log("   Total Games:", scoreBoard.totalGames);
    console.log("   Win Rate:", Math.round((scoreBoard.player / scoreBoard.totalGames) * 100) + '%');
    console.log("   Ties:", scoreBoard.ties);
}

// ============================================
// RESET GAME FUNCTION
// ============================================

function resetGame() {
    console.log("\n" + "=".repeat(50));
    console.log("🔄 RESETTING GAME");
    console.log("=".repeat(50));
    
    // Reset score board
    scoreBoard.player = 0;
    scoreBoard.computer = 0;
    scoreBoard.ties = 0;
    scoreBoard.totalGames = 0;
    
    // Update displays
    updateScoreDisplay();
    updateStatistics();
    
    // Reset result display
    if (result) {
        result.className = 'result';
        result.innerHTML = '<p class="result-text">Make your choice to start the game!</p>';
    }
    
    console.log("✅ Game reset complete!");
    console.log("🎮 Ready for new game!");
}

// ============================================
// INITIALIZE GAME
// ============================================

// Initialize score display on page load
updateScoreDisplay();
updateStatistics();

console.log("\n" + "=".repeat(50));
console.log("✨ GAME READY!");
console.log("=".repeat(50));
console.log("💡 Click Rock, Paper, or Scissors to play!");
console.log("🔄 Click Reset to start over!");
console.log("📊 Check console for detailed game logs!");

// ============================================
// ADDITIONAL FEATURES & NOTES
// ============================================

/*
🎯 GAME FLOW:
1. Player clicks a choice button
2. Computer randomly selects a choice
3. Winner is determined based on rules:
   - Rock beats Scissors
   - Paper beats Rock
   - Scissors beats Paper
4. Scores are updated
5. Result is displayed with animation
6. Statistics are calculated

🔧 TECHNICAL IMPLEMENTATION:

1. DOM SELECTION:
   - querySelectorAll('.choice') → NodeList of all buttons
   - getElementById() → Individual elements

2. EVENT HANDLING:
   - addEventListener('click', callback) → Attach click handlers
   - event.target → Get clicked element
   - event.target.closest('.choice') → Handle clicks on child elements

3. RANDOM GENERATION:
   - Math.random() → Random decimal between 0-1
   - Math.floor() → Round down to integer
   - Array indexing → Select random choice

4. CONDITIONAL LOGIC:
   - if/else statements → Determine winner
   - Logical operators (&&, ||) → Check multiple conditions

5. OBJECT MANAGEMENT:
   - scoreBoard object → Track game state
   - Object properties → player, computer, ties, totalGames

6. ARRAY METHODS:
   - forEach() → Iterate over NodeList
   - Array indexing → Access elements

7. TEMPLATE LITERALS:
   - Backticks (`) → Multi-line strings
   - ${variable} → String interpolation

8. CSS CLASS MANIPULATION:
   - classList.add() → Add animation classes
   - className = 'result' → Reset classes

📈 STATISTICS TRACKING:
- Total games played
- Win rate calculation (player wins / total games * 100)
- Tie count

🎨 VISUAL FEEDBACK:
- Win animation (green background, scale effect)
- Lose animation (red background, fade effect)
- Tie animation (yellow background, rotate effect)
- Button hover effects
- Score card animations

🔄 RESET FUNCTIONALITY:
- Clears all scores
- Resets statistics
- Clears result display
- Ready for new game

✅ BEST PRACTICES USED:
- Modular functions (single responsibility)
- Descriptive variable names
- Console logging for debugging
- Comments for clarity
- DRY principle (Don't Repeat Yourself)
- Event delegation handling
- Error prevention (checking if elements exist)

🎓 LEARNING OUTCOMES:
This project demonstrates fundamental JavaScript concepts including:
• DOM manipulation
• Event handling
• Control flow
• Functions
• Objects and arrays
• Random number generation
• CSS class manipulation
• Game logic implementation
*/