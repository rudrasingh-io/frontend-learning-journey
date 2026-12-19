// ============================================
// JSON (JavaScript Object Notation) Tutorial
// ============================================
// JSON is a lightweight data-interchange format
// Used for exchanging data between servers and web applications
// JSON files contain: {key:value} pairs OR [value1, value2, value3] arrays
// JSON.stringify() = converts a JS object to a JSON string
// JSON.parse() = converts a JSON string to a JS object

console.log("=== JSON Tutorial Started ===\n");

// ============================================
// Sample Data Structures
// ============================================

const names = ["Alex", "Jordan", "Morgan", "Taylor"];

const person = {
    name: "Alex Rivera",
    age: 30,
    isEmployed: true,
    hobbies: ["hiking", "photography", "cooking"]
};

const people = [
    {
        name: "Alex Rivera",
        age: 30,
        isEmployed: true,
        hobbies: ["hiking", "photography", "cooking"]
    },
    {
        name: "Jordan Lee",
        age: 35,
        isEmployed: false,
        hobbies: ["reading", "cycling", "gardening"]
    },
    {
        name: "Morgan Patel",
        age: 28,
        isEmployed: true,
        hobbies: ["science", "drawing", "hiking"]
    },
    {
        name: "Taylor Kim",
        age: 40,
        isEmployed: true,
        hobbies: ["music", "painting", "reading"]
    }
];

// ============================================
// JSON.stringify() Examples
// ============================================

console.log("--- JSON.stringify() Examples ---");

// Convert array to JSON string
const jsonNames = JSON.stringify(names);
console.log("Array to JSON:", jsonNames);
console.log("Type:", typeof jsonNames); // "string"

// Convert object to JSON string
const jsonPerson = JSON.stringify(person);
console.log("\nObject to JSON:", jsonPerson);

// Convert array of objects to JSON string
const jsonPeople = JSON.stringify(people);
console.log("\nArray of Objects to JSON:", jsonPeople);

// JSON.stringify with formatting (pretty print)
const prettyJSON = JSON.stringify(person, null, 2);
console.log("\nPretty Formatted JSON:\n" + prettyJSON);

// ============================================
// JSON.parse() Examples
// ============================================

console.log("\n--- JSON.parse() Examples ---");

// Parse JSON string back to array
const parsedNames = JSON.parse(jsonNames);
console.log("JSON to Array:", parsedNames);
console.log("Type:", typeof parsedNames); // "object" (arrays are objects)
console.log("First name:", parsedNames[0]);

// Parse JSON string back to object
const parsedPerson = JSON.parse(jsonPerson);
console.log("\nJSON to Object:", parsedPerson);
console.log("Person name:", parsedPerson.name);
console.log("Person age:", parsedPerson.age);

// Parse JSON string back to array of objects
const parsedPeople = JSON.parse(jsonPeople);
console.log("\nJSON to Array of Objects:", parsedPeople);
console.log("First person:", parsedPeople[0].name);

// ============================================
// Interactive Demo Functions
// ============================================

// JSON.stringify() Demo Functions
function stringifyArray() {
    const array = ["Apple", "Banana", "Cherry", "Date"];
    const result = JSON.stringify(array);
    
    const output = `Original Array:\n${JSON.stringify(array, null, 2)}\n\nJSON String:\n"${result}"\n\nType: ${typeof result}`;
    document.getElementById('stringifyResult').textContent = output;
    console.log("Stringified Array:", result);
}

function stringifyObject() {
    const obj = {
        product: "Laptop",
        price: 999.99,
        inStock: true,
        specs: ["16GB RAM", "512GB SSD", "Intel i7"]
    };
    const result = JSON.stringify(obj, null, 2);
    
    const output = `Original Object:\n${result}\n\nJSON String (formatted):\nType: ${typeof JSON.stringify(obj)}`;
    document.getElementById('stringifyResult').textContent = output;
    console.log("Stringified Object:", result);
}

