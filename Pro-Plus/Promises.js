// ============================================
// JAVASCRIPT PROMISES - COMPREHENSIVE GUIDE
// ============================================
// 
// WHAT IS A PROMISE?
// A Promise is an object that represents the eventual completion
// (or failure) of an asynchronous operation and its resulting value.
// 
// PROMISE STATES:
// 1. PENDING   - Initial state, operation not yet complete
// 2. FULFILLED - Operation completed successfully (resolved)
// 3. REJECTED  - Operation failed with an error
// 
// BASIC SYNTAX:
// new Promise((resolve, reject) => {
//     if (success) resolve(value);
//     else reject(error);
// })
// .then(result => { ... })
// .catch(error => { ... })
// .finally(() => { ... });
// 
// WHY USE PROMISES?
// - Cleaner than nested callbacks (avoid callback hell)
// - Better error handling with catch for entire chain
// - Chainable operations - then returns new promise
// - Foundation for async/await syntax
// 
// ============================================

console.log("✨ JavaScript Promises Demonstration Loaded");
console.log("=".repeat(70));

// ============================================
// EXAMPLE SCENARIO: DO CHORES IN ORDER
// ============================================
// 1. WALK THE DOG      (2000ms)
// 2. CLEAN THE KITCHEN (1000ms)
// 3. TAKE OUT THE TRASH (1500ms)
// ============================================

console.log("\n📖 PART 1: CALLBACK HELL EXAMPLE (The Problem)");
console.log("-".repeat(70));

// OLD WAY: Using callback functions (creates callback hell)
function walkDog(callback) {
    console.log("🐕 Starting: Walk the dog...");
    setTimeout(() => {
        console.log("✅ Completed: Walked the dog");
        callback();
    }, 2000);
}

function cleanKitchen(callback) {
    console.log("🧹 Starting: Clean the kitchen...");
    setTimeout(() => {
        console.log("✅ Completed: Cleaned the kitchen");
        callback();
    }, 1000);
}

function takeOutTrash(callback) {
    console.log("🗑️  Starting: Take out the trash...");
    setTimeout(() => {
        console.log("✅ Completed: Took out the trash");
        callback();
    }, 1500);
}

console.log("\n⚠️  Executing with CALLBACK HELL pattern:");
console.log("Notice the nested structure below:\n");

// THIS IS CALLBACK HELL - Nested callbacks
walkDog(() => {
    cleanKitchen(() => {
        takeOutTrash(() => {
            console.log("\n🎉 All chores completed (Callback Hell way)");
            console.log("❌ Problem: Code is nested, hard to read and maintain");
            
            // Now demonstrate the Promise way
            demonstratePromises();
        });
    });
});

// EXPLANATION:
// In the above example, each chore depends on the previous one completing.
// To run these in sequence, we nest callbacks within callbacks.
// This creates deeply nested code that is HARD TO READ and MAINTAIN.
// This is "Callback Hell" or the "Pyramid of Doom".
// Promises provide a much better solution!

// ============================================
// PART 2: USING PROMISES (The Solution!)
// ============================================

/**
 * PROMISE-BASED CHORE FUNCTIONS
 * Each function returns a Promise object
 * Syntax: return new Promise((resolve, reject) => { ... })
 */

function walkDogPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        console.log("🐕 Promise: Walk the dog started...");
        setTimeout(() => {
            if (shouldFail) {
                console.log("❌ Failed: Dog ran away!");
                reject("Failed to walk the dog");
            } else {
                console.log("✅ Promise: Walked the dog");
                resolve("Dog walked successfully");
            }
        }, 2000);
    });
}

function cleanKitchenPromise() {
    return new Promise((resolve, reject) => {
        console.log("🧹 Promise: Clean kitchen started...");
        setTimeout(() => {
            console.log("✅ Promise: Cleaned the kitchen");
            resolve("Kitchen cleaned successfully");
        }, 1000);
    });
}

function takeOutTrashPromise() {
    return new Promise((resolve, reject) => {
        console.log("🗑️  Promise: Take out trash started...");
        setTimeout(() => {
            console.log("✅ Promise: Took out the trash");
            resolve("Trash taken out successfully");
        }, 1500);
    });
}

