# Weather app

This project is a browser-based weather demo built with HTML, CSS, and
JavaScript. It uses OpenWeatherMap's Current Weather API.

## Run it

1. Get an API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Open `Weather.html` in a browser.
3. Enter your key in the password field and search for a city. Location-based
   search requires browser location permission and a secure context such as
   `localhost` or HTTPS.

The key is kept only in the open page and is not saved in project files or
browser storage. Because this app runs entirely in the browser, the key is
visible to the API provider and in network requests. Use a key you own, restrict
it where possible, and never commit it. For production, keep credentials on a
server and make API requests from there.

## What it demonstrates

- Fetching API data with `async`/`await`
- Handling loading, network, invalid-key, and unknown-city states
- Updating the page with returned weather information
- Switching temperature units
- Requesting location permission for coordinate-based weather
- Responsive styling and CSS animation
