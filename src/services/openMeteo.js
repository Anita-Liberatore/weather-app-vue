const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

const CURRENT_FIELDS = [
  'temperature_2m',
  'apparent_temperature',
  'relative_humidity_2m',
  'precipitation',
  'weather_code',
  'wind_speed_10m',
]
const HOURLY_FIELDS = ['temperature_2m', 'weather_code']
const DAILY_FIELDS = ['weather_code', 'temperature_2m_max', 'temperature_2m_min']

export class ApiError extends Error {
  constructor(message, { status, cause } = {}) {
    super(message, { cause })
    this.name = 'ApiError'
    this.status = status
  }
}

async function getJson(baseUrl, params, signal) {
  let response
  try {
    response = await fetch(`${baseUrl}?${new URLSearchParams(params)}`, { signal })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError('Network request failed', { cause: error })
  }

  if (!response.ok) {
    throw new ApiError(`Request failed with status ${response.status}`, { status: response.status })
  }

  return response.json()
}

export async function searchLocations(query, { signal, count = 5 } = {}) {
  const { results = [] } = await getJson(GEOCODING_URL, { name: query, count, language: 'en', format: 'json' }, signal)

  return results.map(({ id, name, admin1, country, latitude, longitude }) => ({
    id,
    name,
    region: admin1,
    country,
    latitude,
    longitude,
  }))
}

export function fetchForecast({ latitude, longitude }, { signal } = {}) {
  return getJson(
    FORECAST_URL,
    {
      latitude,
      longitude,
      current: CURRENT_FIELDS.join(','),
      hourly: HOURLY_FIELDS.join(','),
      daily: DAILY_FIELDS.join(','),
      timezone: 'auto',
      forecast_days: 7,
    },
    signal,
  )
}
