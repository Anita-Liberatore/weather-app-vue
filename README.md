# Frontend Mentor - Weather app solution

This is a solution to the [Weather app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49), built with **Vue 3** and **Vite**, using the free [Open-Meteo](https://open-meteo.com/) API, and deployed on **Vercel**.

**[Live demo →](https://weather-app-vue-alpha.vercel.app/)**

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Why Vue.js](#why-vuejs)
  - [Project structure](#project-structure)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Search for weather information by entering a location in the search bar
- View current weather conditions including temperature, weather icon, and location details
- See additional weather metrics like "feels like" temperature, humidity percentage, wind speed, and precipitation amounts
- Browse a 7-day weather forecast with daily high/low temperatures and weather icons
- View an hourly forecast showing temperature changes throughout the day
- Switch between different days of the week using the day selector in the hourly forecast section
- Toggle between Imperial and Metric measurement units via the units dropdown
- Switch between specific temperature units (Celsius and Fahrenheit) and measurement units for wind speed (km/h and mph) and precipitation (millimeters and inches) via the units dropdown
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

Extra features I added:

- Live search suggestions while typing (debounced), fully usable with the keyboard
- Loading, "no results" and API error states, with a retry button
- Unit preferences and the last searched city are remembered between visits
- Times and dates are shown in the searched location's local time zone
- A 404 page for unknown routes

### Screenshot

![Weather Now app showing the current weather, daily and hourly forecast for Berlin](./screenshot.jpg)

### Links

- Solution URL: [GitHub repository](https://github.com/Anita-Liberatore/weather-app-vue)
- Live Site URL: [weather-app-vue-alpha.vercel.app](https://weather-app-vue-alpha.vercel.app/)

## My process

### Built with

- [Vue 3](https://vuejs.org/) with `<script setup>` and the Composition API
- [Vue Router](https://router.vuejs.org/) for the home page and a lazy-loaded 404 page
- [Vite](https://vite.dev/) as dev server and build tool
- [Open-Meteo](https://open-meteo.com/) Geocoding and Forecast APIs (no API key needed)
- Plain CSS: custom properties as design tokens, Flexbox, CSS Grid, scoped component styles
- Mobile-first workflow
- Semantic HTML and WAI-ARIA patterns (menu button, combobox)
- [Vercel](https://vercel.com/) for hosting

### Why Vue.js

I chose Vue because it fits an app of this size really well:

- **Single File Components** keep the template, logic and styles of each piece of UI together, so the dashboard splits naturally into small reusable components (cards, dropdowns, buttons, forecast rows).
- **The Composition API** lets me move stateful logic out of components into composables (`useWeather`, `useLocationSearch`, `useUnits`…), which keeps components short and makes the logic easy to reuse.
- **Fine-grained reactivity** means a unit change re-formats every value on screen without any extra code: the API is always called in metric and the conversion happens on the client.
- **No heavy setup**: Vite plus plain CSS was enough, without a UI library or a state-management library.

### Project structure

```
src/
├── assets/        fonts and images
├── components/
│   ├── ui/        generic building blocks (BaseButton, BaseDropdown, DropdownItem…)
│   ├── layout/    header
│   ├── search/    search bar with suggestions
│   ├── units/     units menu
│   ├── weather/   current weather, metrics, daily and hourly forecast
│   └── feedback/  error state
├── composables/   reusable stateful logic (weather, search, units, saved location…)
├── router/        routes
├── services/      Open-Meteo API calls
├── styles/        tokens, fonts and base styles
├── utils/         pure helpers (dates, units, formatting, weather codes)
└── views/         pages (Home, Not found)
```

### What I learned

**Cancelling outdated requests.** When the user types quickly or switches city, older responses can arrive after newer ones. The `useAsyncTask` composable wraps every request with an `AbortController`, so starting a new request cancels the previous one (simplified excerpt):

```js
async function run(...args) {
  cancel()
  controller = new AbortController()
  const { signal } = controller

  status.value = 'pending'
  error.value = null

  try {
    data.value = await task(signal, ...args)
    status.value = 'success'
  } catch (err) {
    if (signal.aborted) return
    data.value = null
    error.value = err
    status.value = 'error'
  }
}
```

Pending requests are also cancelled when the component is unmounted, thanks to `onScopeDispose`.

**Persisting state with one composable.** Units and the last searched city both live in `localStorage`. Instead of repeating the read/validate/save logic, `usePersistentState` returns a ref that loads a validated value and saves every change:

```js
const preferences = usePersistentState('weather-now:units', { ...METRIC }, isValidPreferences)
```

**Local time zones.** Open-Meteo returns times in the location's time zone (`timezone=auto`). Parsing and formatting them in UTC keeps the displayed hours correct for the searched city, wherever the user is.

**Accessible custom controls.** The units and day dropdowns follow the WAI-ARIA menu button pattern (arrow keys, Home/End, Escape, focus returning to the trigger), and the search bar follows the combobox pattern with `aria-activedescendant`.

### Continued development

- Add unit tests for the utilities and composables with [Vitest](https://vitest.dev/)
- Use the browser's geolocation to show the user's location on the first visit
- Add favorite locations and a comparison view

### Useful resources

- [Vue.js guide](https://vuejs.org/guide/introduction.html) - especially the sections on composables and reactivity
- [Open-Meteo docs](https://open-meteo.com/en/docs) - forecast parameters and WMO weather codes
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/) - menu button and combobox patterns

## Getting started

Requires [Node.js](https://nodejs.org/) 20.19+ or 22.12+.

```bash
npm install
npm run dev       # start the dev server on http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Deployment

The app is deployed on [Vercel](https://vercel.com/), which detects Vite automatically (build command `npm run build`, output folder `dist`). Every push to `main` triggers a new deployment.

`vercel.json` rewrites every path to `index.html`, so Vue Router can handle unknown URLs and show its own 404 page.

## Author

- GitHub - [Anita Liberatore](https://github.com/Anita-Liberatore)
- Live project - [weather-app-vue-alpha.vercel.app](https://weather-app-vue-alpha.vercel.app/)
