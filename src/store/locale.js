import { ref } from 'vue'

export const locale = ref('de-DE')
export function setLocale(newLocale) {
  locale.value = newLocale
}
