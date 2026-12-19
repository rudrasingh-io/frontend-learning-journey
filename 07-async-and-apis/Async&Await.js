// ==============================================================================
// ASYNC/AWAIT COMPREHENSIVE GUIDE
// ==============================================================================
// Async/Await is syntactic sugar built on top of Promises (ES2017/ES8)
// 
// Key Concepts:
// - async keyword: Makes a function return a Promise automatically
// - await keyword: Pauses execution until the Promise resolves
// - Allows writing asynchronous code that looks synchronous
// - Uses try/catch for error handling (much cleaner than .catch())
// - Everything after await is placed in an event queue
// - Can only use await inside async functions
// 
// Benefits:
// ✅ Most readable async code pattern
// ✅ Familiar try/catch error handling
// ✅ Easy to debug with standard tools
// ✅ Sequential operations are obvious
// ✅ Parallel operations with Promise.all()
// ✅ Industry standard for modern JavaScript
// ==============================================================================

// ==============================================================================
// PROMISE-BASED FUNCTIONS (Building Blocks for Async/Await)
// ==============================================================================

// These functions return Promises that async/await will work with
function walkDogPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject("Dog ran away! Failed to walk the dog 🐕❌");
            } else {
                resolve("✅ Walked the dog 🐕");
            }
        }, 2000);
    });
}

function cleanKitchenPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject("Sink clogged! Failed to clean kitchen 🧹❌");
            } else {
                resolve("✅ Cleaned the kitchen 🧹");
            }
        }, 1000);
    });
}

function takeOutTrashPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject("Trash bag broke! Failed to take out trash 🗑️❌");
            } else {
                resolve("✅ Took out the trash 🗑️");
            }
        }, 1500);
    });
}

// ==============================================================================
// BASIC ASYNC/AWAIT EXAMPLE - Sequential Execution
// ==============================================================================

async function doChoresSequential() {
    try {
        console.log("🏁 Starting chores sequentially...");
        
        // Each await pauses execution until the Promise resolves
        const walkResult = await walkDogPromise();
        console.log(walkResult);
        
        const cleanResult = await cleanKitchenPromise();
        console.log(cleanResult);
        
        const trashResult = await takeOutTrashPromise();
        console.log(trashResult);
        
        console.log("🎉 All chores completed successfully!");
        return "All done!";
    } catch (error) {
        console.error("❌ Error during chores:", error);
        throw error;
    } finally {
        console.log("🏁 Chores function finished (success or failure)");
    }
}

// ==============================================================================
// PARALLEL EXECUTION - Much Faster!
// ==============================================================================

async function doChoresParallel() {
    try {
        console.log("⚡ Starting chores in parallel...");
        const startTime = Date.now();
        
        // Promise.all() runs all promises simultaneously
        // Waits for ALL to complete (or ANY to fail)
        const [walkResult, cleanResult, trashResult] = await Promise.all([
            walkDogPromise(),
            cleanKitchenPromise(),
            takeOutTrashPromise()
        ]);
        
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        console.log(walkResult);
        console.log(cleanResult);
        console.log(trashResult);
        console.log(`⚡ All chores completed in ${duration}ms (parallel execution)`);
        
        return { duration, results: [walkResult, cleanResult, trashResult] };
    } catch (error) {
        console.error("❌ One or more chores failed:", error);
        throw error;
    }
}

// ==============================================================================
// INTERACTIVE DEMO FUNCTIONS
// ==============================================================================

// Visual promise functions for the demo
function visualWalkDogPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        const taskBox = document.getElementById('async-task1-box');
        const statusEl = document.getElementById('async-task1-status');
        const progressBar = document.getElementById('async-task1-progress');
        const awaitIndicator = document.getElementById('await-1');
        
        taskBox.classList.add('running');
        statusEl.textContent = 'Walking dog...';
        awaitIndicator.classList.add('active');
        highlightCodeLine('line-1');
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 5;
            progressBar.style.width = progress + '%';
        }, 100);
        
        setTimeout(() => {
            clearInterval(interval);
            progressBar.style.width = '100%';
            awaitIndicator.classList.remove('active');
            
            if (shouldFail) {
                taskBox.classList.remove('running');
                taskBox.classList.add('failed');
                statusEl.textContent = 'Failed! Dog ran away 🐕❌';
                addAsyncConsoleMessage('❌ Error: Dog ran away!', 'error');
                reject("Dog ran away!");
            } else {
                taskBox.classList.remove('running');
                taskBox.classList.add('completed');
                statusEl.textContent = 'Completed! ✅';
                addAsyncConsoleMessage('✅ Walked the dog', 'success');
                resolve("Walked the dog");
            }
        }, 2000);
    });
}

function visualCleanKitchenPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        const taskBox = document.getElementById('async-task2-box');
        const statusEl = document.getElementById('async-task2-status');
        const progressBar = document.getElementById('async-task2-progress');
        const awaitIndicator = document.getElementById('await-2');
        
        taskBox.classList.add('running');
        statusEl.textContent = 'Cleaning kitchen...';
        awaitIndicator.classList.add('active');
        highlightCodeLine('line-2');
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            progressBar.style.width = progress + '%';
        }, 100);
        
        setTimeout(() => {
            clearInterval(interval);
            progressBar.style.width = '100%';
            awaitIndicator.classList.remove('active');
            
            if (shouldFail) {
                taskBox.classList.remove('running');
                taskBox.classList.add('failed');
                statusEl.textContent = 'Failed! Sink clogged 🧹❌';
                addAsyncConsoleMessage('❌ Error: Sink clogged!', 'error');
                reject("Sink clogged!");
            } else {
                taskBox.classList.remove('running');
                taskBox.classList.add('completed');
                statusEl.textContent = 'Completed! ✅';
                addAsyncConsoleMessage('✅ Cleaned the kitchen', 'success');
                resolve("Cleaned the kitchen");
            }
        }, 1000);
    });
}

function visualTakeOutTrashPromise(shouldFail = false) {
    return new Promise((resolve, reject) => {
        const taskBox = document.getElementById('async-task3-box');
        const statusEl = document.getElementById('async-task3-status');
        const progressBar = document.getElementById('async-task3-progress');
        const awaitIndicator = document.getElementById('await-3');
        
        taskBox.classList.add('running');
        statusEl.textContent = 'Taking out trash...';
        awaitIndicator.classList.add('active');
        highlightCodeLine('line-3');
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 6.67;
            progressBar.style.width = progress + '%';
        }, 100);
        
        setTimeout(() => {
            clearInterval(interval);
            progressBar.style.width = '100%';
            awaitIndicator.classList.remove('active');
            
            if (shouldFail) {
                taskBox.classList.remove('running');
                taskBox.classList.add('failed');
                statusEl.textContent = 'Failed! Bag broke 🗑️❌';
                addAsyncConsoleMessage('❌ Error: Trash bag broke!', 'error');
                reject("Trash bag broke!");
            } else {
                taskBox.classList.remove('running');
                taskBox.classList.add('completed');
                statusEl.textContent = 'Completed! ✅';
                addAsyncConsoleMessage('✅ Took out the trash', 'success');
                resolve("Took out the trash");
            }
        }, 1500);
    });
}

// ==============================================================================
// DEMO EXECUTION FUNCTIONS
// ==============================================================================

async function executeAsyncDemo(withError = false) {
    resetAsyncDemo();
    addAsyncConsoleMessage('🏁 Starting async/await sequence...', 'info');
    
    const startTime = Date.now();
    
    try {
        // Sequential execution - each await waits for the previous one
        await visualWalkDogPromise(withError && Math.random() < 0.3);
        await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between tasks
        
        await visualCleanKitchenPromise(withError && Math.random() < 0.3);
        await new Promise(resolve => setTimeout(resolve, 500));
        
        await visualTakeOutTrashPromise(withError && Math.random() < 0.3);
        
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        highlightCodeLine('line-4');
        addAsyncConsoleMessage(`🎉 All chores completed in ${duration}ms!`, 'success');
        
        // Update timing display
        document.getElementById('sequential-time').textContent = `${duration}ms`;
        const sequentialBar = document.getElementById('sequential-bar');
        sequentialBar.style.width = '100%';
        
    } catch (error) {
        highlightCodeLine('line-5');
        addAsyncConsoleMessage(`💥 Async sequence stopped: ${error}`, 'error');
    }
}

