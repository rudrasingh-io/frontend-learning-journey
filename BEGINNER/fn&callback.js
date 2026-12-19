// ============================================
// JAVASCRIPT FUNCTIONS & CALLBACKS
// Interactive Examples and Demonstrations
// ============================================

console.log('📚 Functions & Callbacks Guide Loaded!');
console.log('✓ Click the demo buttons to see functions and callbacks in action!');

// ============================================
// SECTION 1: BASIC FUNCTION DEMONSTRATIONS
// ============================================

function demoBasicFunction() {
    const output = document.getElementById('output1');
    output.innerHTML = '';
    
    function greet() {
        return "Hello, World!";
    }
    
    const result = greet();
    output.innerHTML += `<div class="output-line">🎯 ${result}</div>`;
    console.log('Basic Function:', result);
}

function demoParameterFunction() {
    const output = document.getElementById('output1');
    output.innerHTML = '';
    
    function greetUser(name, age) {
        return `Hello, ${name}! You are ${age} years old.`;
    }
    
    const result1 = greetUser("Alice", 25);
    const result2 = greetUser("Bob", 30);
    
    output.innerHTML += `<div class="output-line">👤 ${result1}</div>`;
    output.innerHTML += `<div class="output-line">👤 ${result2}</div>`;
    
    console.log('Function with Parameters:', result1, result2);
}

function demoReturnFunction() {
    const output = document.getElementById('output1');
    output.innerHTML = '';
    
    function add(a, b) {
        return a + b;
    }
    
    function multiply(x, y) {
        return x * y;
    }
    
    const sum = add(5, 3);
    const product = multiply(4, 7);
    const combined = add(multiply(2, 3), 10);
    
    output.innerHTML += `<div class="output-line">➕ add(5, 3) = ${sum}</div>`;
    output.innerHTML += `<div class="output-line">✖️ multiply(4, 7) = ${product}</div>`;
    output.innerHTML += `<div class="output-line">🔢 add(multiply(2, 3), 10) = ${combined}</div>`;
    
    console.log('Function with Return:', {sum, product, combined});
}

// ============================================
// SECTION 2: FUNCTION TYPES DEMONSTRATIONS
// ============================================

function demoFunctionDeclaration() {
    const output = document.getElementById('output2');
    output.innerHTML = '';
    
    // Function Declaration
    function calculateSquare(num) {
        return num * num;
    }
    
    const result = calculateSquare(5);
    output.innerHTML += `<div class="output-line">📐 Function Declaration: calculateSquare(5) = ${result}</div>`;
    output.innerHTML += `<div class="output-line">✅ Can be called before declaration (hoisted)</div>`;
    
    console.log('Function Declaration:', result);
}

function demoFunctionExpression() {
    const output = document.getElementById('output2');
    output.innerHTML = '';
    
    // Function Expression
    const calculateCube = function(num) {
        return num * num * num;
    };
    
    const result = calculateCube(3);
    output.innerHTML += `<div class="output-line">📦 Function Expression: calculateCube(3) = ${result}</div>`;
    output.innerHTML += `<div class="output-line">⚠️ Cannot be called before initialization</div>`;
    
    console.log('Function Expression:', result);
}

function demoArrowFunction() {
    const output = document.getElementById('output2');
    output.innerHTML = '';
    
    // Arrow Function
    const calculatePower = (base, exponent) => base ** exponent;
    
    // Arrow Function with multiple statements
    const greetWithTime = (name) => {
        const hour = new Date().getHours();
        const timeOfDay = hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
        return `Good ${timeOfDay}, ${name}!`;
    };
    
    const power = calculatePower(2, 8);
    const greeting = greetWithTime("Developer");
    
    output.innerHTML += `<div class="output-line">⚡ Arrow Function: 2^8 = ${power}</div>`;
    output.innerHTML += `<div class="output-line">👋 ${greeting}</div>`;
    output.innerHTML += `<div class="output-line">✨ Concise syntax, implicit return for single expressions</div>`;
    
    console.log('Arrow Function:', {power, greeting});
}

