# Front-End Learning Journey

A growing collection of hands-on exercises and small projects documenting my
journey with web development, from JavaScript fundamentals to DOM programming,
browser APIs, and React.

## What you'll find

| Area | Topics and examples |
| --- | --- |
| [03-js-basics](03-js-basics/) | Variables, data types, operators, conditions, input, and introductory JavaScript |
| [04-js-beginner](04-js-beginner/) | Functions, arrays, loops, and small interactive projects such as the [Dice demo](04-js-beginner/Dice.html) and [Number Guessing Game](04-js-beginner/numguess.html) |
| [01-html-basics](01-html-03-js-basics/) | HTML structure, forms, links, lists, and tables |
| [02-css-basics](02-css-03-js-basics/) | Selectors, layout, flexbox, positioning, transitions, and animation |
| [05-dom-and-events](05-dom-and-events/) | DOM selection, events, class lists, image sliders, and browser-based projects |
| [06-dom-and-async-notes](06-dom-and-async-notes/) | DOM and asynchronous JavaScript examples, guides, and reference notes |
| [07-async-and-apis](07-async-and-apis/) | Promises, `async`/`await`, Fetch, JSON, and the [Weather App](07-async-and-apis/Weather.html) |
| [08-advanced-js](08-advanced-js/) | Objects, classes, inheritance, closures, dates, and timers |
| [10-react-demos](10-react-demos/) | Focused React practice apps: tasks, a clock, a color picker, and list rendering |
| [09-react-starter](09-react-starter/) | An early React and Vite starter project |

Most examples are standalone HTML pages paired with JavaScript and, where
needed, CSS. Open an HTML file in a browser to explore it. Each React app uses
its own Vite development server.

## Run a React app

```bash
cd 10-react-demos/Task-Tracker
npm install
npm run dev
```

Run `npm run lint` and `npm run build` from that app's directory to check it.
The same scripts are available in the other React demos.

## Explore the React demos

- [Task Tracker](10-react-demos/Task-Tracker/README.md) â€” task categories, priorities, filters, editing, and local storage
- [Digital Clock](10-react-demos/Digital-Clock/README.md) â€” live time, date, time zone, and seconds toggle
- [Color Picker](10-react-demos/Color-Picker/README.md) â€” controlled color input and live preview
- [List Rendering](10-react-demos/List-Rendering/README.md) â€” render, filter, and sort data through reusable components

## Explore the HTML and CSS examples

The [HTML examples](01-html-03-js-basics/) and [CSS examples](02-css-03-js-basics/) are small
standalone lessons. Each folder README links to representative files.

## Weather app setup

The weather demo requires your own OpenWeatherMap API key. Enter it in the
password field in the app; the project does not include or save a key. See the
[API key setup guide](07-async-and-apis/API_KEY_SETUP.md) for details.

## Learning in progress

This repository is a record of practice, experiments, and projects as I keep
building my front-end skills. I plan to continue improving the projects,
accessibility, responsive layouts, and code organization as I learn.

For more of my work, visit my [GitHub profile](https://github.com/rudrasingh-io).