function stringifyNested() {
    const nested = {
        user: {
            id: 101,
            profile: {
                name: "Alice Johnson",
                contact: {
                    email: "alice@example.com",
                    phone: "555-0123"
                }
            },
            active: true
        }
    };
    const result = JSON.stringify(nested, null, 2);
    
    const output = `Nested Object Structure:\n${result}\n\nSuccessfully stringified ${JSON.stringify(nested).length} characters`;
    document.getElementById('stringifyResult').textContent = output;
    console.log("Stringified Nested:", result);
}

// JSON.parse() Demo Functions
function parseArray() {
    const jsonString = '["Red","Green","Blue","Yellow"]';
    const result = JSON.parse(jsonString);
    
    const output = `JSON String:\n"${jsonString}"\n\nParsed Array:\n${JSON.stringify(result, null, 2)}\n\nAccessing items:\n- First: ${result[0]}\n- Last: ${result[result.length - 1]}\n- Length: ${result.length}`;
    document.getElementById('parseResult').textContent = output;
    console.log("Parsed Array:", result);
}

function parseObject() {
    const jsonString = '{"title":"JSON Tutorial","difficulty":"Easy","duration":"30 min","rating":4.8}';
    const result = JSON.parse(jsonString);
    
    const output = `JSON String:\n"${jsonString}"\n\nParsed Object:\n${JSON.stringify(result, null, 2)}\n\nAccessing properties:\n- Title: ${result.title}\n- Difficulty: ${result.difficulty}\n- Rating: ${result.rating}/5`;
    document.getElementById('parseResult').textContent = output;
    console.log("Parsed Object:", result);
}

function parseNested() {
    const jsonString = '{"company":{"name":"Tech Corp","employees":[{"id":1,"name":"John"},{"id":2,"name":"Jane"}],"founded":2010}}';
    const result = JSON.parse(jsonString);
    
    const output = `Complex JSON String parsed successfully!\n\nCompany: ${result.company.name}\nFounded: ${result.company.founded}\nEmployees: ${result.company.employees.length}\n\nEmployee List:\n${result.company.employees.map(emp => `- ${emp.name} (ID: ${emp.id})`).join('\n')}`;
    document.getElementById('parseResult').textContent = output;
    console.log("Parsed Nested:", result);
}

// ============================================
// Fetch JSON Files Functions
// ============================================

function fetchNames() {
    const resultElement = document.getElementById('fetchResult');
    resultElement.textContent = "Loading names.json...";
    
    fetch('names.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const output = `✓ Successfully loaded names.json\n\nData Type: Array\nLength: ${data.length}\n\nNames:\n${data.map((name, i) => `${i + 1}. ${name}`).join('\n')}`;
            resultElement.textContent = output;
            console.log("Fetched Names:", data);
        })
        .catch(error => {
            resultElement.textContent = `✗ Error loading names.json:\n${error.message}\n\nNote: Make sure the file exists and you're running a local server.`;
            console.error("Error fetching names.json:", error);
        });
}

function fetchPerson() {
    const resultElement = document.getElementById('fetchResult');
    resultElement.textContent = "Loading person.json...";
    
    fetch('person.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const output = `✓ Successfully loaded person.json\n\nData:\n${JSON.stringify(data, null, 2)}\n\nAccessing properties:\n- Name: ${data.name}\n- Age: ${data.age}\n- Employed: ${data.isEmployed ? 'Yes' : 'No'}\n- Hobbies: ${data.hobbies.join(', ')}`;
            resultElement.textContent = output;
            console.log("Fetched Person:", data);
        })
        .catch(error => {
            resultElement.textContent = `✗ Error loading person.json:\n${error.message}\n\nNote: The file may be empty or invalid. Check person.json.`;
            console.error("Error fetching person.json:", error);
        });
}

