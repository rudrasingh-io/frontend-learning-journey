// ============================================
// JAVASCRIPT ARRAY CALLBACKS
// forEach(), map(), filter(), reduce()
// Interactive Examples and Demonstrations
// ============================================

console.log('🔄 Array Callback Methods Guide Loaded!');
console.log('✓ Click demo buttons to see array methods in action!');
console.log('=====================================');

// ============================================
// SECTION 1: forEach() DEMONSTRATIONS
// ============================================

function demoForEachBasic() {
    const output = document.getElementById('output1');
    output.innerHTML = '';
    
    const fruits = ['🍎 Apple', '🍌 Banana', '🍊 Orange', '🍇 Grapes', '🍓 Strawberry'];
    
    output.innerHTML += `<div class="output-line">📋 Original Array: [${fruits.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">🔄 forEach() - Printing each element:</div>`;
    
    fruits.forEach(function(fruit) {
        output.innerHTML += `<div class="output-line">  → ${fruit}</div>`;
    });
    
    console.log('forEach Basic Demo:', fruits);
}

function demoForEachWithIndex() {
    const output = document.getElementById('output1');
    output.innerHTML = '';
    
    const colors = ['Red', 'Green', 'Blue', 'Yellow', 'Purple'];
    
    output.innerHTML += `<div class="output-line">🎨 Colors Array</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">🔄 forEach() with index parameter:</div>`;
    
    colors.forEach((color, index) => {
        output.innerHTML += `<div class="output-line">  [${index}]: ${color}</div>`;
    });
    
    console.log('forEach with Index:', colors);
}

function demoForEachSum() {
    const output = document.getElementById('output1');
    output.innerHTML = '';
    
    const numbers = [10, 20, 30, 40, 50];
    let sum = 0;
    
    output.innerHTML += `<div class="output-line">🔢 Numbers: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">🔄 Using forEach() to calculate sum:</div>`;
    
    numbers.forEach((num, index) => {
        sum += num;
        output.innerHTML += `<div class="output-line">  Step ${index + 1}: ${num} → Running Sum: ${sum}</div>`;
    });
    
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">✅ Final Sum: ${sum}</div>`;
    
    console.log('forEach Sum:', sum);
}

function demoForEachObjects() {
    const output = document.getElementById('output1');
    output.innerHTML = '';
    
    const users = [
        { name: 'Alice', age: 25, city: 'New York' },
        { name: 'Bob', age: 30, city: 'London' },
        { name: 'Charlie', age: 28, city: 'Tokyo' }
    ];
    
    output.innerHTML += `<div class="output-line">👥 User Database</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">🔄 forEach() iterating through objects:</div>`;
    
    users.forEach((user, index) => {
        output.innerHTML += `<div class="output-line">  User ${index + 1}: ${user.name}, Age: ${user.age}, City: ${user.city}</div>`;
    });
    
    console.log('forEach Objects:', users);
}

// ============================================
// SECTION 2: map() DEMONSTRATIONS
// ============================================

