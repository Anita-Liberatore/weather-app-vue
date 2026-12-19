import { onScopeDispose, ref, shallowRef } from 'vue'

export function useAsyncTask(task) {
  const status = ref('idle')
  const data = shallowRef(null)
  const error = shallowRef(null)
  let controller = null

  function cancel() {
    controller?.abort()
    controller = null
  }

  function reset() {
    cancel()
    status.value = 'idle'
    data.value = null
    error.value = null
  }

  async function run(...args) {
    cancel()
    controller = new AbortController()
    const { signal } = controller

    status.value = 'pending'
    error.value = null

    try {
      const result = await task(signal, ...args)
      data.value = result
      status.value = 'success'
    } catch (err) {
      if (signal.aborted) return
      data.value = null
      error.value = err
      status.value = 'error'
    }
  }

  onScopeDispose(cancel)

  return { status, data, error, run, reset }
}