function fetchPeople() {
    const resultElement = document.getElementById('fetchResult');
    resultElement.textContent = "Loading people.json...";
    
    fetch('people.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const peopleList = data.map((person, i) => 
                `${i + 1}. ${person.name}\n   Age: ${person.age} | Employed: ${person.isEmployed ? 'Yes' : 'No'}\n   Hobbies: ${person.hobbies.join(', ')}`
            ).join('\n\n');
            
            const output = `✓ Successfully loaded people.json\n\nTotal People: ${data.length}\n\n${peopleList}`;
            resultElement.textContent = output;
            console.log("Fetched People:", data);
        })
        .catch(error => {
            resultElement.textContent = `✗ Error loading people.json:\n${error.message}`;
            console.error("Error fetching people.json:", error);
        });
}

function clearFetchOutput() {
    document.getElementById('fetchResult').textContent = "Click a button to fetch JSON data...";
}

// ============================================
// Error Handling Demo Functions
// ============================================

function safeJSONParse(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        return { success: true, data: data, error: null };
    } catch (error) {
        return { success: false, data: null, error: error.message };
    }
}

function testValidJSON() {
    const validJSON = '{"name":"John Doe","age":30,"isStudent":false,"skills":["JavaScript","HTML","CSS"]}';
    const result = safeJSONParse(validJSON);
    
    if (result.success) {
        const output = `✓ Valid JSON parsed successfully!\n\nInput:\n${validJSON}\n\nParsed Object:\n${JSON.stringify(result.data, null, 2)}\n\nAccessing data:\n- Name: ${result.data.name}\n- Age: ${result.data.age}\n- Skills: ${result.data.skills.length} skills listed`;
        document.getElementById('errorResult').textContent = output;
        console.log("✓ Valid JSON test passed:", result.data);
    }
}

function testInvalidJSON() {
    const invalidJSON = '{name: "John", age: 30, hobbies: ["reading", "coding"]}'; // Missing quotes on keys
    const result = safeJSONParse(invalidJSON);
    
    if (!result.success) {
        const output = `✗ Invalid JSON detected!\n\nInput:\n${invalidJSON}\n\nError Message:\n${result.error}\n\nProblems:\n- Keys must be in double quotes\n- Example: "name" not name\n\nCorrect Format:\n{"name":"John","age":30,"hobbies":["reading","coding"]}`;
        document.getElementById('errorResult').textContent = output;
        console.error("✗ Invalid JSON test (expected):", result.error);
    }
}

// ============================================
// Utility Functions
// ============================================

function demonstrateAdvancedFeatures() {
    console.log("\n--- Advanced JSON Features ---");
    
    // Using replacer function
    const user = {
        username: "alice123",
        password: "secret123",
        email: "alice@example.com",
        age: 25
    };
    
    // Exclude password from JSON
    const safeJSON = JSON.stringify(user, (key, value) => {
        if (key === "password") return undefined;
        return value;
    }, 2);
    
    console.log("Filtered JSON (password excluded):\n" + safeJSON);
    
    // Using reviver function
    const dateJSON = '{"name":"Event","date":"2024-12-25T00:00:00.000Z"}';
    const parsed = JSON.parse(dateJSON, (key, value) => {
        if (key === "date") return new Date(value);
        return value;
    });
    
    console.log("Parsed with Date object:", parsed);
    console.log("Date is Date object?", parsed.date instanceof Date);
}

// Run advanced demo on page load
window.addEventListener('DOMContentLoaded', () => {
    console.log("\n✓ JSON Tutorial page loaded successfully!");
    console.log("💡 Try the interactive demos on the page!\n");
    
    // Demonstrate advanced features in console
    demonstrateAdvancedFeatures();
    
    // Log local storage example
    console.log("\n--- LocalStorage JSON Example ---");
    const userData = { name: "Demo User", preferences: { theme: "dark" } };
    localStorage.setItem('demoUser', JSON.stringify(userData));
    console.log("Saved to localStorage:", userData);
    
    const retrieved = JSON.parse(localStorage.getItem('demoUser'));
    console.log("Retrieved from localStorage:", retrieved);
});

console.log("\n=== JSON Tutorial JavaScript Loaded ===");