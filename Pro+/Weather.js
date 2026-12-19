/* ============================================
   WEATHER APP - JAVASCRIPT FUNCTIONALITY
   ============================================
   
   This weather app fetches real-time weather data
   from the OpenWeatherMap API and displays it in
   a user-friendly interface.
   ============================================ */

// ==========================================
// STEP 1: SELECT DOM ELEMENTS
// ==========================================
// Get references to the HTML elements we need to interact with
const weatherForm = document.querySelector(".weatherForm");  // The form element
const cityInput = document.querySelector(".cityInput");      // The input field for city name
const apiKeyInput = document.querySelector(".apiKeyInput");
const card = document.querySelector(".card");                // The card where weather info is displayed

// ==========================================
// STEP 2: ADD EVENT LISTENER TO FORM
// ==========================================
// Listen for the form submission event
weatherForm.addEventListener("submit", event => {
    // Prevent the default form submission behavior (page reload)
    event.preventDefault();
    
    // Show loading message to user
    card.innerHTML = '<div class="loading">Fetching weather data</div>';
    
    // Get the city name entered by the user
    const city = cityInput.value.trim();
    
    // Check if user entered a city name
    if (city) {
        // Call function to fetch weather data
        getWeatherData(city);
    } else {
        // Show error if input is empty
        displayError("Please enter a city name");
    }
});

// ==========================================
// STEP 3: FETCH WEATHER DATA FROM API
// ==========================================
/**
 * Fetches weather data from OpenWeatherMap API
 * @param {string} city - The name of the city to fetch weather for
 */
async function getWeatherData(city) {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        displayError("Enter your OpenWeatherMap API key above to search for weather.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${encodeURIComponent(apiKey)}&units=${currentUnit}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found! Please check the spelling and try again.");
            }
            if (response.status === 401) {
                throw new Error("Invalid API key. Check your OpenWeatherMap key and try again.");
            }
            throw new Error("Unable to fetch weather data. Please try again later.");
        }

        const data = await response.json();
        displayWeatherInfo(data);
        cityInput.value = "";
    } catch (error) {
        if (error.message === "Failed to fetch") {
            displayError("Network error! Please check your internet connection.");
        } else {
            displayError(error.message);
        }
    }
}

// ==========================================
// STEP 4: DISPLAY WEATHER INFORMATION
// ==========================================
/**
 * Displays the fetched weather data in the card
 * @param {Object} data - The weather data object from the API
 */
function displayWeatherInfo(data) {
    // Destructure the data object to extract needed information
    // This makes the code cleaner and easier to read
    const { 
        name,                    // City name
        sys: { country, sunrise, sunset },        // Country code and sun times
        main: { temp, humidity, feels_like, pressure }, // Temperature and humidity
        weather,                 // Weather conditions array
        wind,                    // Wind information
        visibility               // Visibility in meters
    } = data;
    
    // Get weather condition details
    const weatherId = weather[0].id;              // Weather condition code
    const weatherDescription = weather[0].description; // Weather description
    
    // Get appropriate emoji for the weather condition
    const weatherEmoji = getWeatherEmoji(weatherId);
    
    // Get current temperature unit
    const unit = currentUnit === 'metric' ? '°C' : '°F';
    
    // Create HTML content for the weather card
    // Use template literals for easy string interpolation
    card.innerHTML = `
        <h2>📍 ${name}, ${country}</h2>
        <p class="temp">${Math.round(temp)}${unit} ${weatherEmoji}</p>
        <p class="description">${weatherDescription}</p>
        <p class="humidity">💧 Humidity: ${humidity}%</p>
    `;
    
    // Display additional weather information
    displayAdditionalInfo(data);
    
    // Save to recent searches
    saveRecentSearch(name);
    
    // Change background based on weather
    if (typeof window.changeBackgroundForWeather === 'function') {
        window.changeBackgroundForWeather(weatherId);
    }
}

// ==========================================
// STEP 5: GET WEATHER EMOJI
// ==========================================
/**
 * Returns an appropriate emoji based on weather condition code
 * @param {number} weatherId - The weather condition code from API
 * @returns {string} - An emoji representing the weather
 */
