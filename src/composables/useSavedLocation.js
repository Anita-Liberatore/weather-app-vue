import { computed } from 'vue'
import { joinParts } from '@/utils/format'
import { usePersistentState } from './usePersistentState'

const STORAGE_KEY = 'weather-now:location'

const DEFAULT_LOCATION = Object.freeze({ name: 'Berlin', country: 'Germany', latitude: 52.52, longitude: 13.41 })

const isCoordinate = (value, limit) => typeof value === 'number' && Math.abs(value) <= limit

const isLocation = (value) => isCoordinate(value?.latitude, 90) && isCoordinate(value?.longitude, 180)

export function useSavedLocation() {
  const location = usePersistentState(STORAGE_KEY, DEFAULT_LOCATION, isLocation)

  const locationLabel = computed(() => joinParts(location.value.name, location.value.country) || 'Selected location')

  function setLocation({ name, country, latitude, longitude }) {
    location.value = { name, country, latitude, longitude }
  }

  return { location, locationLabel, setLocation }
}
