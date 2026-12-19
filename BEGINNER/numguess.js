// ============================================
// NUMBER GUESSING GAME - CONSOLE VERSION
// ============================================
// Game: Guess a random number between 1 and 100
// You have 10 attempts to find the correct number
// The game provides hints (too high/too low) after each guess

// ============================================
// GAME INITIALIZATION
// ============================================

// Define the range of numbers
let min = 1;
let max = 100;

// Generate a random number between min and max (inclusive)
// Formula: Math.random() * (max - min + 1) gives 0 to 100.999...
// Math.floor() rounds down, then add min to get the correct range
let randomNumber = Math.floor(Math.random() * (max - min + 1) + min);

// Show welcome message and debug info in console
console.log("=".repeat(50));
console.log("🎮 WELCOME TO NUMBER GUESSING GAME! 🎮");
console.log("=".repeat(50));
console.log(`📌 Range: ${min} to ${max}`);
console.log(`🎯 Maximum Attempts: 10`);
console.log(`💡 Hint: Use binary search for best results!`);
console.log("=".repeat(50));

// DEBUG MODE: Uncomment below line to see the answer (for testing)
// console.log("🔍 DEBUG - Random Number:", randomNumber);

// ============================================
// GAME VARIABLES
// ============================================



let attempts = 0;        // Counter for number of guesses made
let guess;               // Stores the user's current guess
let running = true;      // Flag to control the game loop (true = game continues)

// ============================================
// MAIN GAME LOOP
// ============================================
// While loop continues until:
// 1. User guesses correctly (running = false)
// 2. User runs out of attempts (running = false)

while (running) {
    
    // ============================================
    // GET USER INPUT
    // ============================================
    // Prompt user for input with clear instructions
    guess = window.prompt(`🎲 Guess a number between ${min} to ${max}\n\nAttempt: ${attempts + 1}/10`);
    
    // Check if user cancelled the prompt (clicked Cancel or closed it)
    if (guess === null) {
        console.log("❌ Game cancelled by user.");
        running = false; // Exit the game loop
        break; // Exit while loop immediately
    }
    
    // Convert string input to number
    // window.prompt() always returns a string, we need a number for comparison
    guess = Number(guess);
    
    // Increment attempt counter (only for valid attempts)
    attempts = attempts + 1;
    
    // Log the attempt in console for tracking
    console.log(`\n📊 Attempt ${attempts}: User guessed ${guess}`);
    
    // ============================================
    // VALIDATE USER INPUT
    // ============================================
    // Check if input is a valid number and within range
    if (isNaN(guess) || guess < min || guess > max) {
        console.log("⚠️ Invalid input! Please enter a number between " + min + " and " + max);

        // isNaN() check for not a number

        attempts = attempts - 1; // Don't count invalid attempts
        continue; // Skip rest of loop and start next iteration
    }
    
    // ============================================
    // CHECK USER'S GUESS
    // ============================================
    
    if (guess === randomNumber) {
        // ✅ CORRECT GUESS - User wins!
        console.log("=".repeat(50)); //print = 50 times
        console.log("🎉🎉🎉 CONGRATULATIONS! 🎉🎉🎉");
        console.log(`✅ You guessed it right! The number was ${randomNumber}`);
        console.log(`📊 Total Attempts: ${attempts}`);
        console.log(`⭐ Performance: ${attempts <= 7 ? "Excellent!" : attempts <= 10 ? "Good job!" : "Nice try!"}`);
        console.log("=".repeat(50));
        running = false; // Stop the loop - game won
        
    } else if (guess < randomNumber) {
        // 📈 Guess is too low
        console.log(`📈 Too low! Try a higher number.`);
        console.log(`💡 Hint: Try something between ${guess} and ${max}`);
        
    } else if (guess > randomNumber) {
        // 📉 Guess is too high
        console.log(`📉 Too high! Try a lower number.`);
        console.log(`💡 Hint: Try something between ${min} and ${guess}`);
    }
    
    // ============================================
    // CHECK REMAINING ATTEMPTS
    // ============================================
    // If user has used all 10 attempts, game over
    if (attempts >= 10) {
        console.log("=".repeat(50));
        console.log("❌ GAME OVER ❌");
        console.log(`😔 Sorry, you've used all ${attempts} attempts.`);
        console.log(`🎯 The correct number was: ${randomNumber}`);
        console.log(`💪 Better luck next time! Refresh to play again.`);
        console.log("=".repeat(50));
        running = false; // Stop the loop - game lost
    } else {
        // Show remaining attempts
        let remaining = 10 - attempts;
        console.log(`⏱️ Attempts remaining: ${remaining}`);
    }
}

// ============================================
// GAME ENDED
// ============================================
console.log("\n🔄 Refresh the page to play again!");
console.log("=".repeat(50));

