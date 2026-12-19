let z = 17;
let ageGroup2 = (z < 13) ? "Child" : (z < 20) ? "Teenager" : (z < 60) ? "Adult" : "Senior";
console.log("Age Group:", ageGroup2);
console.log("===== TERNARY OPERATOR =====");

let age1 = 18;
let canVote2 = (age1 >= 18) ? "Yes" : "No";
console.log("Can Vote:", canVote2);

let time1 = 9;
let greeting2 = (time1 < 12) ? `Good Morning 🌞` : (time1 < 18) ? `Good Afternoon 🌞` : `Good Evening 🌙`;
console.log(greeting2);

let isStudent1 = true;
let student2 = isStudent1 ? `Your are a Student` : `Your are not a Student`;
console.log(student2);

let isPurchase1= 110;
let discount2 = (isPurchase1 > 100) ? `You get 10% discount` : `No discount`;
let isDiscount2 = (isPurchase1 > 100) ? `10` : `0`;
console.log(`Your purchase is $${isPurchase1}`);
console.log(`Your discount is $${isDiscount2}`);
console.log(`Your bill is $${isPurchase1 +(isPurchase1 *(isDiscount2/100))}`);

// ===== INTERACTIVE FUNCTIONALITY =====
console.log("\n===== INTERACTIVE SECTION READY =====");
// Age Verification
let a = 17;
let ageGroup = (a < 13) ? "Child" : (a < 20) ? "Teenager" : (a < 60) ? "Adult" : "Senior";
console.log("Age Group:", ageGroup);
console.log("===== TERNARY OPERATOR =====");

let age = 18;
let canVote = (age >= 18) ? "Yes" : "No";
console.log("Can Vote:", canVote);

let time =9;
let greeting =(time< 12 ) ?`Good Morning 🌞` : (time < 18) ? `Good Afternoon 🌞` : `Good Evening 🌙`;
console.log(greeting);

let isStudent = true;
let student = isStudent ? `Your are a Student` : `Your are not a Student`;
console.log(student);

let isPurchase= 110;
let discount = (isPurchase > 100) ? `You get 10% discount` : `No discount`;
let isDiscount = (isPurchase > 100) ? `10` : `0`;
console.log(`Your purchase is $${isPurchase}`);
console.log(`Your discount is $${isDiscount}`);
console.log(`Your bill is $${isPurchase +(isPurchase *(isDiscount/100))}`);

// ===== INTERACTIVE FUNCTIONALITY =====
console.log("\n===== INTERACTIVE SECTION READY =====");

// Age Verification
const ageInput = document.getElementById('ageInput');
const checkAgeBtn = document.getElementById('checkAge');
const ageResult = document.getElementById('ageResult');

checkAgeBtn.onclick = function() {
    const userAge = parseInt(ageInput.value);
    
    if (isNaN(userAge) || ageInput.value === '') {
        ageResult.textContent = "⚠️ Please enter a valid age!";
        ageResult.style.borderColor = "#ff9800";
        return;
    }
    
    // Using ternary operator
    const ageGroup = (userAge < 0) ? "❌ Invalid Age" 
                   : (userAge < 13) ? "👶 Child" 
                   : (userAge < 20) ? "🧑 Teenager" 
                   : (userAge < 60) ? "👨 Adult" 
                   : "👴 Senior";
    
    const canVoteResult = (userAge >= 18) ? "✅ You CAN vote!" : "❌ You CANNOT vote yet";
    
    ageResult.innerHTML = `<strong>${ageGroup}</strong><br>${canVoteResult}`;
    ageResult.style.borderColor = (userAge >= 18) ? "#4caf50" : "#f44336";
    
    console.log(`Age: ${userAge} | Group: ${ageGroup} | Can Vote: ${canVoteResult}`);
};

// Time Greeting
const timeInput = document.getElementById('timeInput');
const checkTimeBtn = document.getElementById('checkTime');
const timeResult = document.getElementById('timeResult');

checkTimeBtn.onclick = function() {
    const userTime = parseInt(timeInput.value);
    
    if (isNaN(userTime) || userTime < 0 || userTime > 23) {
        timeResult.textContent = "⚠️ Please enter a valid hour (0-23)!";
        timeResult.style.borderColor = "#ff9800";
        return;
    }
    
    // Using ternary operator
    const greetingMessage = (userTime < 12) ? "🌞 Good Morning!" 
                          : (userTime < 18) ? "☀️ Good Afternoon!" 
                          : "🌙 Good Evening!";
    
    timeResult.textContent = greetingMessage;
    timeResult.style.borderColor = "#667eea";
    
    console.log(`Time: ${userTime}:00 | Greeting: ${greetingMessage}`);
};

// Purchase Discount
const purchaseInput = document.getElementById('purchaseInput');
const checkDiscountBtn = document.getElementById('checkDiscount');
const discountResult = document.getElementById('discountResult');

checkDiscountBtn.onclick = function() {
    const amount = parseFloat(purchaseInput.value);
    
    if (isNaN(amount) || amount < 0 || purchaseInput.value === '') {
        discountResult.textContent = "⚠️ Please enter a valid amount!";
        discountResult.style.borderColor = "#ff9800";
        return;
    }
    
    // Using ternary operator
    const discountPercent = (amount > 100) ? 10 : 0;
    const discountAmount = amount * (discountPercent / 100);
    const finalBill = amount - discountAmount;
    
    const message = (amount > 100) 
        ? `🎉 You get 10% discount!<br>💰 Original: $${amount.toFixed(2)}<br>💵 Discount: -$${discountAmount.toFixed(2)}<br>✅ Final: $${finalBill.toFixed(2)}`
        : `❌ No discount (Spend over $100 to get 10% off)<br>💰 Total: $${amount.toFixed(2)}`;
    
    discountResult.innerHTML = message;
    discountResult.style.borderColor = (amount > 100) ? "#4caf50" : "#667eea";
    
    console.log(`Purchase: $${amount} | Discount: ${discountPercent}% | Final: $${finalBill.toFixed(2)}`);
};

// Student Status
const studentCheckbox = document.getElementById('studentCheckbox');
const checkStudentBtn = document.getElementById('checkStudent');
const studentResult = document.getElementById('studentResult');

checkStudentBtn.onclick = function() {
    // Using ternary operator
    const status = studentCheckbox.checked 
        ? "🎓 You are a STUDENT - Enjoy your studies!" 
        : "👔 You are NOT a student - Keep learning!";
    
    studentResult.textContent = status;
    studentResult.style.borderColor = studentCheckbox.checked ? "#4caf50" : "#667eea";
    
    console.log(`Student Status: ${studentCheckbox.checked ? "Student" : "Not a Student"}`);
};

// Add Enter key support for inputs
ageInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') checkAgeBtn.click();
});

timeInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') checkTimeBtn.click();
});

purchaseInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') checkDiscountBtn.click();
});

console.log("✅ All interactive features loaded!");
// ===== END OF FILE =====