// ============================================
// SECTION 3: CALLBACK DEMONSTRATIONS
// ============================================

function demoSimpleCallback() {
    const output = document.getElementById('output3');
    output.innerHTML = '';
    
    // Function that accepts a callback
    function processUserInput(callback) {
        const name = "John Doe";
        const age = 28;
        callback(name, age);
    }
    
    // Callback function
    function displayUser(name, age) {
        output.innerHTML += `<div class="output-line">👤 User: ${name}, Age: ${age}</div>`;
    }
    
    output.innerHTML += `<div class="output-line">🔄 Calling processUserInput with displayUser callback...</div>`;
    processUserInput(displayUser);
    output.innerHTML += `<div class="output-line">✅ Callback executed successfully!</div>`;
    
    console.log('Simple Callback executed');
}

function demoAnonymousCallback() {
    const output = document.getElementById('output3');
    output.innerHTML = '';
    
    function executeOperation(a, b, operation) {
        const result = operation(a, b);
        return result;
    }
    
    output.innerHTML += `<div class="output-line">🔢 Using anonymous callback functions...</div>`;
    
    // Anonymous callback - addition
    const sum = executeOperation(10, 5, function(x, y) {
        return x + y;
    });
    output.innerHTML += `<div class="output-line">➕ Addition: 10 + 5 = ${sum}</div>`;
    
    // Anonymous arrow function callback - multiplication
    const product = executeOperation(10, 5, (x, y) => x * y);
    output.innerHTML += `<div class="output-line">✖️ Multiplication: 10 × 5 = ${product}</div>`;
    
    // Anonymous callback - custom operation
    const custom = executeOperation(10, 5, (x, y) => (x + y) * 2);
    output.innerHTML += `<div class="output-line">🎯 Custom: (10 + 5) × 2 = ${custom}</div>`;
    
    console.log('Anonymous Callbacks:', {sum, product, custom});
}

// ============================================
// SECTION 4: PRACTICAL CALLBACK EXAMPLES
// ============================================

function demoArrayCallback() {
    const output = document.getElementById('output4');
    output.innerHTML = '';
    
    const numbers = [1, 2, 3, 4, 5];
    
    output.innerHTML += `<div class="output-line">📊 Original Array: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // forEach callback
    output.innerHTML += `<div class="output-line">🔄 forEach - Logging each number doubled:</div>`;
    numbers.forEach((num, index) => {
        output.innerHTML += `<div class="output-line">  [${index}]: ${num} × 2 = ${num * 2}</div>`;
    });
    
    output.innerHTML += `<div class="output-line"></div>`;
    
    // map callback
    const doubled = numbers.map(num => num * 2);
    output.innerHTML += `<div class="output-line">🗺️ map - New array with doubled values: [${doubled.join(', ')}]</div>`;
    
    // filter callback
    const evens = numbers.filter(num => num % 2 === 0);
    output.innerHTML += `<div class="output-line">🔍 filter - Even numbers only: [${evens.join(', ')}]</div>`;
    
    // reduce callback
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    output.innerHTML += `<div class="output-line">➕ reduce - Sum of all numbers: ${sum}</div>`;
    
    console.log('Array Callbacks:', {doubled, evens, sum});
}

function demoCalculatorCallback() {
    const output = document.getElementById('output4');
    output.innerHTML = '';
    
    function calculate(a, b, operation) {
        return operation(a, b);
    }
    
    const num1 = 12;
    const num2 = 4;
    
    output.innerHTML += `<div class="output-line">🧮 Calculator with Callback Operations</div>`;
    output.innerHTML += `<div class="output-line">Numbers: ${num1} and ${num2}</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const addition = calculate(num1, num2, (x, y) => x + y);
    output.innerHTML += `<div class="output-line">➕ Addition: ${num1} + ${num2} = ${addition}</div>`;
    
    const subtraction = calculate(num1, num2, (x, y) => x - y);
    output.innerHTML += `<div class="output-line">➖ Subtraction: ${num1} - ${num2} = ${subtraction}</div>`;
    
    const multiplication = calculate(num1, num2, (x, y) => x * y);
    output.innerHTML += `<div class="output-line">✖️ Multiplication: ${num1} × ${num2} = ${multiplication}</div>`;
    
    const division = calculate(num1, num2, (x, y) => x / y);
    output.innerHTML += `<div class="output-line">➗ Division: ${num1} ÷ ${num2} = ${division}</div>`;
    
    console.log('Calculator Callbacks:', {addition, subtraction, multiplication, division});
}

