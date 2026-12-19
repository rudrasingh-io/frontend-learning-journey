// ═══════════════════════════════════════════════════════════════
// 🔒 JAVASCRIPT CLOSURES - COMPLETE GUIDE
// ═══════════════════════════════════════════════════════════════

console.log("╔═══════════════════════════════════════════════════════════════╗");
console.log("║                                                               ║");
console.log("║            🔒 JAVASCRIPT CLOSURES - MASTERY GUIDE             ║");
console.log("║                                                               ║");
console.log("╚═══════════════════════════════════════════════════════════════╝");
console.log("");

// ═══════════════════════════════════════════════════════════════
// 📚 SECTION 1: WHAT IS A CLOSURE?
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("📚 SECTION 1: What is a Closure?");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

console.log("💡 Definition:");
console.log("A closure is a function defined inside another function that has");
console.log("access to variables from its outer (enclosing) function's scope,");
console.log("even after the outer function has finished executing.");
console.log("");

console.log("🎯 Key Features:");
console.log("✓ Inner function can access outer function's variables");
console.log("✓ Variables remain accessible after outer function returns");
console.log("✓ Enables data privacy and encapsulation");
console.log("✓ Used extensively in React, Vue, Angular frameworks");
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🎯 SECTION 2: BASIC CLOSURE EXAMPLE
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🎯 SECTION 2: Basic Closure Example");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

function outer() {
    let message = "Hello"; // Variable in outer scope
    
    function inner() {
        // Inner function has access to 'message'
        console.log("📨 Message from closure:", message);
    }
    
    inner(); // Call inner function
}

console.log("Example 1: Simple Closure");
console.log("─────────────────────────");
outer();
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🔢 SECTION 3: COUNTER WITH CLOSURE (Private Variable)
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🔢 SECTION 3: Counter with Closure (Private Variable)");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

function createCounter() {
    let count = 0; // 🔒 Private variable (cannot be accessed directly from outside)
    
    // Inner function that increments the count
    // This function "closes over" the count variable
    function increment() {
        count++;
        console.log("   Count:", count);
    }
    
    // Return an object with the increment function
    // This allows us to call increment from outside
    // while keeping count private
    return { increment };
}

console.log("Example 2: Private Counter");
console.log("─────────────────────────────");
const counter = createCounter();
console.log("Calling counter.increment() three times:");
counter.increment(); // Count: 1
counter.increment(); // Count: 2
counter.increment(); // Count: 3

console.log("");
console.log("🔒 Trying to access count directly:");
console.log("   counter.count =", counter.count); // undefined - count is private!
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🔢 SECTION 4: ENHANCED COUNTER WITH GETTER
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🔢 SECTION 4: Enhanced Counter with Getter");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

function createCounterWithGetter() {
    let count = 0; // Private variable
    
    function increment() {
        count++;
        console.log("   Count:", count);
    }
    
    function getCount() {
        return count; // Function to safely get current count
    }
    
    // Return object with both methods
    return { 
        increment,
        getCount
    };
}

console.log("Example 3: Counter with Getter Method");
console.log("────────────────────────────────────");
const counter2 = createCounterWithGetter();
counter2.increment(); // Count: 1
counter2.increment(); // Count: 2
counter2.increment(); // Count: 3
console.log("📊 Current count via getter:", counter2.getCount());
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🎮 SECTION 5: SCORE MANAGER (Multiple Methods)
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🎮 SECTION 5: Score Manager (Multiple Methods)");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

function createScoreManager() {
    let score = 0; // 🔒 Private variable to hold the score
    
    function incrementScore(points) {
        score += points;
        console.log("   Score:", score, `(+${points})`);
    }
    
    function decrementScore(points) {
        score -= points;
        console.log("   Score:", score, `(-${points})`);
    }
    
    function getScore() {
        return score;
    }
    
    // Return object with all three methods
    const scoreManager = {
        increment: incrementScore,
        decrement: decrementScore,
        get: getScore
    };
    
    return scoreManager;
}