async function executeParallelDemo() {
    resetAsyncDemo();
    addAsyncConsoleMessage('⚡ Starting parallel execution with Promise.all()...', 'info');
    
    const startTime = Date.now();
    
    try {
        // All tasks start simultaneously!
        const results = await Promise.all([
            visualWalkDogPromise(),
            visualCleanKitchenPromise(),
            visualTakeOutTrashPromise()
        ]);
        
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        addAsyncConsoleMessage(`⚡ All chores completed in ${duration}ms (parallel)!`, 'success');
        addAsyncConsoleMessage('📊 Notice: Much faster than sequential!', 'info');
        
        // Update timing display
        document.getElementById('parallel-time').textContent = `${duration}ms`;
        const parallelBar = document.getElementById('parallel-bar');
        parallelBar.style.width = '60%'; // Visual comparison
        
    } catch (error) {
        addAsyncConsoleMessage(`💥 Parallel execution failed: ${error}`, 'error');
    }
}

// ==============================================================================
// UI HELPER FUNCTIONS
// ==============================================================================

function addAsyncConsoleMessage(message, type = 'info') {
    const consoleOutput = document.getElementById('async-console-output');
    const messageEl = document.createElement('div');
    messageEl.className = `console-message ${type}`;
    
    const timestamp = new Date().toLocaleTimeString();
    messageEl.innerHTML = `<span class="timestamp">[${timestamp}]</span> ${message}`;
    
    consoleOutput.appendChild(messageEl);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

function resetAsyncDemo() {
    // Reset all task boxes
    const taskBoxes = document.querySelectorAll('.task-box');
    taskBoxes.forEach(box => {
        box.classList.remove('running', 'completed', 'failed');
    });
    
    // Reset all status texts
    document.getElementById('async-task1-status').textContent = 'Waiting...';
    document.getElementById('async-task2-status').textContent = 'Waiting...';
    document.getElementById('async-task3-status').textContent = 'Waiting...';
    
    // Reset progress bars
    document.getElementById('async-task1-progress').style.width = '0%';
    document.getElementById('async-task2-progress').style.width = '0%';
    document.getElementById('async-task3-progress').style.width = '0%';
    
    // Reset await indicators
    document.querySelectorAll('.await-indicator').forEach(ind => {
        ind.classList.remove('active');
    });
    
    // Clear console
    document.getElementById('async-console-output').innerHTML = '';
    
    // Reset code highlighting
    document.querySelectorAll('#executing-code span').forEach(span => {
        span.classList.remove('highlight');
    });
    
    // Reset timing displays
    document.getElementById('sequential-time').textContent = '0ms';
    document.getElementById('parallel-time').textContent = '0ms';
    document.getElementById('sequential-bar').style.width = '0%';
    document.getElementById('parallel-bar').style.width = '0%';
}

function highlightCodeLine(lineId) {
    // Remove all highlights
    document.querySelectorAll('#executing-code span').forEach(span => {
        span.classList.remove('highlight');
    });
    
    // Add highlight to current line
    const line = document.getElementById(lineId);
    if (line) {
        line.classList.add('highlight');
    }
}

// ==============================================================================
// EVENT LISTENERS
// ==============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Start Sequential Demo Button
    const startAsyncBtn = document.getElementById('startAsyncBtn');
    if (startAsyncBtn) {
        startAsyncBtn.addEventListener('click', () => {
            executeAsyncDemo(false);
        });
    }
    
    // Start Parallel Demo Button
    const startParallelBtn = document.getElementById('startParallelBtn');
    if (startParallelBtn) {
        startParallelBtn.addEventListener('click', () => {
            executeParallelDemo();
        });
    }
    
    // Start with Error Demo Button
    const startWithErrorBtn = document.getElementById('startWithErrorBtn');
    if (startWithErrorBtn) {
        startWithErrorBtn.addEventListener('click', () => {
            executeAsyncDemo(true);
        });
    }
    
    // Reset Button
    const resetAsyncBtn = document.getElementById('resetAsyncBtn');
    if (resetAsyncBtn) {
        resetAsyncBtn.addEventListener('click', () => {
            resetAsyncDemo();
            addAsyncConsoleMessage('🔄 Demo reset. Ready to start!', 'info');
        });
    }
    
    // Initial message
    addAsyncConsoleMessage('👋 Welcome! Click a button to see async/await in action!', 'info');
});

