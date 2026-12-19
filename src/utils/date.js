export function parseLocalDateTime(iso) {
  const [datePart, timePart = '00:00'] = iso.split('T')
  const [year, month, day] = datePart.split('-').map(Number)
  const [hours, minutes] = timePart.split(':').map(Number)
  return new Date(Date.UTC(year, month - 1, day, hours, minutes))
}

function createDateFormatter(options) {
  const formatter = new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' })
  return (iso) => formatter.format(parseLocalDateTime(iso))
}

export const formatFullDate = createDateFormatter({ weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })
export const formatWeekdayShort = createDateFormatter({ weekday: 'short' })
export const formatWeekdayLong = createDateFormatter({ weekday: 'long' })
export const formatHour = createDateFormatter({ hour: 'numeric', hour12: true })