console.log("Example 4: Score Manager");
console.log("─────────────────────────");
const gameScore = createScoreManager();
console.log("Game started!");
gameScore.increment(10);  // Score: 10
gameScore.increment(5);   // Score: 15
gameScore.decrement(3);   // Score: 12
console.log("📊 Final Score:", gameScore.get());
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🔄 SECTION 6: MULTIPLE INDEPENDENT INSTANCES
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🔄 SECTION 6: Multiple Independent Instances");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

console.log("Example 5: Two Independent Score Managers");
console.log("─────────────────────────────────────────");

const player1Score = createScoreManager();
const player2Score = createScoreManager();

console.log("Player 1 actions:");
player1Score.increment(10);
player1Score.increment(15);

console.log("");
console.log("Player 2 actions:");
player2Score.increment(5);
player2Score.increment(20);

console.log("");
console.log("📊 Final Scores:");
console.log("   Player 1:", player1Score.get());
console.log("   Player 2:", player2Score.get());
console.log("");
console.log("✅ Each instance maintains its own separate state!");
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🏦 SECTION 7: REAL-WORLD EXAMPLE - BANK ACCOUNT
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🏦 SECTION 7: Real-World Example - Bank Account");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

function createBankAccount(initialBalance = 0) {
    let balance = initialBalance; // Private balance
    
    return {
        deposit(amount) {
            if (amount <= 0) {
                return "❌ Amount must be positive";
            }
            balance += amount;
            return `✅ Deposited: $${amount}. New balance: $${balance}`;
        },
        
        withdraw(amount) {
            if (amount <= 0) {
                return "❌ Amount must be positive";
            }
            if (amount > balance) {
                return "❌ Insufficient funds!";
            }
            balance -= amount;
            return `✅ Withdrew: $${amount}. New balance: $${balance}`;
        },
        
        getBalance() {
            return `Current balance: $${balance}`;
        },
        
        transfer(amount, targetAccount) {
            if (amount <= 0) {
                return "❌ Amount must be positive";
            }
            if (amount > balance) {
                return "❌ Insufficient funds for transfer";
            }
            balance -= amount;
            targetAccount.deposit(amount);
            return `✅ Transferred: $${amount}`;
        }
    };
}

console.log("Example 6: Bank Account Management");
console.log("──────────────────────────────────");

const myAccount = createBankAccount(100);
console.log("Initial state:", myAccount.getBalance());
console.log("");

console.log("Transactions:");
console.log("  ", myAccount.deposit(50));
console.log("  ", myAccount.withdraw(30));
console.log("  ", myAccount.withdraw(200)); // Should fail
console.log("");
console.log("📊", myAccount.getBalance());
console.log("");

// Transfer example
console.log("Transfer Example:");
console.log("────────────────");
const account1 = createBankAccount(100);
const account2 = createBankAccount(50);

console.log("Before transfer:");
console.log("  Account 1:", account1.getBalance());
console.log("  Account 2:", account2.getBalance());
console.log("");

console.log("  ", account1.transfer(30, account2));
console.log("");

console.log("After transfer:");
console.log("  Account 1:", account1.getBalance());
console.log("  Account 2:", account2.getBalance());
console.log("");

// ═══════════════════════════════════════════════════════════════
// ⏰ SECTION 8: TIMER MANAGER
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("⏰ SECTION 8: Timer Manager with Closure");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

function createTimer() {
    let seconds = 0;
    let isRunning = false;
    let intervalId = null;
    
    return {
        start() {
            if (isRunning) {
                return "⚠️ Timer is already running";
            }
            isRunning = true;
            intervalId = setInterval(() => {
                seconds++;
                console.log(`   ⏱️ Time: ${seconds}s`);
            }, 1000);
            return "✅ Timer started";
        },
        
        stop() {
            if (!isRunning) {
                return "⚠️ Timer is not running";
            }
            clearInterval(intervalId);
            isRunning = false;
            return "✅ Timer stopped";
        },
        
        reset() {
            if (isRunning) {
                clearInterval(intervalId);
                isRunning = false;
            }
            seconds = 0;
            return "✅ Timer reset to 0";
        },
        
        getTime() {
            return seconds;
        },
        
        isActive() {
            return isRunning;
        }
    };
}