// Demonstrate Promises (called after callback hell example)
function demonstratePromises() {
    console.log("\n" + "=".repeat(70));
    console.log("✨ PART 2: USING PROMISES (Clean Solution!)");
    console.log("=".repeat(70));
    console.log("\nNotice the LINEAR structure - much more readable!\n");
    
    // PROMISE CHAINING - Clean and readable!
    walkDogPromise()
        .then((result) => {
            console.log(`   → ${result}`);
            return cleanKitchenPromise(); // Return next promise
        })
        .then((result) => {
            console.log(`   → ${result}`);
            return takeOutTrashPromise(); // Return next promise
        })
        .then((result) => {
            console.log(`   → ${result}`);
            console.log("\n🎉 All chores completed (Promise way)!");
            console.log("✅ Benefits: Clean, readable, maintainable code");
        })
        .catch((error) => {
            console.error("\n❌ Error occurred:", error);
            console.log("Note: .catch() handles ALL errors in the chain!");
        })
        .finally(() => {
            console.log("\n🏁 Cleanup: .finally() always runs");
            console.log("=".repeat(70));
        });
}

// ============================================
// VISUAL DEMO CONTROLLER
// ============================================

// Get DOM elements
const startPromiseBtn = document.getElementById('startPromiseBtn');
const startWithErrorBtn = document.getElementById('startWithErrorBtn');
const resetPromiseBtn = document.getElementById('resetPromiseBtn');
const promiseConsoleOutput = document.getElementById('promise-console-output');

// State tracking
let isPromiseRunning = false;
let promiseTimers = [];

/**
 * Add message to promise console
 */
function addPromiseConsoleMessage(message, type = 'info') {
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    line.textContent = `${new Date().toLocaleTimeString()} - ${message}`;
    promiseConsoleOutput.appendChild(line);
    promiseConsoleOutput.scrollTop = promiseConsoleOutput.scrollHeight;
}

/**
 * Update chore box visual state
 */
function updateChoreBox(choreNum, status) {
    const box = document.getElementById(`chore${choreNum}-box`);
    const statusEl = document.getElementById(`chore${choreNum}-status`);
    
    // Remove all status classes
    box.classList.remove('pending', 'running', 'fulfilled', 'rejected');
    
    // Add new status class
    box.classList.add(status);
    
    // Update status text
    if (status === 'pending') {
        statusEl.textContent = 'Pending...';
        statusEl.className = 'chore-status pending';
    } else if (status === 'running') {
        statusEl.textContent = 'Running...';
        statusEl.className = 'chore-status running';
    } else if (status === 'fulfilled') {
        statusEl.textContent = 'Fulfilled ✓';
        statusEl.className = 'chore-status fulfilled';
    } else if (status === 'rejected') {
        statusEl.textContent = 'Rejected ✗';
        statusEl.className = 'chore-status rejected';
    }
}

/**
 * Update chain step visual state
 */
function updateChainStep(stepNum, status) {
    const step = document.getElementById(`chain-step-${stepNum}`);
    const statusEl = document.getElementById(`step-status-${stepNum}`);
    
    if (!step || !statusEl) return;
    
    // Remove previous classes
    step.classList.remove('active', 'completed');
    
    // Update based on status
    if (status === 'running') {
        step.classList.add('active');
        statusEl.textContent = 'Running';
        statusEl.className = 'step-status running';
    } else if (status === 'fulfilled') {
        step.classList.add('completed');
        statusEl.textContent = 'Fulfilled';
        statusEl.className = 'step-status fulfilled';
    } else {
        statusEl.textContent = 'Pending';
        statusEl.className = 'step-status pending';
    }
}

/**
 * Update error step
 */
function updateErrorStep(hasError, errorMessage = '') {
    const errorStep = document.getElementById('chain-error');
    const errorStatus = document.getElementById('error-status');
    
    if (hasError) {
        errorStep.classList.add('active');
        errorStatus.textContent = errorMessage;
        errorStatus.className = 'error-status';
    } else {
        errorStep.classList.remove('active');
        errorStatus.textContent = 'Waiting...';
    }
}