function demoAsyncCallback() {
    const output = document.getElementById('output4');
    output.innerHTML = '';
    
    output.innerHTML += `<div class="output-line">⏳ Starting asynchronous operation...</div>`;
    output.innerHTML += `<div class="output-line">⏰ Waiting 2 seconds...</div>`;
    
    console.log('Async callback started - waiting 2 seconds...');
    
    setTimeout(function() {
        output.innerHTML += `<div class="output-line">✅ Callback executed after 2 seconds!</div>`;
        output.innerHTML += `<div class="output-line">🎉 Asynchronous operation completed!</div>`;
        console.log('Async callback completed!');
    }, 2000);
}

// ============================================
// SECTION 5: CALLBACK PATTERNS
// ============================================

function demoSyncCallback() {
    const output = document.getElementById('output5');
    output.innerHTML = '';
    
    function processArray(arr, callback) {
        output.innerHTML += `<div class="output-line">🔄 Processing array synchronously...</div>`;
        for (let i = 0; i < arr.length; i++) {
            callback(arr[i], i);
        }
        output.innerHTML += `<div class="output-line">✅ All items processed!</div>`;
    }
    
    const fruits = ['🍎 Apple', '🍌 Banana', '🍊 Orange'];
    
    processArray(fruits, (item, index) => {
        output.innerHTML += `<div class="output-line">  [${index}]: ${item}</div>`;
    });
    
    console.log('Synchronous callback pattern executed');
}

function demoAsyncPattern() {
    const output = document.getElementById('output5');
    output.innerHTML = '';
    
    function fetchUserData(userId, callback) {
        output.innerHTML += `<div class="output-line">📡 Fetching data for user ${userId}...</div>`;
        
        setTimeout(() => {
            const userData = {
                id: userId,
                name: 'Alice Johnson',
                email: 'alice@example.com',
                role: 'Developer'
            };
            callback(userData);
        }, 1500);
    }
    
    output.innerHTML += `<div class="output-line">⏳ Asynchronous request initiated...</div>`;
    
    fetchUserData(101, (data) => {
        output.innerHTML += `<div class="output-line">✅ Data received!</div>`;
        output.innerHTML += `<div class="output-line">👤 Name: ${data.name}</div>`;
        output.innerHTML += `<div class="output-line">📧 Email: ${data.email}</div>`;
        output.innerHTML += `<div class="output-line">💼 Role: ${data.role}</div>`;
        console.log('Async callback received data:', data);
    });
    
    output.innerHTML += `<div class="output-line">⚡ Code continues executing while waiting...</div>`;
}

