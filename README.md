# Front-End Learning Journey

A growing collection of hands-on exercises and small projects documenting my
journey with web development, from JavaScript fundamentals to DOM programming,
browser APIs, and React.

## What you'll find

| Area | Topics and examples |
| --- | --- |
| [BASICS](BASICS/) | Variables, data types, operators, conditions, input, and introductory JavaScript |
| [BEGINNER](BEGINNER/) | Functions, arrays, loops, and small interactive projects such as the [Dice demo](BEGINNER/Dice.html) and [Number Guessing Game](BEGINNER/numguess.html) |
| [Pro](Pro/) | DOM selection, events, class lists, image sliders, and browser-based projects |
| [ToPro](ToPro/) | DOM and asynchronous JavaScript examples, guides, and reference notes |
| [Pro+](<Pro+/>) | Promises, `async`/`await`, Fetch, JSON, and the [Weather App](<Pro+/Weather.html>) |
| [VETRANE](VETRANE/) | Objects, classes, inheritance, closures, dates, and timers |
| [Render-List](Render-List/) | A React and Vite starter for practicing components, state, and the development workflow |

Most examples are standalone HTML pages paired with JavaScript and, where
needed, CSS. Open an HTML file in a browser to explore it. The React project
uses the local development server described below.

## Run the React project

```bash
cd Render-List
npm install
npm run dev
```

Useful checks from the `Render-List` directory:

```bash
npm run lint
npm run build
```

## Weather app setup

The weather demo requires your own OpenWeatherMap API key. Enter it in the
password field in the app; the project does not include or save a key. See the
[API key setup guide](<Pro+/API_KEY_SETUP.md>) for details.

## Learning in progress

This repository is a record of practice, experiments, and projects as I keep
building my front-end skills. I plan to continue improving the projects,
accessibility, responsive layouts, and code organization as I learn.

For more of my work, visit my [GitHub profile](https://github.com/2007-RPS).
