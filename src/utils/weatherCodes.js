const iconModules = import.meta.glob('../assets/images/icon-*.webp', { eager: true, import: 'default' })

const ICONS = Object.fromEntries(
  Object.entries(iconModules).map(([path, url]) => [path.match(/icon-(.+)\.webp$/)[1], url]),
)

const GROUPS = [
  { codes: [0], icon: 'sunny', label: 'Clear sky' },
  { codes: [1, 2], icon: 'partly-cloudy', label: 'Partly cloudy' },
  { codes: [3], icon: 'overcast', label: 'Overcast' },
  { codes: [45, 48], icon: 'fog', label: 'Fog' },
  { codes: [51, 53, 55, 56, 57], icon: 'drizzle', label: 'Drizzle' },
  { codes: [61, 63, 65, 66, 67, 80, 81, 82], icon: 'rain', label: 'Rain' },
  { codes: [71, 73, 75, 77, 85, 86], icon: 'snow', label: 'Snow' },
  { codes: [95, 96, 99], icon: 'storm', label: 'Thunderstorm' },
]

const GROUP_BY_CODE = new Map(GROUPS.flatMap((group) => group.codes.map((code) => [code, group])))
const FALLBACK_GROUP = GROUPS[2]

export function getWeatherInfo(code) {
  const { icon, label } = GROUP_BY_CODE.get(code) ?? FALLBACK_GROUP
  return { src: ICONS[icon], label }
}
