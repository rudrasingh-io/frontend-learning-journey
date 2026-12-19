//1. EAST WAY = WINDOW PROMPT
//2. PROFESSIONL WAY = HTML TEXT BOX 

  // METHOD 1: WINDOW PROMPT
    // This shows a popup dialog when the page loads
    let username;
    username = window.prompt(`What's Your username?`);
    console.log('Username from prompt:', username);
    
    // METHOD 2: HTML TEXT BOX 
    // This uses a form input and button on the page
    let name24;
    document.getElementById(`mysubmit`).onclick = function(){
        name24 = document.getElementById(`mytext`).value;
        console.log('Username from form:', name24);
    };