function getWeatherEmoji(weatherId) {
    // Weather condition codes are grouped by type
    // Reference: https://openweathermap.org/weather-conditions
    
    if (weatherId >= 200 && weatherId < 300) {
        return "⛈️";  // Thunderstorm
    } 
    else if (weatherId >= 300 && weatherId < 400) {
        return "🌦️";  // Drizzle
    } 
    else if (weatherId >= 500 && weatherId < 600) {
        return "🌧️";  // Rain
    } 
    else if (weatherId >= 600 && weatherId < 700) {
        return "❄️";  // Snow
    } 
    else if (weatherId >= 700 && weatherId < 800) {
        return "🌫️";  // Atmosphere (fog, mist, etc.)
    } 
    else if (weatherId === 800) {
        return "☀️";  // Clear sky
    } 
    else if (weatherId > 800 && weatherId < 900) {
        return "☁️";  // Clouds
    } 
    else {
        return "🌡️";  // Default
    }
}

// ==========================================
// STEP 6: DISPLAY ERROR MESSAGE
// ==========================================
/**
 * Displays an error message in the card
 * @param {string} message - The error message to display
 */
function displayError(message) {
    // Create HTML for error display with custom styling
    card.innerHTML = `<p class="error">❌ ${message}</p>`;
    
    // Hide additional info on error
    const additionalInfo = document.querySelector('.additional-info');
    if (additionalInfo) {
        additionalInfo.style.display = 'none';
    }
}

// ==========================================
// NEW FEATURE: DISPLAY ADDITIONAL INFO
// ==========================================
/**
 * Displays additional weather information like wind, sunrise, sunset
 * @param {Object} data - Weather data from API
 */
function displayAdditionalInfo(data) {
    const additionalInfo = document.querySelector('.additional-info');
    if (!additionalInfo) return;
    
    // Extract data
    const { main, wind, visibility, sys } = data;
    const unit = currentUnit === 'metric' ? '°C' : '°F';
    const speedUnit = currentUnit === 'metric' ? 'km/h' : 'mph';
    
    // Convert wind speed to appropriate unit
    const windSpeed = currentUnit === 'metric' 
        ? (wind.speed * 3.6).toFixed(1)  // m/s to km/h
        : (wind.speed * 2.237).toFixed(1); // m/s to mph
    
    // Format sunrise and sunset times
    const sunriseTime = formatTime(sys.sunrise);
    const sunsetTime = formatTime(sys.sunset);
    
    // Update the info cards
    document.querySelector('.feels-like').textContent = `${Math.round(main.feels_like)}${unit}`;
    document.querySelector('.wind-speed').textContent = `${windSpeed} ${speedUnit}`;
    document.querySelector('.visibility').textContent = `${(visibility / 1000).toFixed(1)} km`;
    document.querySelector('.sunrise').textContent = sunriseTime;
    document.querySelector('.sunset').textContent = sunsetTime;
    document.querySelector('.pressure').textContent = `${main.pressure} hPa`;
    
    // Show the additional info section
    additionalInfo.style.display = 'block';
}

/**
 * Formats Unix timestamp to readable time
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - Formatted time (HH:MM AM/PM)
 */
function formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
}

// ==========================================
// NEW FEATURE: RECENT SEARCHES
// ==========================================
/**
 * Saves a city to recent searches in localStorage
 * @param {string} city - City name to save
 */
function saveRecentSearch(city) {
    let searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    
    // Remove if already exists
    searches = searches.filter(s => s.toLowerCase() !== city.toLowerCase());
    
    // Add to beginning
    searches.unshift(city);
    
    // Keep only last 5 searches
    searches = searches.slice(0, 5);
    
    // Save to localStorage
    localStorage.setItem('recentSearches', JSON.stringify(searches));
    
    // Update UI
    displayRecentSearches();
}

/**
 * Displays recent searches as clickable chips
 */
function displayRecentSearches() {
    const searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    const chipsContainer = document.querySelector('.search-chips');
    
    if (!chipsContainer) return;
    
    if (searches.length === 0) {
        chipsContainer.innerHTML = '<p style="color: rgba(255,255,255,0.7); font-size: 0.9rem;">No recent searches</p>';
        return;
    }
    
    chipsContainer.innerHTML = searches.map(city => `
        <div class="chip" onclick="searchFromChip('${city}')">
            <span>🏙️ ${city}</span>
            <span class="remove-chip" onclick="event.stopPropagation(); removeSearch('${city}')">✕</span>
        </div>
    `).join('');
}

/**
 * Search weather from a chip click
 * @param {string} city - City name to search
 */
function searchFromChip(city) {
    cityInput.value = city;
    getWeatherData(city);
}

/**
 * Remove a search from recent searches
 * @param {string} city - City to remove
 */
function removeSearch(city) {
    let searches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    searches = searches.filter(s => s.toLowerCase() !== city.toLowerCase());
    localStorage.setItem('recentSearches', JSON.stringify(searches));
    displayRecentSearches();
}

// ==========================================
// NEW FEATURE: GEOLOCATION
// ==========================================
const locationBtn = document.querySelector('.location-btn');

