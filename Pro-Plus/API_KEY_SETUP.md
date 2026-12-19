# Weather app API key setup

The weather demo uses OpenWeatherMap's Current Weather API. It does not include
or save an API key.

1. Create your own account and key at [OpenWeatherMap](https://openweathermap.org/api).
2. Open `Weather.html` in a browser.
3. Enter your key in the password field above the city search, then search for a city or use your location.

The key is held only in the page while it is open; it is not saved to browser
storage or project files. The browser must send the key to OpenWeatherMap, so
it is visible in that request. Use only a key you own, restrict it with your
provider where possible, and rotate any key that has been exposed. Do not put
real keys in source code or commit them to GitHub. Production applications
should call external APIs through a server that keeps credentials private.
