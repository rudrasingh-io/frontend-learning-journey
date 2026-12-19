let input=document.getElementById("ageInput");
let submitbt = document.getElementById("submitBtn");
let resultDisplay = document.getElementById("resultDisplay");

let age ;

submitbt.onclick =function(){
    age = Number(input.value); //your age is a sting so convert it into number
    //AS we have not defined input type in label so number is in form of string
    if(age >= 100){
        resultDisplay.innerHTML = "👴 You are too old to vote.";
        console.log("You are too old to vote.");
    }
    else if(age >= 18){
        resultDisplay.innerHTML= "✅ You are eligible to vote.";
        console.log("You are eligible to vote.");
    }
    else if(age < 0){
        resultElement.textContent = "You are just born.";
        console.log("You are just born.");
    }
    else{
        resultDisplay.innerHTML = "❌ You are not eligible to vote. (Must be 18+)";
        console.log("You are not eligible to vote.");
    }
}