/**
 * Animate progress bar
 */
function animateChoreProgress(choreNum, duration) {
    const progressEl = document.getElementById(`chore${choreNum}-progress`);
    const startTime = Date.now();
    
    const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);
        progressEl.style.width = `${progress}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
        }
    }, 50);
    
    promiseTimers.push(interval);
}

/**
 * Visual Promise-based chore functions
 */
function visualWalkDogPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        updateChoreBox(1, 'running');
        updateChainStep(1, 'running');
        animateChoreProgress(1, 2000);
        addPromiseConsoleMessage('🐕 walkDogPromise() - Starting...', 'info');
        
        const timer = setTimeout(() => {
            if (shouldFail) {
                updateChoreBox(1, 'rejected');
                addPromiseConsoleMessage('❌ walkDogPromise() - Rejected: Dog ran away!', 'error');
                reject("Dog ran away!");
            } else {
                updateChoreBox(1, 'fulfilled');
                updateChainStep(1, 'fulfilled');
                addPromiseConsoleMessage('✅ walkDogPromise() - Resolved: Dog walked!', 'success');
                resolve("Dog walked successfully");
            }
        }, 2000);
        
        promiseTimers.push(timer);
    });
}

function visualCleanKitchenPromise() {
    return new Promise((resolve, reject) => {
        updateChoreBox(2, 'running');
        updateChainStep(2, 'running');
        animateChoreProgress(2, 1000);
        addPromiseConsoleMessage('🧹 cleanKitchenPromise() - Starting...', 'info');
        
        const timer = setTimeout(() => {
            updateChoreBox(2, 'fulfilled');
            updateChainStep(2, 'fulfilled');
            addPromiseConsoleMessage('✅ cleanKitchenPromise() - Resolved: Kitchen clean!', 'success');
            resolve("Kitchen cleaned successfully");
        }, 1000);
        
        promiseTimers.push(timer);
    });
}

function visualTakeOutTrashPromise() {
    return new Promise((resolve, reject) => {
        updateChoreBox(3, 'running');
        updateChainStep(3, 'running');
        animateChoreProgress(3, 1500);
        addPromiseConsoleMessage('🗑️ takeOutTrashPromise() - Starting...', 'info');
        
        const timer = setTimeout(() => {
            updateChoreBox(3, 'fulfilled');
            updateChainStep(3, 'fulfilled');
            addPromiseConsoleMessage('✅ takeOutTrashPromise() - Resolved: Trash out!', 'success');
            resolve("Trash taken out successfully");
        }, 1500);
        
        promiseTimers.push(timer);
    });
}

/**
 * Execute promise chain
 */
function executePromiseChain(withError = false) {
    if (isPromiseRunning) return;
    
    isPromiseRunning = true;
    startPromiseBtn.disabled = true;
    startWithErrorBtn.disabled = true;
    promiseConsoleOutput.innerHTML = '';
    
    addPromiseConsoleMessage('🚀 Starting promise chain...', 'info');
    if (withError) {
        addPromiseConsoleMessage('⚠️ Error simulation enabled!', 'info');
    }
    
    // Update UI
    updateChainStep(4, 'running');
    
    // PROMISE CHAIN - This is the clean solution!
    visualWalkDogPromise(withError)
        .then((result) => {
            addPromiseConsoleMessage(`.then() received: "${result}"`, 'info');
            updateChainStep(2, 'running');
            return visualCleanKitchenPromise();
        })
        .then((result) => {
            addPromiseConsoleMessage(`.then() received: "${result}"`, 'info');
            updateChainStep(3, 'running');
            return visualTakeOutTrashPromise();
        })
        .then((result) => {
            addPromiseConsoleMessage(`.then() received: "${result}"`, 'info');
            updateChainStep(4, 'fulfilled');
            addPromiseConsoleMessage('🎉 All chores completed successfully!', 'complete');
            addPromiseConsoleMessage('✨ Promise chain finished without errors', 'complete');
            updateErrorStep(false);
            finishDemo();
        })
        .catch((error) => {
            addPromiseConsoleMessage(`❌ .catch() caught error: "${error}"`, 'error');
            addPromiseConsoleMessage('⚠️ Promise chain stopped at first error', 'error');
            updateErrorStep(true, error);
            finishDemo();
        })
        .finally(() => {
            updateChainStep(5, 'fulfilled');
            addPromiseConsoleMessage('🏁 .finally() - Cleanup code runs regardless', 'complete');
        });
}

/**
 * Finish demo
 */
function finishDemo() {
    isPromiseRunning = false;
    startPromiseBtn.disabled = false;
    startWithErrorBtn.disabled = false;
}

/**
 * Reset promise demo
 */
function resetPromiseDemo() {
    // Clear all timers
    promiseTimers.forEach(timer => clearTimeout(timer));
    promiseTimers = [];
    
    // Reset all chore boxes
    for (let i = 1; i <= 3; i++) {
        updateChoreBox(i, 'pending');
        const progressEl = document.getElementById(`chore${i}-progress`);
        progressEl.style.width = '0%';
    }
    
    // Reset chain steps
    for (let i = 1; i <= 5; i++) {
        const step = document.getElementById(`chain-step-${i}`);
        const statusEl = document.getElementById(`step-status-${i}`);
        if (step && statusEl) {
            step.classList.remove('active', 'completed');
            statusEl.textContent = 'Pending';
            statusEl.className = 'step-status pending';
        }
    }
    
    // Reset error
    updateErrorStep(false);
    
    // Clear console
    promiseConsoleOutput.innerHTML = '';
    addPromiseConsoleMessage('🔄 Demo reset. Click a button to start!', 'info');
    
    isPromiseRunning = false;
    startPromiseBtn.disabled = false;
    startWithErrorBtn.disabled = false;
}

// ============================================
// EVENT LISTENERS
// ============================================

if (startPromiseBtn) {
    startPromiseBtn.addEventListener('click', () => executePromiseChain(false));
    console.log("✅ Start Promise button listener added");
}

if (startWithErrorBtn) {
    startWithErrorBtn.addEventListener('click', () => executePromiseChain(true));
    console.log("✅ Start with Error button listener added");
}

if (resetPromiseBtn) {
    resetPromiseBtn.addEventListener('click', resetPromiseDemo);
    console.log("✅ Reset Promise button listener added");
}

// ============================================
// ADDITIONAL PROMISE EXAMPLES
// ============================================

console.log("\n" + "=".repeat(70));
console.log("📖 ADDITIONAL PROMISE PATTERNS");
console.log("=".repeat(70));

// Example: Promise.all() - Run promises in parallel
console.log("\n1️⃣ Promise.all() - Wait for all promises:");
Promise.all([
    Promise.resolve("Task 1"),
    Promise.resolve("Task 2"),
    Promise.resolve("Task 3")
]).then(results => {
    console.log("   All resolved:", results);
});

// Example: Promise.race() - First to complete wins
console.log("\n2️⃣ Promise.race() - First to finish:");
Promise.race([
    new Promise(resolve => setTimeout(() => resolve("Fast"), 100)),
    new Promise(resolve => setTimeout(() => resolve("Slow"), 500))
]).then(result => {
    console.log("   Winner:", result);s
});

// Example: Promise.resolve() and Promise.reject()
console.log("\n3️⃣ Promise.resolve() and Promise.reject():");
Promise.resolve("Instant success").then(console.log);
Promise.reject("Instant failure").catch(error => console.log("   Caught:", error));

console.log("\n" + "=".repeat(70));
console.log("💡 Interactive demo available on the webpage!");
console.log("=".repeat(70));

// Initialize
if (promiseConsoleOutput) {
    addPromiseConsoleMessage('👋 Welcome to Promise Demo!', 'info');
    addPromiseConsoleMessage('▶️ Click "Start Chore Sequence" to see promises in action', 'info');
    addPromiseConsoleMessage('🔥 Click "Start with Error" to see error handling', 'info');
}