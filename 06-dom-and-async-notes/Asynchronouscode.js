// ============================================
// Synchronous vs Asynchronous JavaScript
// ============================================
// Synchronous  = Executes line by line consecutively in a sequential manner
//                Code that waits for an operation to complete (BLOCKING)
//
// Asynchronous = Allows multiple operations to be performed concurrently without waiting
//                Doesn't block the execution flow and allows the program to continue (NON-BLOCKING)
//                Handles: I/O operations, network requests, timers, database queries
//                Tools: Callbacks, Promises, Async/Await

console.log('%c⚡ Synchronous vs Asynchronous JavaScript Demo', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%c========================================', 'color: #764ba2;');

// ============================================
// DEMO 1: Synchronous Code (Blocking)
// ============================================
console.log('\n%c🔴 SYNCHRONOUS CODE (Blocking)', 'color: #dc3545; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #dc3545;');

console.log("Task 1 (Sync) - Executes immediately");
console.log("Task 2 (Sync) - Executes after Task 1");
console.log("Task 3 (Sync) - Executes after Task 2");

console.log('%cAll synchronous tasks completed in order!', 'color: #dc3545; font-weight: bold;');

// ============================================
// DEMO 2: Asynchronous Code with setTimeout
// ============================================
console.log('\n%c🟢 ASYNCHRONOUS CODE (Non-Blocking)', 'color: #28a745; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #28a745;');

setTimeout(() => {
    console.log("%cTask 4 (Async) - Executed after 1 second", 'color: #28a745;');
}, 1000);

console.log("Task 5 (Sync) - Doesn't wait for setTimeout");
console.log("Task 6 (Sync) - Continues executing immediately");

// ============================================
// DEMO 3: Promises
// ============================================
console.log('\n%c📦 PROMISES DEMO', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #667eea;');

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Task 7 (Promise resolved after 1.5 seconds)");
    }, 1500);
});

promise.then(result => {
    console.log(`%c${result}`, 'color: #667eea; font-weight: bold;');
});

console.log("Task 8 (Sync) - Doesn't wait for Promise");
console.log("Task 9 (Sync) - Continues immediately");

// ============================================
// DEMO 4: Async/Await
// ============================================
console.log('\n%c🔄 ASYNC/AWAIT DEMO', 'color: #764ba2; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #764ba2;');

/**
 * Async function demonstrating async/await syntax
 */
async function fetchData() {
    console.log("Task 10 (Async) - Fetching data...");
    
    const data = await new Promise((resolve) => {
        setTimeout(() => {
            resolve("Task 11 (Fetched Data after 2 seconds)");
        }, 2000);
    });
    
    console.log(`%c${data}`, 'color: #764ba2; font-weight: bold;');
}

fetchData();
console.log("Task 12 (Sync) - Doesn't wait for async function");
console.log("Task 13 (Sync) - Continues immediately");

// ============================================
// DEMO 5: Callbacks
// ============================================
console.log('\n%c📞 CALLBACKS DEMO', 'color: #ffc107; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #ffc107;');

/**
 * Function that accepts a callback
 * @param {Function} callback - Function to execute after data is fetched
 */
function fetchDataCallback(callback) {
    console.log("Task 14 (Callback) - Starting callback operation...");
    
    setTimeout(() => {
        callback("Task 15 (Data from callback after 2.5 seconds)");
    }, 2500);
}

fetchDataCallback(data => {
    console.log(`%c${data}`, 'color: #ffc107; font-weight: bold;');
});

console.log("Task 16 (Sync) - Doesn't wait for callback");

// ============================================
// DEMO 6: Promise-based Function
// ============================================
console.log('\n%c🎯 PROMISE FUNCTION DEMO', 'color: #17a2b8; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #17a2b8;');

/**
 * Function that returns a Promise
 * @returns {Promise<string>} - Promise that resolves with data
 */
function fetchDataPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Task 17 (Data from promise function after 3 seconds)");
        }, 3000);
    });
}

fetchDataPromise().then(data => {
    console.log(`%c${data}`, 'color: #17a2b8; font-weight: bold;');
});

console.log("Task 18 (Sync) - Doesn't wait for promise");

