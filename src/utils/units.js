import { roundTo, roundToInteger } from './format'

const celsiusToFahrenheit = (celsius) => (celsius * 9) / 5 + 32
const kmhToMph = (kmh) => kmh * 0.621371
const mmToInches = (mm) => mm / 25.4

export const METRIC = Object.freeze({ temperature: 'celsius', wind: 'kmh', precipitation: 'mm' })
export const IMPERIAL = Object.freeze({ temperature: 'fahrenheit', wind: 'mph', precipitation: 'in' })

export const UNIT_FORMATTERS = Object.freeze({
  celsius: (celsius) => `${roundToInteger(celsius)}°`,
  fahrenheit: (celsius) => `${roundToInteger(celsiusToFahrenheit(celsius))}°`,
  kmh: (kmh) => `${roundToInteger(kmh)} km/h`,
  mph: (kmh) => `${roundToInteger(kmhToMph(kmh))} mph`,
  mm: (mm) => `${roundTo(mm, 1)} mm`,
  in: (mm) => `${roundTo(mmToInches(mm), 2)} in`,
})

export const UNIT_OPTIONS = Object.freeze([
  {
    category: 'temperature',
    label: 'Temperature',
    options: [
      { value: 'celsius', label: 'Celsius (°C)' },
      { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
    ],
  },
  {
    category: 'wind',
    label: 'Wind Speed',
    options: [
      { value: 'kmh', label: 'km/h' },
      { value: 'mph', label: 'mph' },
    ],
  },
  {
    category: 'precipitation',
    label: 'Precipitation',
    options: [
      { value: 'mm', label: 'Millimeters (mm)' },
      { value: 'in', label: 'Inches (in)' },
    ],
  },
])