function demoErrorCallback() {
    const output = document.getElementById('output5');
    output.innerHTML = '';
    
    function divide(a, b, callback) {
        if (b === 0) {
            callback(new Error('❌ Cannot divide by zero!'), null);
        } else {
            callback(null, a / b);
        }
    }
    
    output.innerHTML += `<div class="output-line">🧮 Error-First Callback Pattern (Node.js style)</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Successful operation
    output.innerHTML += `<div class="output-line">Test 1: divide(10, 2)</div>`;
    divide(10, 2, (error, result) => {
        if (error) {
            output.innerHTML += `<div class="output-line" style="color: #f44336;">${error.message}</div>`;
        } else {
            output.innerHTML += `<div class="output-line">✅ Result: ${result}</div>`;
        }
    });
    
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Error case
    output.innerHTML += `<div class="output-line">Test 2: divide(10, 0)</div>`;
    divide(10, 0, (error, result) => {
        if (error) {
            output.innerHTML += `<div class="output-line" style="color: #f44336;">${error.message}</div>`;
        } else {
            output.innerHTML += `<div class="output-line">✅ Result: ${result}</div>`;
        }
    });
    
    console.log('Error-first callback pattern demonstrated');
}

// ============================================
// SECTION 6: REAL-WORLD EXAMPLES
// ============================================

function demoDataPipeline() {
    const output = document.getElementById('output6');
    output.innerHTML = '';
    
    function processData(data, cleanCallback, transformCallback, displayCallback) {
        output.innerHTML += `<div class="output-line">🔄 Data Processing Pipeline</div>`;
        output.innerHTML += `<div class="output-line"></div>`;
        
        output.innerHTML += `<div class="output-line">📥 Raw Data: ${data}</div>`;
        
        const cleaned = cleanCallback(data);
        output.innerHTML += `<div class="output-line">🧹 After cleaning: ${cleaned}</div>`;
        
        const transformed = transformCallback(cleaned);
        output.innerHTML += `<div class="output-line">🔄 After transformation: ${transformed}</div>`;
        
        displayCallback(transformed);
    }
    
    const rawData = "  HELLO world  ";
    
    processData(
        rawData,
        (data) => data.trim(),                    // Clean: remove whitespace
        (data) => data.toLowerCase(),             // Transform: to lowercase
        (data) => output.innerHTML += `<div class="output-line">✅ Final Result: "${data}"</div>`  // Display
    );
    
    console.log('Data pipeline executed');
}

function demoEventSimulation() {
    const output = document.getElementById('output6');
    output.innerHTML = '';
    
    function simulateUserActions(actions) {
        output.innerHTML += `<div class="output-line">🎮 Simulating User Events</div>`;
        output.innerHTML += `<div class="output-line"></div>`;
        
        actions.forEach((action, index) => {
            setTimeout(() => {
                action.callback(action.data);
            }, index * 1000);
        });
    }
    
    const userActions = [
        {
            data: { x: 150, y: 200 },
            callback: (pos) => {
                output.innerHTML += `<div class="output-line">🖱️ Mouse clicked at (${pos.x}, ${pos.y})</div>`;
            }
        },
        {
            data: { key: 'Enter' },
            callback: (key) => {
                output.innerHTML += `<div class="output-line">⌨️ Key pressed: ${key.key}</div>`;
            }
        },
        {
            data: { scrollY: 500 },
            callback: (scroll) => {
                output.innerHTML += `<div class="output-line">📜 Page scrolled to: ${scroll.scrollY}px</div>`;
            }
        }
    ];
    
    output.innerHTML += `<div class="output-line">⏳ Events will trigger over 3 seconds...</div>`;
    simulateUserActions(userActions);
    
    console.log('Event simulation started');
}

function demoApiSimulation() {
    const output = document.getElementById('output6');
    output.innerHTML = '';
    
    function fetchAPI(endpoint, successCallback, errorCallback) {
        output.innerHTML += `<div class="output-line">📡 Simulating API Request</div>`;
        output.innerHTML += `<div class="output-line">🌐 Endpoint: ${endpoint}</div>`;
        output.innerHTML += `<div class="output-line">⏳ Loading...</div>`;
        
        setTimeout(() => {
            const success = Math.random() > 0.3; // 70% success rate
            
            if (success) {
                const data = {
                    status: 200,
                    message: 'Success',
                    data: {
                        users: 150,
                        posts: 1250,
                        comments: 3400
                    }
                };
                successCallback(data);
            } else {
                errorCallback(new Error('Network error: Failed to fetch data'));
            }
        }, 1500);
    }
    
    fetchAPI(
        '/api/stats',
        (response) => {
            output.innerHTML += `<div class="output-line">✅ Status: ${response.status} ${response.message}</div>`;
            output.innerHTML += `<div class="output-line">📊 Users: ${response.data.users}</div>`;
            output.innerHTML += `<div class="output-line">📝 Posts: ${response.data.posts}</div>`;
            output.innerHTML += `<div class="output-line">💬 Comments: ${response.data.comments}</div>`;
            console.log('API success:', response);
        },
        (error) => {
            output.innerHTML += `<div class="output-line" style="color: #f44336;">❌ ${error.message}</div>`;
            console.error('API error:', error);
        }
    );
}

// ============================================
// SECTION 7: BEST PRACTICES DEMONSTRATIONS
// ============================================

function demoGoodCallback() {
    const output = document.getElementById('output7');
    output.innerHTML = '';
    
    output.innerHTML += `<div class="output-line">✅ Good Callback Practice Example</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Well-structured callback with clear separation
    function fetchUserProfile(userId, onSuccess, onError) {
        setTimeout(() => {
            if (userId > 0) {
                const profile = {
                    id: userId,
                    name: 'Sarah Connor',
                    status: 'Active'
                };
                onSuccess(profile);
            } else {
                onError(new Error('Invalid user ID'));
            }
        }, 1000);
    }
    
    output.innerHTML += `<div class="output-line">🔄 Fetching user profile...</div>`;
    
    fetchUserProfile(
        42,
        (profile) => {
            output.innerHTML += `<div class="output-line">✅ Success! User: ${profile.name}</div>`;
            output.innerHTML += `<div class="output-line">📌 Status: ${profile.status}</div>`;
            output.innerHTML += `<div class="output-line"></div>`;
            output.innerHTML += `<div class="output-line">💡 Benefits:</div>`;
            output.innerHTML += `<div class="output-line">  • Clear function names</div>`;
            output.innerHTML += `<div class="output-line">  • Separate success/error handlers</div>`;
            output.innerHTML += `<div class="output-line">  • Simple and readable</div>`;
        },
        (error) => {
            output.innerHTML += `<div class="output-line" style="color: #f44336;">❌ Error: ${error.message}</div>`;
        }
    );
    
    console.log('Good callback practice demonstrated');
}

