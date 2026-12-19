export function normalizeForecast({ current, hourly, daily }) {
  const days = daily.time.map((date, index) => ({
    date,
    code: daily.weather_code[index],
    max: daily.temperature_2m_max[index],
    min: daily.temperature_2m_min[index],
  }))

  const hoursByDate = Object.groupBy(
    hourly.time.map((time, index) => ({
      time,
      temperature: hourly.temperature_2m[index],
      code: hourly.weather_code[index],
    })),
    (hour) => hour.time.slice(0, 10),
  )

  return {
    current: {
      time: current.time,
      temperature: current.temperature_2m,
      feelsLike: current.apparent_temperature,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      precipitation: current.precipitation,
      code: current.weather_code,
    },
    days,
    hoursByDate,
  }
}

export function getHoursForDay({ current, hoursByDate }, date) {
  const hours = hoursByDate[date] ?? []
  if (date !== current.time.slice(0, 10)) return hours

  const currentHour = current.time.slice(0, 13)
  return hours.filter((hour) => hour.time.slice(0, 13) >= currentHour)
}
