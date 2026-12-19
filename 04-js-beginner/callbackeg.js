/*
callback = a function that is passed as an argument to another       
           function.
            used to handle asynchronous operations:
            1. Reading a file
            2. Network requests
            3. Interacting with databases
            "Hey, when you're done, call this next." */

hello();
function hello(){
console.log("Hello!");
}
function goodbye(){
    console.log("Goodbye!");
}
function greetUser(name, callback){
    console.log(`Hello, ${name}!`);
    callback();
}
greetUser("Rudra", goodbye);

// Example of asynchronous operation using setTimeout
setTimeout(function() {
    console.log("This is an asynchronous message.");
}, 2000); // 2 seconds delay

// Example of using a callback to handle a simulated network request


sum (5, 10, displayResult); // dont add () after displayResult will call the function immediately without waiting for sum to finish
                            
function sum(a, b, callback){
    let result = a + b;
    callback(result);
}
function displayResult(result){
    console.log("The sum is:", result);
}

// callback with foreach method

/*
   forEach()=  method used to iterate over the elements of an array  and apply a specified function (callback) to each element.
    array.forEach(callback)
     (elements, index, array) are provided as arguments to the callback function
*/
let numbers = [1, 2, 3, 4, 5];

numbers.forEach(display); // passing display function as callback
numbers.forEach(double);  // passing double function as callback
numbers.forEach(cube);

function display(element){
    console.log(element);
};

/*

numbers.forEach(function(element){  // anonymous function as callback
    console.log(element);
});
*/

function double (element , index, array){
    console.log(element * 2);
}

function cube(element, index, array){
    console.log(element * element * element);
}
// practicall example
let fruits = ["aPPle", "baNana", "chErry"];

fruits.forEach(Uppercase);
fruits.forEach(displayfruit);
fruits.forEach(lowercase);
fruits.forEach(displayfruit);
fruits.forEach(Capitalize);
fruits.forEach(displayfruit);


function Uppercase(element, index, array){
    array[index] = element.toUpperCase();
}
function lowercase(element, index, array){
    array[index] = element.toLowerCase();
}
function displayfruit(element){
    console.log(element);
}
function Capitalize(element, index, array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1).toLowerCase();
    // Capitalize first letter and lowercase the rest/
    //slice(start, end) - extracts part of a string and returns it as a new string
    //slice(1) - extracts from index 1 to end of string
}

//call back with map method
/*
   map()=  method creates a new array populated with the results of calling a provided function (callback) on every element in the calling array.
    array.map(callback) = accepts a callback function that is executed on each element of the array.
     (elements, index, array) are provided as arguments to the callback function and returns A NEW ARRAY
*/
let nums = [1, 2, 3, 4, 5];

let squares = nums.map(square); // passing square function as callback
console.log("Original array:", nums);
console.log("Squares array:", squares);

let doubles = nums.map(doubleit); // passing doubleit function as callback
console.log("Doubles array:", doubles);

function square(element, index, array){
    return element * element;
}

function doubleit(element, index, array){
    return element * 2;
}

// practical example
let names = ["alIce", "BOb", "cHarLie"];

const Uppercase1 =names.map(toUppercase1);
console.log("Original names:", names);
console.log("Uppercase names:", Uppercase1);

const lowercase1 = names.map(toLowercase1);
console.log("Lowercase names:", lowercase1);

const capitalized1 = names.map(toCapitalized1);
console.log("Capitalized names:", capitalized1);

function toUppercase1(element, index, array){
    return element.toUpperCase();
}
function toLowercase1(element, index, array){
    return element.toLowerCase();
}
function toCapitalized1(element, index, array){
    return element.charAt(0).toUpperCase() + element.slice(1).toLowerCase();
    // Capitalize first letter and lowercase the rest/
    //slice(start, end) - extracts part of a string and returns it as a new string
    //slice(1) - extracts from index 1 to end of string
}
// practical example 2
let prices = [100, 200, 300, 400, 500];
const discountedPrices = prices.map(applyDiscount);
console.log("Original prices:", prices);
console.log("Discounted prices (10% off):", discountedPrices);

function applyDiscount(price, index, array){
    return price * 0.9; // Apply 10% discount
}
// practical example 3
const dates = ["2023-10-01", "2023-11-15", "2023-12-31"];

const formattedDates = dates.map(formatDate);
const frDates1 = dates.map(frdates);
console.log("Original dates:", dates);
console.log("Formatted dates:", formattedDates);
console.log("Formatted dates:", frDates1);

function formatDate(dateString, index, array){
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString(undefined, options); // e.g., "October 1, 2023"
}

function frdates(element){
    const parts = element.split("-"); // ["2023"- "10"- "01"]
    // Rearrange to "DD-MM-YYYY"
    return `${parts[2]}-${parts[1]}-${parts[0]}`; // "DD-MM-YYYY"
    // parts[0] = year, parts[1] = month, parts[2] = day
}