console.log("Example 7: Timer Manager (Demo without actual timing)");
console.log("────────────────────────────────────────────────────────");
const timer = createTimer();
console.log("Simulating timer operations:");
console.log("  ", timer.start());
console.log("   Current time:", timer.getTime(), "seconds");
console.log("   Is active:", timer.isActive());
console.log("  ", timer.stop());
console.log("  ", timer.reset());
console.log("   Final time:", timer.getTime(), "seconds");
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🏭 SECTION 9: FUNCTION FACTORY
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🏭 SECTION 9: Function Factory");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

function createMultiplier(multiplier) {
    // The multiplier value is "closed over" by the returned function
    return function(number) {
        return number * multiplier;
    };
}

console.log("Example 8: Creating Specialized Functions");
console.log("─────────────────────────────────────────");

const double = createMultiplier(2);
const triple = createMultiplier(3);
const quadruple = createMultiplier(4);

console.log("Double(5):", double(5));      // 10
console.log("Triple(5):", triple(5));      // 15
console.log("Quadruple(5):", quadruple(5)); // 20
console.log("");

console.log("Each function remembers its own multiplier! 🎯");
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🎨 SECTION 10: MODULE PATTERN
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🎨 SECTION 10: Module Pattern with Closures");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

const todoModule = (function() {
    // Private variables
    let todos = [];
    let nextId = 1;
    
    // Private helper function
    function findTodoIndex(id) {
        return todos.findIndex(todo => todo.id === id);
    }
    
    // Public API
    return {
        add(text) {
            const todo = {
                id: nextId++,
                text: text,
                completed: false
            };
            todos.push(todo);
            return `✅ Added todo #${todo.id}: "${text}"`;
        },
        
        complete(id) {
            const index = findTodoIndex(id);
            if (index === -1) {
                return `❌ Todo #${id} not found`;
            }
            todos[index].completed = true;
            return `✅ Marked todo #${id} as completed`;
        },
        
        remove(id) {
            const index = findTodoIndex(id);
            if (index === -1) {
                return `❌ Todo #${id} not found`;
            }
            const removed = todos.splice(index, 1)[0];
            return `✅ Removed todo #${id}: "${removed.text}"`;
        },
        
        list() {
            return todos.map(todo => 
                `${todo.completed ? '✓' : '○'} #${todo.id}: ${todo.text}`
            );
        },
        
        getCount() {
            return {
                total: todos.length,
                completed: todos.filter(t => t.completed).length,
                pending: todos.filter(t => !t.completed).length
            };
        }
    };
})();

console.log("Example 9: Todo Module");
console.log("─────────────────────");

console.log(todoModule.add("Learn Closures"));
console.log(todoModule.add("Build a Project"));
console.log(todoModule.add("Master JavaScript"));
console.log("");

console.log("Current Todos:");
todoModule.list().forEach(todo => console.log("  ", todo));
console.log("");

console.log(todoModule.complete(1));
console.log(todoModule.complete(3));
console.log("");

console.log("Updated Todos:");
todoModule.list().forEach(todo => console.log("  ", todo));
console.log("");

const counts = todoModule.getCount();
console.log("📊 Todo Statistics:");
console.log("   Total:", counts.total);
console.log("   Completed:", counts.completed);
console.log("   Pending:", counts.pending);
console.log("");

// ═══════════════════════════════════════════════════════════════
// ⚠️ SECTION 11: COMMON PITFALLS
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("⚠️ SECTION 11: Common Pitfalls with Closures");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

console.log("❌ Pitfall 1: Loop Variable Problem (with var)");
console.log("─────────────────────────────────────────────────");

