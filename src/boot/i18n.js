import { createI18n } from 'vue-i18n'
import { locale } from 'src/store/locale'

// Import your locale messages
import en from 'src/locales/en'
import de from 'src/locales/de'

const messages = {
  'en-US': en,
  'de-DE': de,
}

const i18n = createI18n({
  legacy: false, // Use Composition API
  locale: locale.value, // Set the initial locale
  fallbackLocale: 'de-DE', // Fallback locale
  globalInjection: true,
  messages,
})

export default ({ app }) => {
  // Tell app to use the I18n instance
  app.use(i18n)
}

export { i18n }
