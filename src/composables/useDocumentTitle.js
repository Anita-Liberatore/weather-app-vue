import { toValue, watchEffect } from 'vue'

const APP_NAME = 'Weather Now'

export function useDocumentTitle(title) {
  watchEffect(() => {
    document.title = `${toValue(title)} | ${APP_NAME}`
  })
}
