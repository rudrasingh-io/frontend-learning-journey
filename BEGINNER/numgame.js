// ============================================
// NUMBER GUESSING GAME
// ============================================
// Game: User guesses a random number between 1 and 10
// Tracks number of attempts and shows result

// Initialize attempts counter (starts at 0)
let attempts = 0;

// Store reference to DOM elements for better performance
const resultDisplay = document.getElementById('resultDisplay');
const attemptsDisplay = document.getElementById('attemptsDisplay');

// Generate random number once when page loads (1 to 10 inclusive)
// Math.random() generates 0 to 0.999...
// Math.random() * 10 generates 0 to 9.999...
// Math.floor() rounds down to get 0-9
// Adding 1 gives us 1-10
let randomNum = Math.floor(Math.random() * 10) + 1;

// ============================================
// BUTTON CLICK EVENT HANDLER
// ============================================
// This function runs every time the user clicks the Submit button
document.getElementById('myButton').onclick = function() {
    
    // Get user's guess from input field and convert to number
    let userGuess = Number(document.getElementById('userInput').value);
    
    // Increment attempts counter each time user submits a guess
    attempts++;
    
    // ============================================
    // INPUT VALIDATION
    // ============================================
    // Check if user entered a valid number between 1 and 10
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 10) {
        resultDisplay.textContent = '⚠️ Please enter a valid number between 1 and 10.';
        resultDisplay.style.color = 'orange';
        // Don't count invalid attempts
        attempts--;
        return; // Exit function early
    }
    
    // ============================================
    // CHECK USER'S GUESS
    // ============================================
    if (userGuess === randomNum) {
        // ✅ CORRECT GUESS!
        resultDisplay.textContent = `🎉 Congratulations! You guessed it right. The number was ${randomNum}.`;
        resultDisplay.style.color = 'green';
        attemptsDisplay.textContent = `Attempts: ${attempts}`;
        
        // Generate new random number for next round
        randomNum = Math.floor(Math.random() * 10) + 1;
        
        // Reset attempts for new game
        attempts = 0;
        
        // Clear input field
        document.getElementById('userInput').value = '';
        
    } else {
        // ❌ WRONG GUESS - Provide hint
        resultDisplay.style.color = 'red';
        
        // Give user a hint: higher or lower
        if (userGuess < randomNum) {
            resultDisplay.textContent = `❌ Too low! Try a higher number. (Attempt ${attempts})`;
        } else {
            resultDisplay.textContent = `❌ Too high! Try a lower number. (Attempt ${attempts})`;
        }
        
        // Update attempts display
        attemptsDisplay.textContent = `Attempts: ${attempts}`;
    }
}

// ============================================
// OPTIONAL: Press Enter to submit
// ============================================
document.getElementById('userInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        document.getElementById('myButton').click();
    }
});
