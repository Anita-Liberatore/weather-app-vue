import { ref, watch } from 'vue'

function readStoredValue(key, fallback, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return isValid(value) ? value : fallback
  } catch {
    return fallback
  }
}

export function usePersistentState(key, fallback, isValid = () => true) {
  const state = ref(readStoredValue(key, fallback, isValid))

  watch(state, (value) => localStorage.setItem(key, JSON.stringify(value)), { deep: true })

  return state
}