function demoMapBasic() {
    const output = document.getElementById('output2');
    output.innerHTML = '';
    
    const numbers = [1, 2, 3, 4, 5];
    
    output.innerHTML += `<div class="output-line">📊 Original: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const doubled = numbers.map(num => num * 2);
    output.innerHTML += `<div class="output-line">🗺️ map(num => num * 2)</div>`;
    output.innerHTML += `<div class="output-line">✅ Result: [${doubled.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const squared = numbers.map(num => num ** 2);
    output.innerHTML += `<div class="output-line">🗺️ map(num => num ** 2)</div>`;
    output.innerHTML += `<div class="output-line">✅ Result: [${squared.join(', ')}]</div>`;
    
    console.log('map Basic:', {original: numbers, doubled, squared});
}

function demoMapTransform() {
    const output = document.getElementById('output2');
    output.innerHTML = '';
    
    const fruits = ['apple', 'banana', 'orange'];
    
    output.innerHTML += `<div class="output-line">🍎 Original: [${fruits.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const uppercase = fruits.map(fruit => fruit.toUpperCase());
    output.innerHTML += `<div class="output-line">🗺️ toUpperCase(): [${uppercase.join(', ')}]</div>`;
    
    const lengths = fruits.map(fruit => fruit.length);
    output.innerHTML += `<div class="output-line">🗺️ Get lengths: [${lengths.join(', ')}]</div>`;
    
    const withEmoji = fruits.map(fruit => `🍇 ${fruit}`);
    output.innerHTML += `<div class="output-line">🗺️ Add emoji: [${withEmoji.join(', ')}]</div>`;
    
    console.log('map Transform:', {uppercase, lengths, withEmoji});
}

function demoMapObjects() {
    const output = document.getElementById('output2');
    output.innerHTML = '';
    
    const users = [
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 30 },
        { name: 'Charlie', age: 28 }
    ];
    
    output.innerHTML += `<div class="output-line">👥 User Objects:</div>`;
    users.forEach(u => {
        output.innerHTML += `<div class="output-line">  ${u.name} (${u.age} years)</div>`;
    });
    output.innerHTML += `<div class="output-line"></div>`;
    
    const names = users.map(user => user.name);
    output.innerHTML += `<div class="output-line">🗺️ Extract names: [${names.join(', ')}]</div>`;
    
    const ages = users.map(user => user.age);
    output.innerHTML += `<div class="output-line">🗺️ Extract ages: [${ages.join(', ')}]</div>`;
    
    const descriptions = users.map(user => `${user.name} is ${user.age}`);
    output.innerHTML += `<div class="output-line">🗺️ Create descriptions:</div>`;
    descriptions.forEach(desc => {
        output.innerHTML += `<div class="output-line">  → ${desc}</div>`;
    });
    
    console.log('map Objects:', {names, ages, descriptions});
}

function demoMapChaining() {
    const output = document.getElementById('output2');
    output.innerHTML = '';
    
    const prices = [10.5, 20.75, 30.25, 15.80];
    
    output.innerHTML += `<div class="output-line">💰 Original Prices: $[${prices.join(', $')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const withTax = prices.map(price => price * 1.1);
    output.innerHTML += `<div class="output-line">🗺️ Add 10% tax: $[${withTax.map(p => p.toFixed(2)).join(', $')}]</div>`;
    
    const rounded = withTax.map(price => Math.round(price));
    output.innerHTML += `<div class="output-line">🗺️ Round to nearest dollar: $[${rounded.join(', $')}]</div>`;
    
    console.log('map Chaining:', {original: prices, withTax, rounded});
}

// ============================================
// SECTION 3: filter() DEMONSTRATIONS
// ============================================

function demoFilterBasic() {
    const output = document.getElementById('output3');
    output.innerHTML = '';
    
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    
    output.innerHTML += `<div class="output-line">🔢 Original: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const evens = numbers.filter(num => num % 2 === 0);
    output.innerHTML += `<div class="output-line">🔍 Even numbers: [${evens.join(', ')}]</div>`;
    
    const odds = numbers.filter(num => num % 2 !== 0);
    output.innerHTML += `<div class="output-line">🔍 Odd numbers: [${odds.join(', ')}]</div>`;
    
    const greaterThanFive = numbers.filter(num => num > 5);
    output.innerHTML += `<div class="output-line">🔍 Greater than 5: [${greaterThanFive.join(', ')}]</div>`;
    
    console.log('filter Basic:', {evens, odds, greaterThanFive});
}

function demoFilterConditions() {
    const output = document.getElementById('output3');
    output.innerHTML = '';
    
    const words = ['cat', 'elephant', 'dog', 'butterfly', 'ant', 'hippopotamus'];
    
    output.innerHTML += `<div class="output-line">📝 Words: [${words.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const longWords = words.filter(word => word.length > 5);
    output.innerHTML += `<div class="output-line">🔍 Length > 5: [${longWords.join(', ')}]</div>`;
    
    const shortWords = words.filter(word => word.length <= 3);
    output.innerHTML += `<div class="output-line">🔍 Length ≤ 3: [${shortWords.join(', ')}]</div>`;
    
    const startsWithE = words.filter(word => word.startsWith('e'));
    output.innerHTML += `<div class="output-line">🔍 Starts with 'e': [${startsWithE.join(', ')}]</div>`;
    
    console.log('filter Conditions:', {longWords, shortWords, startsWithE});
}

function demoFilterObjects() {
    const output = document.getElementById('output3');
    output.innerHTML = '';
    
    const products = [
        { name: 'Laptop', price: 1000, inStock: true },
        { name: 'Phone', price: 500, inStock: false },
        { name: 'Tablet', price: 300, inStock: true },
        { name: 'Monitor', price: 200, inStock: true },
        { name: 'Keyboard', price: 50, inStock: false }
    ];
    
    output.innerHTML += `<div class="output-line">🛍️ Products Database</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const inStock = products.filter(p => p.inStock);
    output.innerHTML += `<div class="output-line">🔍 In Stock Items (${inStock.length}):</div>`;
    inStock.forEach(p => {
        output.innerHTML += `<div class="output-line">  → ${p.name} - $${p.price}</div>`;
    });
    
    output.innerHTML += `<div class="output-line"></div>`;
    
    const expensive = products.filter(p => p.price > 300);
    output.innerHTML += `<div class="output-line">🔍 Expensive Items ($300+) (${expensive.length}):</div>`;
    expensive.forEach(p => {
        output.innerHTML += `<div class="output-line">  → ${p.name} - $${p.price}</div>`;
    });
    
    console.log('filter Objects:', {inStock, expensive});
}

function demoFilterRemoveDuplicates() {
    const output = document.getElementById('output3');
    output.innerHTML = '';
    
    const numbers = [1, 2, 2, 3, 4, 4, 5, 5, 5, 6];
    
    output.innerHTML += `<div class="output-line">🔢 With Duplicates: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const unique = numbers.filter((num, index, array) => {
        return array.indexOf(num) === index;
    });
    
    output.innerHTML += `<div class="output-line">🔍 filter() to remove duplicates:</div>`;
    output.innerHTML += `<div class="output-line">✅ Unique Values: [${unique.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">💡 How it works: Keep only first occurrence of each value</div>`;
    
    console.log('filter Remove Duplicates:', {original: numbers, unique});
}

// ============================================
// SECTION 4: reduce() DEMONSTRATIONS
// ============================================

function demoReduceSum() {
    const output = document.getElementById('output4');
    output.innerHTML = '';
    
    const numbers = [5, 10, 15, 20, 25];
    
    output.innerHTML += `<div class="output-line">🔢 Numbers: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">📊 reduce() - Step by step:</div>`;
    
    const sum = numbers.reduce((accumulator, current, index) => {
        const newSum = accumulator + current;
        output.innerHTML += `<div class="output-line">  Step ${index + 1}: ${accumulator} + ${current} = ${newSum}</div>`;
        return newSum;
    }, 0);
    
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">✅ Final Sum: ${sum}</div>`;
    
    console.log('reduce Sum:', sum);
}

function demoReduceProduct() {
    const output = document.getElementById('output4');
    output.innerHTML = '';
    
    const numbers = [2, 3, 4, 5];
    
    output.innerHTML += `<div class="output-line">🔢 Numbers: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">📊 reduce() - Calculate Product:</div>`;
    
    const product = numbers.reduce((acc, curr, index) => {
        const newProduct = acc * curr;
        output.innerHTML += `<div class="output-line">  Step ${index + 1}: ${acc} × ${curr} = ${newProduct}</div>`;
        return newProduct;
    }, 1);
    
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">✅ Final Product: ${product}</div>`;
    
    const max = numbers.reduce((max, curr) => curr > max ? curr : max);
    output.innerHTML += `<div class="output-line">✅ Maximum Value: ${max}</div>`;
    
    const min = numbers.reduce((min, curr) => curr < min ? curr : min);
    output.innerHTML += `<div class="output-line">✅ Minimum Value: ${min}</div>`;
    
    console.log('reduce Product:', {product, max, min});
}

function demoReduceGrouping() {
    const output = document.getElementById('output4');
    output.innerHTML = '';
    
    const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple', 'grape'];
    
    output.innerHTML += `<div class="output-line">🍎 Fruits: [${fruits.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">📊 reduce() - Count occurrences:</div>`;
    
    const count = fruits.reduce((acc, fruit) => {
        acc[fruit] = (acc[fruit] || 0) + 1;
        return acc;
    }, {});
    
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">✅ Count Object:</div>`;
    for (let fruit in count) {
        output.innerHTML += `<div class="output-line">  ${fruit}: ${count[fruit]}</div>`;
    }
    
    console.log('reduce Grouping:', count);
}

function demoReduceFlatten() {
    const output = document.getElementById('output4');
    output.innerHTML = '';
    
    const nested = [[1, 2], [3, 4], [5, 6]];
    
    output.innerHTML += `<div class="output-line">📦 Nested Array: [[1, 2], [3, 4], [5, 6]]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">📊 reduce() - Flatten array:</div>`;
    
    const flattened = nested.reduce((acc, current, index) => {
        output.innerHTML += `<div class="output-line">  Step ${index + 1}: [${acc.join(', ')}] + [${current.join(', ')}]</div>`;
        return acc.concat(current);
    }, []);
    
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">✅ Flattened: [${flattened.join(', ')}]</div>`;
    
    console.log('reduce Flatten:', flattened);
}

// ============================================
// SECTION 5: CHAINING DEMONSTRATIONS
// ============================================

function demoChainingBasic() {
    const output = document.getElementById('output5');
    output.innerHTML = '';
    
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    
    output.innerHTML += `<div class="output-line">🔢 Original: [${numbers.join(', ')}]</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">⛓️ Chaining: filter → map → reduce</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    output.innerHTML += `<div class="output-line">Step 1: filter(even numbers)</div>`;
    const evens = numbers.filter(n => n % 2 === 0);
    output.innerHTML += `<div class="output-line">  Result: [${evens.join(', ')}]</div>`;
    
    output.innerHTML += `<div class="output-line">Step 2: map(multiply by 2)</div>`;
    const doubled = evens.map(n => n * 2);
    output.innerHTML += `<div class="output-line">  Result: [${doubled.join(', ')}]</div>`;
    
    output.innerHTML += `<div class="output-line">Step 3: reduce(sum all)</div>`;
    const sum = doubled.reduce((acc, n) => acc + n, 0);
    output.innerHTML += `<div class="output-line">  Result: ${sum}</div>`;
    
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">✅ One-Liner Result: ${numbers.filter(n => n % 2 === 0).map(n => n * 2).reduce((acc, n) => acc + n, 0)}</div>`;
    
    console.log('Chaining Basic:', {evens, doubled, sum});
}

function demoChainingComplex() {
    const output = document.getElementById('output5');
    output.innerHTML = '';
    
    const students = [
        { name: 'Alice', grade: 85, passed: true },
        { name: 'Bob', grade: 45, passed: false },
        { name: 'Charlie', grade: 92, passed: true },
        { name: 'David', grade: 58, passed: false },
        { name: 'Eve', grade: 78, passed: true }
    ];
    
    output.innerHTML += `<div class="output-line">👨‍🎓 Student Records (${students.length} students)</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const avgPassingGrade = students
        .filter(s => s.passed)
        .map(s => s.grade)
        .reduce((sum, grade) => sum + grade, 0) / students.filter(s => s.passed).length;
    
    output.innerHTML += `<div class="output-line">⛓️ Chain: filter(passed) → map(grades) → reduce(average)</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const passed = students.filter(s => s.passed);
    output.innerHTML += `<div class="output-line">📝 Passing Students: ${passed.map(s => s.name).join(', ')}</div>`;
    output.innerHTML += `<div class="output-line">✅ Average Grade: ${avgPassingGrade.toFixed(2)}</div>`;
    
    console.log('Chaining Complex:', avgPassingGrade);
}

function demoChainingRealWorld() {
    const output = document.getElementById('output5');
    output.innerHTML = '';
    
    const orders = [
        { id: 1, items: ['Laptop', 'Mouse'], total: 1025, status: 'delivered' },
        { id: 2, items: ['Phone'], total: 500, status: 'pending' },
        { id: 3, items: ['Tablet', 'Case'], total: 350, status: 'delivered' },
        { id: 4, items: ['Monitor'], total: 200, status: 'delivered' },
        { id: 5, items: ['Keyboard'], total: 75, status: 'cancelled' }
    ];
    
    output.innerHTML += `<div class="output-line">📦 Order Management System</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    const deliveredRevenue = orders
        .filter(order => order.status === 'delivered')
        .map(order => order.total)
        .reduce((sum, total) => sum + total, 0);
    
    output.innerHTML += `<div class="output-line">⛓️ Calculate delivered revenue:</div>`;
    output.innerHTML += `<div class="output-line">  1. filter(status === 'delivered')</div>`;
    output.innerHTML += `<div class="output-line">  2. map(extract total)</div>`;
    output.innerHTML += `<div class="output-line">  3. reduce(sum all)</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">💰 Total Delivered Revenue: $${deliveredRevenue}</div>`;
    
    const deliveredOrders = orders.filter(o => o.status === 'delivered');
    output.innerHTML += `<div class="output-line">📊 Delivered Orders: ${deliveredOrders.length}/${orders.length}</div>`;
    
    console.log('Chaining Real-World:', deliveredRevenue);
}

// ============================================
// SECTION 6: REAL-WORLD APPLICATION DEMOS
// ============================================

function demoShoppingCart() {
    const output = document.getElementById('output6');
    output.innerHTML = '';
    
    const cart = [
        { id: 1, name: 'Laptop', price: 1000, quantity: 1, inStock: true },
        { id: 2, name: 'Mouse', price: 25, quantity: 2, inStock: true },
        { id: 3, name: 'Keyboard', price: 75, quantity: 1, inStock: false },
        { id: 4, name: 'Monitor', price: 300, quantity: 1, inStock: true },
        { id: 5, name: 'Headphones', price: 150, quantity: 1, inStock: true }
    ];
    
    output.innerHTML += `<div class="output-line">🛒 Shopping Cart Application</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Total items
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    output.innerHTML += `<div class="output-line">📦 Total Items: ${totalItems}</div>`;
    
    // Available items
    const available = cart.filter(item => item.inStock);
    output.innerHTML += `<div class="output-line">✅ Available Products: ${available.length}/${cart.length}</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Calculate subtotal for in-stock items
    const subtotal = cart
        .filter(item => item.inStock)
        .map(item => item.price * item.quantity)
        .reduce((sum, price) => sum + price, 0);
    
    output.innerHTML += `<div class="output-line">💰 Subtotal (in-stock items): $${subtotal}</div>`;
    
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    
    output.innerHTML += `<div class="output-line">📊 Tax (10%): $${tax.toFixed(2)}</div>`;
    output.innerHTML += `<div class="output-line">💵 Total: $${total.toFixed(2)}</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    output.innerHTML += `<div class="output-line">📝 Cart Details:</div>`;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        const status = item.inStock ? '✅' : '❌';
        output.innerHTML += `<div class="output-line">  ${status} ${item.name} x${item.quantity} = $${itemTotal}</div>`;
    });
    
    console.log('Shopping Cart:', {totalItems, subtotal, tax, total});
}

function demoStudentGrades() {
    const output = document.getElementById('output6');
    output.innerHTML = '';
    
    const students = [
        { name: 'Alice', scores: [85, 90, 88, 92] },
        { name: 'Bob', scores: [70, 65, 72, 68] },
        { name: 'Charlie', scores: [95, 98, 94, 96] },
        { name: 'David', scores: [60, 62, 58, 64] },
        { name: 'Eve', scores: [88, 86, 90, 87] }
    ];
    
    output.innerHTML += `<div class="output-line">📚 Student Grade Analysis</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Calculate averages using map and reduce
    const averages = students.map(student => {
        const avg = student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length;
        return { name: student.name, average: avg };
    });
    
    output.innerHTML += `<div class="output-line">📊 Student Averages:</div>`;
    averages.forEach(s => {
        output.innerHTML += `<div class="output-line">  ${s.name}: ${s.average.toFixed(2)}</div>`;
    });
    
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Find students passing (avg >= 75)
    const passing = averages.filter(s => s.average >= 75);
    output.innerHTML += `<div class="output-line">✅ Passing Students (avg ≥ 75): ${passing.length}/${students.length}</div>`;
    passing.forEach(s => {
        output.innerHTML += `<div class="output-line">  → ${s.name}: ${s.average.toFixed(2)}</div>`;
    });
    
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Class average
    const classAverage = averages.reduce((sum, s) => sum + s.average, 0) / averages.length;
    output.innerHTML += `<div class="output-line">🎓 Class Average: ${classAverage.toFixed(2)}</div>`;
    
    console.log('Student Grades:', {averages, passing, classAverage});
}

function demoDataAnalysis() {
    const output = document.getElementById('output6');
    output.innerHTML = '';
    
    const salesData = [
        { month: 'Jan', sales: 12000, expenses: 8000 },
        { month: 'Feb', sales: 15000, expenses: 9000 },
        { month: 'Mar', sales: 18000, expenses: 10000 },
        { month: 'Apr', sales: 14000, expenses: 8500 },
        { month: 'May', sales: 20000, expenses: 11000 },
        { month: 'Jun', sales: 22000, expenses: 12000 }
    ];
    
    output.innerHTML += `<div class="output-line">📈 Sales Data Analysis (6 months)</div>`;
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Calculate profit for each month
    const profits = salesData.map(data => ({
        month: data.month,
        profit: data.sales - data.expenses
    }));
    
    output.innerHTML += `<div class="output-line">💰 Monthly Profits:</div>`;
    profits.forEach(p => {
        output.innerHTML += `<div class="output-line">  ${p.month}: $${p.profit.toLocaleString()}</div>`;
    });
    
    output.innerHTML += `<div class="output-line"></div>`;
    
    // Total sales and expenses
    const totalSales = salesData.reduce((sum, d) => sum + d.sales, 0);
    const totalExpenses = salesData.reduce((sum, d) => sum + d.expenses, 0);
    const totalProfit = totalSales - totalExpenses;
    
    output.innerHTML += `<div class="output-line">📊 6-Month Summary:</div>`;
    output.innerHTML += `<div class="output-line">  Total Sales: $${totalSales.toLocaleString()}</div>`;
    output.innerHTML += `<div class="output-line">  Total Expenses: $${totalExpenses.toLocaleString()}</div>`;
    output.innerHTML += `<div class="output-line">  Total Profit: $${totalProfit.toLocaleString()}</div>`;
    
    // Best month
    const bestMonth = profits.reduce((best, current) => 
        current.profit > best.profit ? current : best
    );
    output.innerHTML += `<div class="output-line"></div>`;
    output.innerHTML += `<div class="output-line">🏆 Best Month: ${bestMonth.month} ($${bestMonth.profit.toLocaleString()} profit)</div>`;
    
    console.log('Data Analysis:', {totalSales, totalExpenses, totalProfit, bestMonth});
}

// ============================================
// CONSOLE LOGGING
// ============================================

console.log('=====================================');
console.log('✓ forEach() examples loaded');
console.log('✓ map() examples loaded');
console.log('✓ filter() examples loaded');
console.log('✓ reduce() examples loaded');
console.log('✓ Chaining examples loaded');
console.log('✓ Real-world examples loaded');
console.log('=====================================');
console.log('🎯 Click any demo button to see examples!');
