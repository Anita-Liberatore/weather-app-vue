import { computed, onScopeDispose, ref, watch } from 'vue'
import { searchLocations } from '@/services/openMeteo'
import { useAsyncTask } from './useAsyncTask'

const findPlaces = (signal, term) => searchLocations(term, { signal })

export function useLocationSearch({ debounceMs = 300, minLength = 2 } = {}) {
  const query = ref('')
  const isDebouncing = ref(false)
  const { status, data, run, reset } = useAsyncTask(findPlaces)

  const results = computed(() => data.value ?? [])
  const isSearching = computed(() => isDebouncing.value || status.value === 'pending')

  let timer = null

  function clearTimer() {
    clearTimeout(timer)
    isDebouncing.value = false
  }

  watch(query, (value) => {
    const term = value.trim()
    clearTimer()

    if (term.length < minLength) {
      reset()
    } else {
      isDebouncing.value = true
      timer = setTimeout(() => {
        isDebouncing.value = false
        run(term)
      }, debounceMs)
    }
  })

  async function searchNow() {
    clearTimer()
    const term = query.value.trim()
    if (term) await run(term)
  }

  onScopeDispose(clearTimer)

  return { query, results, status, isSearching, searchNow }
}