if (locationBtn) {
    locationBtn.addEventListener('click', () => {
        if (!navigator.geolocation) {
            displayError('Geolocation is not supported by your browser');
            return;
        }
        
        // Show loading state
        locationBtn.innerHTML = '<span>⌛</span> Getting location...';
        locationBtn.disabled = true;
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                getWeatherByCoordinates(latitude, longitude);
            },
            (error) => {
                displayError('Unable to get your location. Please search manually.');
                locationBtn.innerHTML = '<span>📍</span> Use My Location';
                locationBtn.disabled = false;
            }
        );
    });
}

/**
 * Fetches weather data by coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 */
async function getWeatherByCoordinates(lat, lon) {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        displayError("Enter your OpenWeatherMap API key above to search for weather.");
        locationBtn.innerHTML = '<span>📍</span> Use My Location';
        locationBtn.disabled = false;
        return;
    }
    
    card.innerHTML = '<div class="loading">Fetching weather data</div>';

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${encodeURIComponent(apiKey)}&units=${currentUnit}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error("Invalid API key. Check your OpenWeatherMap key and try again.");
            }
            throw new Error("Unable to fetch weather data");
        }

        const data = await response.json();
        displayWeatherInfo(data);
    } catch (error) {
        displayError(error.message);
    } finally {
        locationBtn.innerHTML = '<span>📍</span> Use My Location';
        locationBtn.disabled = false;
    }
}

// ==========================================
// NEW FEATURE: TEMPERATURE UNIT TOGGLE
// ==========================================
let currentUnit = 'metric'; // Default to Celsius

const unitButtons = document.querySelectorAll('.unit-btn');

unitButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        unitButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update current unit
        currentUnit = btn.dataset.unit;
        
        // Re-fetch weather if there's a current city
        const currentCity = cityInput.value;
        if (currentCity) {
            getWeatherData(currentCity);
        }
    });
});

// Initialize recent searches on page load
window.addEventListener('load', () => {
    displayRecentSearches();
});

// ==========================================
// ADDITIONAL FEATURE: ENTER KEY SUPPORT
// ==========================================
// Allow users to press Enter in the input field to submit
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        weatherForm.dispatchEvent(new Event("submit"));
    }
});

// ==========================================
// STEP 7: PARALLAX EFFECT ON SCROLL
// ==========================================
/**
 * Creates a subtle parallax effect on scroll (removed aggressive tilt for full page)
 */
const container = document.querySelector('.container');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-shape');
    
    parallaxElements.forEach((element, index) => {
        const speed = (index + 1) * 0.1;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ==========================================
// STEP 8: ADD PARALLAX EFFECT TO CARDS
// ==========================================
/**
 * Adds parallax movement to explanation cards
 */
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.card-hover-3d');
    
    cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // Only apply if mouse is near the card
        const distance = Math.sqrt(x * x + y * y);
        if (distance < 500) {
            const moveX = (x / rect.width) * 10;
            const moveY = (y / rect.height) * 10;
            
            card.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
    });
});

// ==========================================
// STEP 9: ADD SMOOTH SCROLL ANIMATION
// ==========================================
/**
 * Adds fade-in animation to elements as they scroll into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all explanation cards
window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.explanation-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// ==========================================
// STEP 10: ADD BUTTON CLICK RIPPLE EFFECT
// ==========================================
/**
 * Creates a ripple effect when clicking the search button
 */
const searchBtn = document.querySelector('.search-btn');

searchBtn.addEventListener('click', function(e) {
    // Create ripple element
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    
    // Position ripple at click location
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    // Add to button and remove after animation
    this.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

/* ============================================
   HOW THE CODE WORKS - FLOW SUMMARY:
   ============================================
   
   1. User enters a city name in the input field
   2. User clicks "Search" button or presses Enter
   3. Form submit event is triggered
   4. Page reload is prevented (preventDefault)
   5. Loading message is displayed
   6. getWeatherData() function is called with city name
   7. API request is made to OpenWeatherMap
   8. If successful:
      - Data is parsed from JSON
      - displayWeatherInfo() formats and shows the data
      - Appropriate emoji is added based on weather
   9. If error occurs:
      - Error is caught and displayed to user
   10. Input field is cleared for next search
   
   ADDITIONAL 3D FEATURES:
   - Mouse tracking for 3D tilt effect on container
   - Parallax movement on cards
   - Scroll animations for cards
   - Ripple effect on button clicks
   - Floating shapes in background
   - Animated clouds
   - Glassmorphism effects throughout
   
   ============================================ */