// ==============================================================================
// ADDITIONAL ASYNC/AWAIT EXAMPLES (Console Demonstrations)
// ==============================================================================

// Example 1: Async function always returns a Promise
async function exampleReturnValue() {
    return "Hello World"; // Automatically wrapped in Promise.resolve()
}
// Usage: exampleReturnValue().then(value => console.log(value));

// Example 2: Error handling with try/catch
async function exampleErrorHandling() {
    try {
        const result = await someAsyncOperation();
        return result;
    } catch (error) {
        console.error("Operation failed:", error);
        return null; // Provide fallback value
    }
}

// Example 3: Multiple independent operations in parallel
async function fetchMultipleData() {
    try {
        const [users, posts, comments] = await Promise.all([
            fetch('/api/users').then(r => r.json()),
            fetch('/api/posts').then(r => r.json()),
            fetch('/api/comments').then(r => r.json())
        ]);
        
        return { users, posts, comments };
    } catch (error) {
        console.error("Failed to fetch data:", error);
        throw error;
    }
}

// Example 4: Conditional await
async function conditionalOperation(needsExtra) {
    const mainResult = await getMainData();
    
    if (needsExtra) {
        const extraResult = await getExtraData();
        return { main: mainResult, extra: extraResult };
    }
    
    return { main: mainResult };
}

// Example 5: Loop with await (sequential processing)
async function processItemsSequentially(items) {
    const results = [];
    
    for (const item of items) {
        const result = await processItem(item);
        results.push(result);
    }
    
    return results;
}

// Example 6: Loop with parallel processing
async function processItemsParallel(items) {
    const promises = items.map(item => processItem(item));
    const results = await Promise.all(promises);
    return results;
}

// Example 7: Async IIFE (Immediately Invoked Function Expression)
(async () => {
    // This runs immediately
    try {
        const data = await fetchSomeData();
        console.log("Data loaded:", data);
    } catch (error) {
        console.error("Failed to load:", error);
    }
})();

// Example 8: Promise.allSettled() - Wait for all, regardless of failures
async function fetchAllDataSafely() {
    const results = await Promise.allSettled([
        fetchUsers(),
        fetchPosts(),
        fetchComments()
    ]);
    
    // All results available, check status of each
    results.forEach((result, index) => {
        if (result.status === 'fulfilled') {
            console.log(`Request ${index} succeeded:`, result.value);
        } else {
            console.error(`Request ${index} failed:`, result.reason);
        }
    });
    
    return results;
}

// Example 9: Promise.race() - First one wins
async function fetchWithTimeout(url, timeout = 5000) {
    const fetchPromise = fetch(url);
    const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Request timeout')), timeout);
    });
    
    try {
        const response = await Promise.race([fetchPromise, timeoutPromise]);
        return await response.json();
    } catch (error) {
        console.error("Fetch failed or timed out:", error);
        throw error;
    }
}

// Example 10: Async class methods
class DataManager {
    async loadData() {
        try {
            const data = await fetch('/api/data');
            this.data = await data.json();
            return this.data;
        } catch (error) {
            console.error("Failed to load data:", error);
            throw error;
        }
    }
    
    async saveData(newData) {
        try {
            const response = await fetch('/api/data', {
                method: 'POST',
                body: JSON.stringify(newData)
            });
            return await response.json();
        } catch (error) {
            console.error("Failed to save data:", error);
            throw error;
        }
    }
}

console.log("✅ Async/Await module loaded successfully!");
console.log("📚 Check the page for interactive demonstrations!");
console.log("💡 Open DevTools to see real-time console logs during demos!");