function demoCallbackHell() {
    const output = document.getElementById('output7');
    output.innerHTML = '';
    
    output.innerHTML += `<div class="output-line">⚠️ Callback Hell Example (Anti-pattern)</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Simulating nested callbacks (callback hell)
    function step1(callback) {
        setTimeout(() => {
            output.innerHTML += `<div class="output-line">1️⃣ Step 1 completed</div>`;
            callback();
        }, 500);
    }
    
    function step2(callback) {
        setTimeout(() => {
            output.innerHTML += `<div class="output-line">  2️⃣ Step 2 completed (nested)</div>`;
            callback();
        }, 500);
    }
    
    function step3(callback) {
        setTimeout(() => {
            output.innerHTML += `<div class="output-line">    3️⃣ Step 3 completed (more nested)</div>`;
            callback();
        }, 500);
    }
    
    function step4() {
        setTimeout(() => {
            output.innerHTML += `<div class="output-line">      4️⃣ Step 4 completed (deeply nested)</div>`;
            output.innerHTML += `<div class="output-line"></div>`;
            output.innerHTML += `<div class="output-line">❌ This creates "Callback Hell"!</div>`;
            output.innerHTML += `<div class="output-line">💡 Solution: Use Promises or async/await</div>`;
        }, 500);
    }
    
    // The callback hell
    step1(() => {
        step2(() => {
            step3(() => {
                step4();
            });
        });
    });
    
    console.log('Callback hell example (demonstrates anti-pattern)');
}

// ============================================
// CONSOLE LOGGING
// ============================================

console.log('=====================================');
console.log('✓ All function demonstrations loaded');
console.log('✓ All callback examples ready');
console.log('✓ Click buttons to see interactive demos');
console.log('=====================================');
