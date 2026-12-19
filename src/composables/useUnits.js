import { computed, readonly } from 'vue'
import { IMPERIAL, METRIC, UNIT_FORMATTERS, UNIT_OPTIONS } from '@/utils/units'
import { PLACEHOLDER, isMissing } from '@/utils/format'
import { usePersistentState } from './usePersistentState'

const STORAGE_KEY = 'weather-now:units'

const isValidPreferences = (value) =>
  UNIT_OPTIONS.every(({ category, options }) => options.some((option) => option.value === value?.[category]))

const preferences = usePersistentState(STORAGE_KEY, { ...METRIC }, isValidPreferences)

const isImperial = computed(() =>
  Object.entries(IMPERIAL).every(([category, value]) => preferences.value[category] === value),
)

function setUnit(category, value) {
  preferences.value[category] = value
}

function toggleSystem() {
  preferences.value = { ...(isImperial.value ? METRIC : IMPERIAL) }
}

const createFormatter = (category) => (value) =>
  isMissing(value) ? PLACEHOLDER : UNIT_FORMATTERS[preferences.value[category]](value)

const formatTemperature = createFormatter('temperature')
const formatWind = createFormatter('wind')
const formatPrecipitation = createFormatter('precipitation')

export function useUnits() {
  return {
    units: readonly(preferences),
    isImperial,
    setUnit,
    toggleSystem,
    formatTemperature,
    formatWind,
    formatPrecipitation,
  }
}
