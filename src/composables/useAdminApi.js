import { useQuasar } from 'quasar'

const EN_LOCALE = 'en-US'
const DE_LOCALE = 'de-DE'

export function useAdminApi() {
  const $q = useQuasar()

  const getAuthHeaders = () => {
    const token = sessionStorage.getItem('authToken')
    if (!token) {
      $q.notify({ type: 'negative', message: 'Authentication error. Please log in again.' })
      return null
    }
    return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
  }

  const apiFetch = async (url, options = {}) => {
    const headers = options.isPublic ? {} : getAuthHeaders()
    if (!options.isPublic && !headers) throw new Error('Authentication required.')

    try {
      const response = await fetch(url, { ...options, headers: { ...headers, ...options.headers } })
      const data = await response.json()
      if (!response.ok)
        throw new Error(data.message || `Request failed with status ${response.status}`)
      return data
    } catch (error) {
      $q.notify({ type: 'negative', message: error.message || 'A network error occurred.' })
      throw error
    }
  }

  const translateText = async (
    text,
    sourceLang,
    targetLang,
    isHtml = false,
    fieldType = 'text',
  ) => {
    try {
      if (!text || text.trim() === '' || (fieldType === 'keywords' && text === '')) {
        console.debug(`Skipping translation for empty ${fieldType}`)
        return ''
      }

      console.log('Translating:', text.substring(0, 100) + '...')

      const response = await apiFetch('/api/translate', {
        method: 'POST',
        body: JSON.stringify({
          text,
          sourceLang,
          targetLang,
          isHtml,
          fieldType,
        }),
      })

      console.debug(
        `Translated ${fieldType} from ${sourceLang} to ${targetLang}: "${response.translatedText.substring(0, 50)}..."`,
      )

      return response.translatedText
    } catch (error) {
      console.error(`Translation error for ${fieldType}:`, error)
      $q.notify({ type: 'negative', message: `Failed to translate ${fieldType}.` })
      throw error
    }
  }

  const login = async (password) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      const data = await response.json()
      if (!response.ok) {
        data.statusCode = response.status
        throw data
      }

      sessionStorage.setItem('authToken', data.token)
      $q.notify({ type: 'positive', message: 'Login successful!' })
      return data
    } catch (error) {
      throw error
    }
  }

  const sendNewsletter = (payload) => {
    apiFetch('/api/send-newsletter', { method: 'POST', body: JSON.stringify(payload) })
    $q.notify({ type: 'positive', message: 'Newsletter sent successfully!' })
  }

  return {
    login,
    translateText,
    sendNewsletter,
    EN_LOCALE,
    DE_LOCALE,
  }
}
