// ============================================
// Fetch API - Complete Tutorial
// ============================================
// fetch() is used for making HTTP requests to fetch resources
// (JSON data, images, files, etc.)
// It simplifies asynchronous data fetching in JavaScript
// Used for interacting with APIs to retrieve and send data
// 
// Syntax: fetch(url, options)
// Options: {method, headers, body, etc.}

console.log("=== Fetch API Tutorial Started ===\n");

// ============================================
// Global Variables
// ============================================

let consoleLines = [];

// ============================================
// Console Output Helper Functions
// ============================================

function logToConsole(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = type === 'error' ? '❌' : type === 'success' ? '✓' : '→';
    const line = `[${timestamp}] ${prefix} ${message}`;
    consoleLines.push(line);
    updateConsoleOutput();
}

function updateConsoleOutput() {
    const consoleElement = document.getElementById('consoleOutput');
    if (consoleElement) {
        consoleElement.textContent = consoleLines.join('\n');
        consoleElement.scrollTop = consoleElement.scrollHeight;
    }
}

function clearConsole() {
    consoleLines = ['Console cleared. Ready for new fetch requests...'];
    updateConsoleOutput();
}

// ============================================
// UI Helper Functions
// ============================================

function showLoading() {
    document.getElementById('loading').style.display = 'flex';
    document.getElementById('pokemonCard').style.display = 'none';
    document.getElementById('errorMessage').style.display = 'none';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

function showPokemonCard(data) {
    hideLoading();
    
    // Set sprite
    document.getElementById('pokemonSprite').src = data.sprites.front_default || 
                                                     data.sprites.front_shiny;
    
    // Set name (capitalize first letter)
    document.getElementById('pokemonName').textContent = 
        data.name.charAt(0).toUpperCase() + data.name.slice(1);
    
    // Set types
    const types = data.types.map(t => t.type.name).join(', ');
    document.getElementById('pokemonTypes').textContent = types;
    
    // Set height (in meters)
    document.getElementById('pokemonHeight').textContent = `${data.height / 10} m`;
    
    // Set weight (in kg)
    document.getElementById('pokemonWeight').textContent = `${data.weight / 10} kg`;
    
    // Set ID
    document.getElementById('pokemonId').textContent = `#${data.id}`;
    
    // Set abilities
    const abilitiesContainer = document.getElementById('pokemonAbilities');
    abilitiesContainer.innerHTML = data.abilities
        .map(a => `<span class="ability-badge">${a.ability.name}</span>`)
        .join('');
    
    // Show card
    document.getElementById('pokemonCard').style.display = 'block';
}

function showError(message) {
    hideLoading();
    document.getElementById('pokemonCard').style.display = 'none';
    const errorElement = document.getElementById('errorMessage');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// ============================================
// Method 1: Fetch with Promise Chaining
// ============================================

function fetchWithPromises() {
    const pokemonName = document.getElementById('pokemonInput').value.trim().toLowerCase();
    
    if (!pokemonName) {
        showError('⚠️ Please enter a Pokemon name!');
        logToConsole('Error: No Pokemon name provided', 'error');
        return;
    }
    
    showLoading();
    logToConsole(`Fetching "${pokemonName}" using Promise chaining...`);
    
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;
    
    // Promise chaining approach
    fetch(url)
        .then(response => {
            logToConsole(`Response received. Status: ${response.status} ${response.statusText}`);
            
            // Check if response is ok (status 200-299)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            logToConsole('Response OK, parsing JSON...');
            return response.json();
        })
        .then(data => {
            logToConsole(`✓ Pokemon data received: ${data.name}`, 'success');
            logToConsole(`  → ID: ${data.id}`);
            logToConsole(`  → Height: ${data.height / 10}m`);
            logToConsole(`  → Weight: ${data.weight / 10}kg`);
            logToConsole(`  → Types: ${data.types.map(t => t.type.name).join(', ')}`);
            
            console.log("Full Pokemon Data:", data);
            showPokemonCard(data);
        })
        .catch(error => {
            logToConsole(`Error: ${error.message}`, 'error');
            console.error('Fetch error:', error);
            
            if (error.message.includes('404')) {
                showError(`❌ Pokemon "${pokemonName}" not found! Try another name.`);
            } else {
                showError(`❌ Error: ${error.message}`);
            }
        });
}

// ============================================
// Method 2: Fetch with Async/Await
// ============================================

async function fetchWithAsync() {
    const pokemonName = document.getElementById('pokemonInput').value.trim().toLowerCase();
    
    if (!pokemonName) {
        showError('⚠️ Please enter a Pokemon name!');
        logToConsole('Error: No Pokemon name provided', 'error');
        return;
    }
    
    showLoading();
    logToConsole(`Fetching "${pokemonName}" using Async/Await...`);
    
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;
    
    try {
        // Await the fetch request
        const response = await fetch(url);
        
        logToConsole(`Response received. Status: ${response.status} ${response.statusText}`);
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        logToConsole('Response OK, parsing JSON...');
        
        // Await the JSON parsing
        const data = await response.json();
        
        logToConsole(`✓ Pokemon data received: ${data.name}`, 'success');
        logToConsole(`  → ID: ${data.id}`);
        logToConsole(`  → Height: ${data.height / 10}m`);
        logToConsole(`  → Weight: ${data.weight / 10}kg`);
        logToConsole(`  → Types: ${data.types.map(t => t.type.name).join(', ')}`);
        
        console.log("Full Pokemon Data:", data);
        showPokemonCard(data);
        
    } catch (error) {
        logToConsole(`Error: ${error.message}`, 'error');
        console.error('Fetch error:', error);
        
        if (error.message.includes('404')) {
            showError(`❌ Pokemon "${pokemonName}" not found! Try another name.`);
        } else if (error.message.includes('Failed to fetch')) {
            showError(`❌ Network error. Check your internet connection.`);
        } else {
            showError(`❌ Error: ${error.message}`);
        }
    }
}

// ============================================
// Quick Fetch Function (for preset buttons)
// ============================================

function quickFetch(pokemonName) {
    document.getElementById('pokemonInput').value = pokemonName;
    fetchWithAsync(); // Use async/await by default
}

// ============================================
// Additional Example Functions
// ============================================

// Example 1: Basic GET request with Promise chaining
function exampleBasicFetch() {
    console.log("\n--- Example: Basic Fetch with Promises ---");
    
    fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
        .then(response => {
            console.log("Response status:", response.status);
            console.log("Response ok:", response.ok);
            return response.json();
        })
        .then(data => {
            console.log("Pokemon name:", data.name);
            console.log("Pokemon weight:", data.weight);
            console.log("Pokemon height:", data.height);
        })
        .catch(error => {
            console.error("Error:", error);
        });
}

// Example 2: Async/Await GET request
async function exampleAsyncFetch() {
    console.log("\n--- Example: Fetch with Async/Await ---");
    
    try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon/charizard');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Pokemon name:", data.name);
        console.log("Pokemon ID:", data.id);
        console.log("Pokemon types:", data.types.map(t => t.type.name));
        
    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Example 3: Fetch multiple Pokemon in parallel
async function exampleParallelFetch() {
    console.log("\n--- Example: Parallel Fetch with Promise.all ---");
    
    try {
        const pokemonIds = [1, 4, 7]; // Bulbasaur, Charmander, Squirtle
        
        // Create array of fetch promises
        const promises = pokemonIds.map(id => 
            fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
                .then(res => res.json())
        );
        
        // Wait for all promises to resolve
        const results = await Promise.all(promises);
        
        console.log("Fetched Pokemon:");
        results.forEach(pokemon => {
            console.log(`- ${pokemon.name} (ID: ${pokemon.id})`);
        });
        
    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Example 4: POST request (simulated)
async function examplePostRequest() {
    console.log("\n--- Example: POST Request ---");
    
    const newData = {
        name: "New Pokemon",
        type: "Electric",
        level: 50
    };
    
    try {
        // Note: This is just an example. The Pokemon API doesn't accept POST requests
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Created:", data);
        
    } catch (error) {
        console.error("Error:", error.message);
    }
}

// Example 5: Fetch with timeout
async function exampleFetchWithTimeout(url, timeout = 5000) {
    console.log("\n--- Example: Fetch with Timeout ---");
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
        const response = await fetch(url, {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Data received:", data.name);
        return data;
        
    } catch (error) {
        if (error.name === 'AbortError') {
            console.log('Request timed out after', timeout, 'ms');
        } else {
            console.error('Error:', error.message);
        }
        throw error;
    }
}

// Example 6: Fetch with retry logic
async function exampleFetchWithRetry(url, maxRetries = 3) {
    console.log("\n--- Example: Fetch with Retry Logic ---");
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            console.log(`Attempt ${attempt}/${maxRetries}...`);
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log("Success on attempt", attempt);
            return data;
            
        } catch (error) {
            console.log(`Attempt ${attempt} failed:`, error.message);
            
            if (attempt === maxRetries) {
                console.log("All retries exhausted");
                throw error;
            }
            
            // Wait before retrying (exponential backoff)
            const delay = Math.pow(2, attempt) * 1000;
            console.log(`Waiting ${delay}ms before retry...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}

// ============================================
// Comparison Demo Functions
// ============================================

function demonstratePromiseVsAsync() {
    console.log("\n=== Comparing Promise vs Async/Await ===\n");
    
    console.log("--- Promise Chaining Approach ---");
    fetch('https://pokeapi.co/api/v2/pokemon/mewtwo')
        .then(response => response.json())
        .then(data => {
            console.log("Promise result:", data.name);
        })
        .catch(error => {
            console.error("Promise error:", error);
        });
    
    console.log("\n--- Async/Await Approach ---");
    (async () => {
        try {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon/mew');
            const data = await response.json();
            console.log("Async result:", data.name);
        } catch (error) {
            console.error("Async error:", error);
        }
    })();
}

// ============================================
// Event Listeners
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log("\n✓ Fetch API Tutorial page loaded successfully!");
    console.log("💡 Try searching for Pokemon using the interactive demo!\n");
    
    logToConsole('Fetch API Tutorial ready!', 'success');
    logToConsole('Enter a Pokemon name and click a fetch button to start.');
    
    // Add Enter key support for input
    const input = document.getElementById('pokemonInput');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                fetchWithAsync();
            }
        });
    }
    
    // Log examples in console
    console.log("\n--- Available Example Functions ---");
    console.log("Run these in the console to see different fetch patterns:");
    console.log("- exampleBasicFetch()");
    console.log("- exampleAsyncFetch()");
    console.log("- exampleParallelFetch()");
    console.log("- examplePostRequest()");
    console.log("- exampleFetchWithTimeout('https://pokeapi.co/api/v2/pokemon/1', 5000)");
    console.log("- exampleFetchWithRetry('https://pokeapi.co/api/v2/pokemon/1', 3)");
    console.log("- demonstratePromiseVsAsync()");
});

// ============================================
// Error Handling Utilities
// ============================================

// Utility: Safe fetch wrapper with error handling
async function safeFetch(url, options = {}) {
    try {
        const response = await fetch(url, options);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        } else {
            return await response.text();
        }
        
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
}

// Utility: Check if URL is reachable
async function checkURL(url) {
    try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok;
    } catch (error) {
        return false;
    }
}

console.log("\n=== Fetch API Tutorial JavaScript Loaded ===");