// ============================================
// DEMO 7: Async/Await with Promise Function
// ============================================
console.log('\n%c🚀 ASYNC/AWAIT WITH PROMISE DEMO', 'color: #6f42c1; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #6f42c1;');

/**
 * Async function using await with promise
 */
async function fetchDataAsync() {
    console.log("Task 19 (Async) - Awaiting promise...");
    
    const data = await fetchDataPromise();
    console.log(`%c${data}`, 'color: #6f42c1; font-weight: bold;');
}

fetchDataAsync();
console.log("Task 20 (Sync) - Doesn't wait for async/await");

// ============================================
// DEMO 8: Error Handling with Promises
// ============================================
console.log('\n%c⚠️ ERROR HANDLING DEMO', 'color: #fd7e14; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #fd7e14;');

const errorPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = Math.random() > 0.5; // Random success/failure
        
        if (success) {
            resolve("Task 21 (Success!)");
        } else {
            reject("Task 21 (Error: Operation failed!)");
        }
    }, 1000);
});

errorPromise
    .then(result => {
        console.log(`%c✅ ${result}`, 'color: #28a745; font-weight: bold;');
    })
    .catch(error => {
        console.log(`%c❌ ${error}`, 'color: #dc3545; font-weight: bold;');
    })
    .finally(() => {
        console.log('%c🎬 Promise completed (finally block always runs)', 'color: #fd7e14;');
    });

// ============================================
// DEMO 9: Async/Await with Error Handling
// ============================================
console.log('\n%c🛡️ ASYNC/AWAIT ERROR HANDLING', 'color: #20c997; font-size: 16px; font-weight: bold;');
console.log('%c-----------------------------------', 'color: #20c997;');

async function fetchWithErrorHandling() {
    try {
        console.log("Task 22 (Async) - Attempting to fetch...");
        
        const data = await new Promise((resolve, reject) => {
            setTimeout(() => {
                const success = Math.random() > 0.3;
                if (success) {
                    resolve("Task 23 (Data fetched successfully!)");
                } else {
                    reject(new Error("Network error!"));
                }
            }, 1500);
        });
        
        console.log(`%c✅ ${data}`, 'color: #28a745; font-weight: bold;');
    } catch (error) {
        console.log(`%c❌ Error caught: ${error.message}`, 'color: #dc3545; font-weight: bold;');
    } finally {
        console.log('%c🎬 Async operation completed', 'color: #20c997;');
    }
}

fetchWithErrorHandling();

// ============================================
// Summary
// ============================================
setTimeout(() => {
    console.log('\n%c📚 SUMMARY', 'color: #667eea; font-size: 18px; font-weight: bold;');
    console.log('%c========================================', 'color: #764ba2;');
    console.log('%c✅ Synchronous code executes in order (blocking)', 'color: #dc3545;');
    console.log('%c✅ Asynchronous code runs concurrently (non-blocking)', 'color: #28a745;');
    console.log('%c✅ Use Callbacks, Promises, or Async/Await for async operations', 'color: #667eea;');
    console.log('%c✅ Always handle errors in asynchronous code', 'color: #fd7e14;');
    console.log('%c========================================', 'color: #764ba2;');
}, 4000);

// ============================================
// Key Concepts
// ============================================
/*
SYNCHRONOUS (BLOCKING):
- Executes line by line
- Each operation waits for the previous one
- Simple to understand
- Can freeze the UI
- Example: console.log(), variable assignments

ASYNCHRONOUS (NON-BLOCKING):
- Operations run concurrently
- Doesn't wait for completion
- Better performance
- Complex to manage
- Example: setTimeout, fetch, database queries

THREE WAYS TO HANDLE ASYNC CODE:

1. CALLBACKS:
   - Function passed as argument
   - Executed when operation completes
   - Can lead to "callback hell"

2. PROMISES:
   - Object representing eventual completion/failure
   - Methods: .then(), .catch(), .finally()
   - Better error handling
   - Chainable

3. ASYNC/AWAIT:
   - Syntactic sugar for Promises
   - Makes async code look synchronous
   - Use with try-catch for errors
   - Modern and clean syntax
*/
