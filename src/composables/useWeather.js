import { fetchForecast } from '@/services/openMeteo'
import { normalizeForecast } from '@/utils/forecast'
import { useAsyncTask } from './useAsyncTask'

const loadForecast = async (signal, location) => normalizeForecast(await fetchForecast(location, { signal }))

export function useWeather() {
  const { status, data, error, run } = useAsyncTask(loadForecast)
  return { status, forecast: data, error, load: run }
}