// WRONG WAY (using var)
console.log("Wrong way - all functions share the same 'i':");
const functionsWrong = [];
for (var i = 0; i < 3; i++) {
    functionsWrong.push(function() {
        return i; // All functions reference the same 'i'
    });
}
console.log("Results:", functionsWrong.map(f => f())); // [3, 3, 3] ❌

console.log("");

// CORRECT WAY (using let)
console.log("Correct way - each function has its own 'i':");
const functionsCorrect = [];
for (let j = 0; j < 3; j++) {
    functionsCorrect.push(function() {
        return j; // Each function has its own 'j'
    });
}
console.log("Results:", functionsCorrect.map(f => f())); // [0, 1, 2] ✅

console.log("");

console.log("⚠️ Pitfall 2: Memory Leaks");
console.log("───────────────────────────");
console.log("Closures keep references to outer variables in memory.");
console.log("If not managed properly, this can lead to memory leaks.");
console.log("");
console.log("💡 Solution:");
console.log("✓ Clean up event listeners when done");
console.log("✓ Clear timers and intervals");
console.log("✓ Set references to null when no longer needed");
console.log("");

// ═══════════════════════════════════════════════════════════════
// ✅ SECTION 12: BEST PRACTICES
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("✅ SECTION 12: Best Practices");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

console.log("DO's ✅:");
console.log("─────────");
console.log("✓ Use closures for data privacy and encapsulation");
console.log("✓ Return objects with multiple methods that share state");
console.log("✓ Use descriptive names for returned functions");
console.log("✓ Clean up closures when no longer needed");
console.log("✓ Use const/let instead of var in loops");
console.log("✓ Leverage closures for callbacks and event handlers");
console.log("");

console.log("DON'Ts ❌:");
console.log("──────────");
console.log("✗ Don't create unnecessary closures in loops");
console.log("✗ Avoid excessive closure creation in performance-critical code");
console.log("✗ Don't forget about memory implications");
console.log("✗ Avoid modifying outer variables unexpectedly");
console.log("✗ Don't use var in loops with closures");
console.log("");

// ═══════════════════════════════════════════════════════════════
// 🎯 SECTION 13: PRACTICAL USE CASES
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("🎯 SECTION 13: Practical Use Cases");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

console.log("Where Closures Are Used:");
console.log("────────────────────────");
console.log("⚛️  React Hooks (useState, useEffect, etc.)");
console.log("🎯 Event Handlers and Callbacks");
console.log("🏭 Function Factories and Currying");
console.log("🔒 Data Privacy and Encapsulation");
console.log("⏰ Timers and Asynchronous Operations");
console.log("🎨 Module Pattern and IIFE");
console.log("🔄 Memoization and Caching");
console.log("🎮 Game State Management");
console.log("");

// ═══════════════════════════════════════════════════════════════
// 📊 SECTION 14: SUMMARY
// ═══════════════════════════════════════════════════════════════

console.log("═══════════════════════════════════════════════════════════════");
console.log("📊 SECTION 14: Summary");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

console.log("🔑 Key Takeaways:");
console.log("─────────────────");
console.log("1. Closures allow inner functions to access outer scope");
console.log("2. They enable data privacy and encapsulation");
console.log("3. Perfect for maintaining state across function calls");
console.log("4. Essential for modern JavaScript frameworks");
console.log("5. Used in callbacks, event handlers, and async code");
console.log("6. Can cause memory leaks if not managed properly");
console.log("7. Use let/const instead of var to avoid pitfalls");
console.log("8. Widely used in real-world JavaScript applications");
console.log("");

console.log("╔═══════════════════════════════════════════════════════════════╗");
console.log("║                                                               ║");
console.log("║       🎉 Congratulations on Mastering Closures! 🎉           ║");
console.log("║                                                               ║");
console.log("║  Closures are one of JavaScript's most powerful features.    ║");
console.log("║  Practice using them in your projects to truly master them!  ║");
console.log("║                                                               ║");
console.log("╚═══════════════════════════════════════════════════════════════╝");
console.log("");
