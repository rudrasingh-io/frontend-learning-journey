/* ============================================
   CALLBACK HELL - COMPREHENSIVE DEMONSTRATION
   ============================================
   
   📚 WHAT IS CALLBACK HELL?
   Callback Hell (also called "Pyramid of Doom") occurs when 
   callbacks are nested within other callbacks multiple times,
   making code extremely difficult to read and maintain.
   
   🎯 KEY CONCEPTS:
   - Asynchronous operations that depend on previous results
   - Nested callback functions creating deep indentation
   - Poor error handling across multiple levels
   - Difficult debugging and maintenance
   
   ✅ SOLUTIONS:
   - Modularize code with named functions
   - Use Promises for better structure
   - Use async/await for readable code
   - Proper error handling at each level
   
   ============================================ */

console.log("🔥 Callback Hell Demonstration Loaded");
console.log("=" .repeat(60));

// ============================================
// EXAMPLE 1: CALLBACK HELL (Bad Pattern)
// ============================================


/* 
function task1(){
    setTimeout(() => {
        console.log("Task 1 complete");
        task2();
    }, 1000);
}

function task2(){
    setTimeout(() => {
        console.log("Task 2 complete");
        task3();
    }, 2000);
}
function task3(){
    setTimeout(() => {
        console.log("Task 3 complete");
        task4();
    }, 1500);
}
function task4(){
    setTimeout(() => {
        console.log("Task 4 complete");
    }, 1050);
}

task1();
task2();
task3();
task4();
*/
// In the above example, each task is dependent on the completion of the previous one.

//if we want to run these tasks in sequence, we have to call each subsequent task within the callback of the previous one, leading to deeply nested code that is hard to read and maintain.

// This is a simple example, but in real-world applications, Callback Hell can become much more complex and harder to manage.

// To avoid Callback Hell, we can use Promises and async/await syntax which makes the code more readable and easier to maintain.

// ============================================
// TASK FUNCTIONS WITH CALLBACKS
// ============================================

console.log("\n📋 Task Functions Defined:");
console.log("   Task 1: 2000ms duration");
console.log("   Task 2: 1000ms duration");
console.log("   Task 3: 3000ms duration");
console.log("   Task 4: 1500ms duration");

/**
 * Task 1 - First asynchronous operation
 * @param {Function} callback - Function to call when complete
 */
function task1(callback) {
    console.log("\n🔵 Task 1 started...");
    setTimeout(() => {
        console.log("✅ Task 1 complete (2000ms elapsed)");
        if (callback) callback();
    }, 2000);
}

/**
 * Task 2 - Second asynchronous operation
 * @param {Function} callback - Function to call when complete
 */
function task2(callback) {
    console.log("\n🟢 Task 2 started...");
    setTimeout(() => {
        console.log("✅ Task 2 complete (1000ms elapsed)");
        if (callback) callback();
    }, 1000);
}

/**
 * Task 3 - Third asynchronous operation
 * @param {Function} callback - Function to call when complete
 */
function task3(callback) {
    console.log("\n🟡 Task 3 started...");
    setTimeout(() => {
        console.log("✅ Task 3 complete (3000ms elapsed)");
        if (callback) callback();
    }, 3000);
}

/**
 * Task 4 - Fourth asynchronous operation
 * @param {Function} callback - Function to call when complete
 */
function task4(callback) {
    console.log("\n🟣 Task 4 started...");
    setTimeout(() => {
        console.log("✅ Task 4 complete (1500ms elapsed)");
        if (callback) callback();
    }, 1500);
}

// ============================================
// EXECUTION: NESTED CALLBACKS (CALLBACK HELL)
// ============================================

console.log("\n" + "=".repeat(60));
console.log("⚠️  WARNING: This is CALLBACK HELL pattern!");
console.log("Notice the nested structure - hard to read!");
console.log("=".repeat(60));

/**
 * Execute tasks in sequence using nested callbacks
 * 
 * IMPORTANT: This ensures each task starts ONLY after the previous 
 * one completes. Despite different setTimeout durations, the tasks 
 * will ALWAYS complete in order: Task 1 → Task 2 → Task 3 → Task 4
 * 
 * WHY THIS IS BAD:
 * - Deep nesting (4 levels here, can be much worse)
 * - Hard to read and follow the logic
 * - Error handling would be complex
 * - Difficult to add/remove steps
 * - Creates the "Pyramid of Doom" shape
 */