//callback with filter method
/*
    filter()=  method creates a new array with all elements that pass the test implemented by the provided function (callback).

    array.filter(callback) = accepts a callback function that is executed on each element of the array.

     (elements, index, array) are provided as arguments to the callback function and returns A NEW ARRAY with elements that return true
*/
let mixedNumbers = [10, 15, 20, 25, 30, 35, 40]; 

let evenNumbers = mixedNumbers.filter(isEven); // passing isEven function as callback

// Filter even numbers only will return true for even numbers and false for odd numbers
//will create a new array with only even numbers that are true

console.log("Original array:", mixedNumbers);
console.log("Even numbers:", evenNumbers);

let oddNumbers = mixedNumbers.filter(isOdd); // passing isOdd function as callback
console.log("Odd numbers:", oddNumbers);
function isEven(element, index, array){
    return element % 2 === 0;
} // return true for even numbers, false for odd numbers

function isOdd(element, index, array){
    return element % 2 !== 0;
} // return true for odd numbers, false for even numbers

// practical example
let ages = [12, 17, 22, 27, 34, 45, 52, 61];
let adults = ages.filter(isAdult); // passing isAdult function as callback
console.log("Original ages:", ages);
console.log("Adults (18+):", adults);

let minors = ages.filter(isMinor);
console.log("Minors (under 18):", minors);

function isAdult(age, index, array){
    return age >= 18;
} // return true for ages 18 and above

function isMinor(age, index, array){
    return age < 18;
} // return true for ages under 18

// practical example 2

let words = ["apple", "banana", "cherry", "date", "fig", "grape"];
let longWords = words.filter(isLongWord); // passing isLongWord function as callback
console.log("Original words:", words);
console.log("Long words (more than 4 letters):", longWords);

let shortWords = words.filter(isShortWord);
console.log("Short words (4 letters or fewer):", shortWords);


function isLongWord(word, index, array){
    return word.length > 4;
} // return true for words longer than 4 letters

function isShortWord(word, index, array){
    return word.length <= 4;
} // return true for words 4 letters or fewer


//callback with splice method
/*
    splice()=  method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.
    array.splice(start, deleteCount, item1, item2, ...)
*/  
let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
console.log("Original colors:", colors);
colors.splice(2, 1, "Cyan", "Magenta"); // starting at index 2, remove 1 element and add "Cyan" and "Magenta"
console.log("After splice (remove 1, add 2):", colors);
colors.splice(1, 2); // starting at index 1, remove 2 elements
console.log("After splice (remove 2):", colors);
colors.splice(2, 0, "Orange", "Pink"); // starting at index 2, remove 0 elements and add "Orange" and "Pink"
console.log("After splice (add 2):", colors);

// practical example
let animals = ["Dog", "Cat", "Elephant", "Giraffe", "Lion"];
console.log("Original animals:", animals);
animals.splice(3, 1, "Zebra"); // starting at index 3, remove 1 element and add "Zebra"
console.log("After splice (remove 1, add 1):", animals);
animals.splice(0, 2); // starting at index 0, remove 2 elements
console.log("After splice (remove 2):", animals);
animals.splice(2, 0, "Tiger", "Bear"); // starting at index 2, remove 0 elements and add "Tiger" and "Bear"
console.log("After splice (add 2):", animals);


//callback with reduce method
/*
    reduce()=  method executes a reducer function (that you provide) on each element of the array, resulting in a single output value.
    array.reduce(callback, initialValue)
    callback = function(accumulator, currentValue, index, array)
    accumulator = accumulates the callback's return values; it is the accumulated value previously returned in the last invocation of the callback, or initialValue, if supplied.
    currentValue = the current element being processed in the array.
    index = the index of the current element being processed in the array.
    array = the array reduce() was called upon.
*/  
let nums1 = [1, 2, 3, 4, 5];
let sum1 = nums1.reduce(sumReducer, 0); // passing sumReducer function as callback and initial value as 0
console.log("Original array:", nums1);
console.log("Sum of elements:", sum1);

function sumReducer(accumulator, currentValue) {
    return accumulator + currentValue;
}

// practical example
let prices1 = [100, 200, 300, 400, 500];

const total = prices1.reduce(sum);
console.log("Original prices:", prices1);
console.log("Total price:", total);

function sum(accumulator, element){
           //(previousValue, nextValue)
    return accumulator + element;
}

// practical example 2
let words1 = ["Hello", "world", "this", "is", "JavaScript"];
const sentence = words1.reduce(concatenate, "");
console.log("Original words:", words1);
console.log("Concatenated sentence:", sentence.trim()); // trim() to remove leading space
function concatenate(accumulator, word){
    return accumulator + " " + word;
}

// practical example 3
const grades = [75, 50, 90, 80, 65, 95];
const maximum = grades.reduce(getMax);
const minimum= grades.reduce(getMin);
console.log("Original grades:", grades);
console.log("maximum:", maximum);
console.log("minimum:", minimum);
function getMax(accumulator, element){
    return Math.max(accumulator, element);
}
function getMin(accumulator, element){
    return Math.min(accumulator, element);
}