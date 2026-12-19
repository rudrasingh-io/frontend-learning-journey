console.log("===== RANDOM NUMBER GENERATION =====");
// Generate a random number between 0 (inclusive) and 1 (exclusive)
let randomNum = Math.random();
console.log("Random number (0 to 1):", randomNum);
// Scale it to a range of 0 to 100
let scaledNum = randomNum * 100;
console.log("Scaled random number (0 to 100):", scaledNum);
// Round it to the nearest whole number
let roundedNum = Math.round(scaledNum);
console.log("Rounded random number (0 to 100):", roundedNum);
// Generate a random integer between min (inclusive) and max (inclusive)
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min; // The maximum is inclusive and the minimum is inclusive
}

console.log("Random integer between 1 and 10:", getRandomInt(1, 10));
console.log("Random integer between 50 and 100:", getRandomInt(50, 100));
console.log("Random integer between -10 and 10:", getRandomInt(-10, 10));
console.log("=====================================");
//random number till six 
let randomDice;
randomDice = Math.random() * 6; // 0 to 6 with decimal
randomDice = Math.floor(randomDice) // 0 to 5 whole number no demimal
randomDice = randomDice + 1; // 1 to 6 whole number no demimal

//or
// randomDice = Math.floor(Math.random() * 6) + 1;
console.log("Random Dice Number (1 to 6):", randomDice);

//Random bumber betweeen 50 to 100
let randomNumber;
randomNumber = Math.random() * 50; // 0 to 50 with decimal
randomNumber = Math.floor(randomNumber) // 0 to 49 whole number no demimal
randomNumber = randomNumber + 50; // 50 to 99 whole number no demimal // add +1 for 100
//or
// randomNumber = Math.floor(Math.random() * 50) + 50;
console.log("Random Number (50 to 99):", randomNumber);


//*********NUMBER GENERATION *********/
document.getElementById('generate').onclick = function() {
    let number = Math.floor(Math.random() * 10); // 0 to 10
    document.getElementById('numberDisplay').textContent = number;
    console.log("Generated Number (0 to 10):", number);
}