function executeWithCallbackHell() {
    console.log("\n🚀 Starting nested callback execution...\n");
    
    const startTime = Date.now();
    
    task1(() => {
        task2(() => {
            task3(() => {
                task4(() => {
                    const totalTime = Date.now() - startTime;
                    console.log("\n" + "=".repeat(60));
                    console.log("🎉 All tasks complete!");
                    console.log(`⏱️  Total execution time: ${totalTime}ms`);
                    console.log(`📊 Expected time: ${2000 + 1000 + 3000 + 1500}ms`);
                    console.log("=".repeat(60));
                });
            });
        });
    });
}

// ============================================
// VISUAL DEMO CONTROLLER
// ============================================

// Get DOM elements for visual demo
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const consoleOutput = document.getElementById('console-output');

// Task state tracking
let isRunning = false;
let taskTimers = [];

/**
 * Add message to visual console
 */
function addConsoleMessage(message, type = 'info') {
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    line.textContent = `${new Date().toLocaleTimeString()} - ${message}`;
    consoleOutput.appendChild(line);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

/**
 * Update task box visual state
 */
function updateTaskBox(taskNum, status, progress = 0) {
    const box = document.getElementById(`task${taskNum}-box`);
    const statusEl = document.getElementById(`task${taskNum}-status`);
    const progressEl = document.getElementById(`task${taskNum}-progress`);
    
    // Remove all status classes
    box.classList.remove('active', 'completed');
    
    // Update based on status
    if (status === 'running') {
        box.classList.add('active');
        statusEl.textContent = 'Running...';
        statusEl.className = 'task-status running';
    } else if (status === 'completed') {
        box.classList.add('completed');
        statusEl.textContent = 'Completed ✓';
        statusEl.className = 'task-status completed';
        progressEl.style.width = '100%';
    } else {
        statusEl.textContent = 'Waiting...';
        statusEl.className = 'task-status waiting';
        progressEl.style.width = '0%';
    }
    
    if (status === 'running') {
        progressEl.style.width = `${progress}%`;
    }
}

/**
 * Animate progress bar
 */
function animateProgress(taskNum, duration) {
    const progressEl = document.getElementById(`task${taskNum}-progress`);
    const startTime = Date.now();
    
    const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / duration) * 100, 100);
        progressEl.style.width = `${progress}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
        }
    }, 50);
    
    taskTimers.push(interval);
}

/**
 * Visual demo task with UI updates
 */
function visualTask1(callback) {
    addConsoleMessage('🔵 Task 1 started...', 'info');
    updateTaskBox(1, 'running');
    animateProgress(1, 2000);
    
    const timer = setTimeout(() => {
        updateTaskBox(1, 'completed');
        addConsoleMessage('✅ Task 1 complete (2000ms)', 'success');
        if (callback) callback();
    }, 2000);
    
    taskTimers.push(timer);
}

function visualTask2(callback) {
    addConsoleMessage('🟢 Task 2 started...', 'info');
    updateTaskBox(2, 'running');
    animateProgress(2, 1000);
    
    const timer = setTimeout(() => {
        updateTaskBox(2, 'completed');
        addConsoleMessage('✅ Task 2 complete (1000ms)', 'success');
        if (callback) callback();
    }, 1000);
    
    taskTimers.push(timer);
}

function visualTask3(callback) {
    addConsoleMessage('🟡 Task 3 started...', 'info');
    updateTaskBox(3, 'running');
    animateProgress(3, 3000);
    
    const timer = setTimeout(() => {
        updateTaskBox(3, 'completed');
        addConsoleMessage('✅ Task 3 complete (3000ms)', 'success');
        if (callback) callback();
    }, 3000);
    
    taskTimers.push(timer);
}

function visualTask4(callback) {
    addConsoleMessage('🟣 Task 4 started...', 'info');
    updateTaskBox(4, 'running');
    animateProgress(4, 1500);
    
    const timer = setTimeout(() => {
        updateTaskBox(4, 'completed');
        addConsoleMessage('✅ Task 4 complete (1500ms)', 'success');
        if (callback) callback();
    }, 1500);
    
    taskTimers.push(timer);
}

/**
 * Execute visual demo with nested callbacks
 */
function executeVisualDemo() {
    if (isRunning) return;
    
    isRunning = true;
    startBtn.disabled = true;
    consoleOutput.innerHTML = '';
    
    addConsoleMessage('🚀 Starting callback sequence...', 'info');
    addConsoleMessage('⚠️  Using CALLBACK HELL pattern (nested callbacks)', 'info');
    
    const startTime = Date.now();
    
    // THIS IS THE CALLBACK HELL PATTERN
    visualTask1(() => {
        visualTask2(() => {
            visualTask3(() => {
                visualTask4(() => {
                    const totalTime = Date.now() - startTime;
                    addConsoleMessage(`🎉 All tasks complete! Total time: ${totalTime}ms`, 'complete');
                    addConsoleMessage('💡 Notice how callbacks are nested 4 levels deep!', 'complete');
                    isRunning = false;
                    startBtn.disabled = false;
                });
            });
        });
    });
}

/**
 * Reset the visual demo
 */
function resetDemo() {
    // Clear all timers
    taskTimers.forEach(timer => clearTimeout(timer));
    taskTimers = [];
    
    // Reset all task boxes
    for (let i = 1; i <= 4; i++) {
        updateTaskBox(i, 'waiting');
    }
    
    // Clear console
    consoleOutput.innerHTML = '';
    addConsoleMessage('🔄 Demo reset. Click Start to run again.', 'info');
    
    isRunning = false;
    startBtn.disabled = false;
}

// ============================================
// EVENT LISTENERS
// ============================================

if (startBtn) {
    startBtn.addEventListener('click', executeVisualDemo);
    console.log("✅ Start button listener added");
}

if (resetBtn) {
    resetBtn.addEventListener('click', resetDemo);
    console.log("✅ Reset button listener added");
}

// ============================================
// ALTERNATIVE PATTERNS (FOR COMPARISON)
// ============================================

console.log("\n📖 Additional Patterns for Comparison:");

/**
 * BETTER: Using Promise pattern
 */
function taskWithPromise(taskNum, duration) {
    return new Promise((resolve) => {
        console.log(`\n🔷 Promise Task ${taskNum} started...`);
        setTimeout(() => {
            console.log(`✅ Promise Task ${taskNum} complete (${duration}ms)`);
            resolve(`Task ${taskNum} result`);
        }, duration);
    });
}

/**
 * Execute with Promises (Better approach)
 */
function executeWithPromises() {
    console.log("\n" + "=".repeat(60));
    console.log("✅ Using PROMISES - Much better!");
    console.log("=".repeat(60));
    
    const startTime = Date.now();
    
    taskWithPromise(1, 2000)
        .then(() => taskWithPromise(2, 1000))
        .then(() => taskWithPromise(3, 3000))
        .then(() => taskWithPromise(4, 1500))
        .then(() => {
            const totalTime = Date.now() - startTime;
            console.log("\n" + "=".repeat(60));
            console.log("🎉 All Promise tasks complete!");
            console.log(`⏱️  Total time: ${totalTime}ms`);
            console.log("=".repeat(60));
        })
        .catch(error => console.error("❌ Error:", error));
}

/**
 * BEST: Using async/await pattern
 */
async function executeWithAsyncAwait() {
    console.log("\n" + "=".repeat(60));
    console.log("⭐ Using ASYNC/AWAIT - Best approach!");
    console.log("=".repeat(60));
    
    const startTime = Date.now();
    
    try {
        await taskWithPromise(1, 2000);
        await taskWithPromise(2, 1000);
        await taskWithPromise(3, 3000);
        await taskWithPromise(4, 1500);
        
        const totalTime = Date.now() - startTime;
        console.log("\n" + "=".repeat(60));
        console.log("🎉 All async/await tasks complete!");
        console.log(`⏱️  Total time: ${totalTime}ms`);
        console.log("=".repeat(60));
    } catch (error) {
        console.error("❌ Error:", error);
    }
}

// ============================================
// DEMONSTRATION SUMMARY
// ============================================

console.log("\n" + "=".repeat(60));
console.log("📊 CALLBACK PATTERNS SUMMARY");
console.log("=".repeat(60));
console.log("\n❌ CALLBACK HELL:");
console.log("   - Deeply nested structure");
console.log("   - Hard to read and maintain");
console.log("   - Complex error handling");
console.log("   - 'Pyramid of Doom' shape");

console.log("\n✅ PROMISES:");
console.log("   - Linear, chainable structure");
console.log("   - .then() for next step");
console.log("   - .catch() for errors");
console.log("   - Much more readable");

console.log("\n⭐ ASYNC/AWAIT:");
console.log("   - Looks like synchronous code");
console.log("   - try/catch for errors");
console.log("   - Most readable option");
console.log("   - Modern standard");

console.log("\n💡 RECOMMENDATION:");
console.log("   Use async/await for new projects!");
console.log("   Use Promises if async/await not available");
console.log("   Avoid callback hell - refactor old code");

console.log("\n" + "=".repeat(60));
console.log("🎓 Interactive demo available on the webpage!");
console.log("Click 'Start Task Sequence' to see it in action!");
console.log("=".repeat(60));

// Initialize the demo
if (consoleOutput) {
    addConsoleMessage('👋 Welcome! Click "Start Task Sequence" to begin.', 'info');
    addConsoleMessage('📚 Watch how nested callbacks execute sequentially.', 'info');
}
