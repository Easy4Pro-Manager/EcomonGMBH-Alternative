import { locale } from 'src/store/locale'

/**
 * Constructs a localized URL path based on the current locale.
 * @param {string} path - The base path (e.g., '/', '/about', or '' for the root).
 * @returns {string} The localized path (e.g., '/en', '/about/en', or '/').
 */
export function getLocalizedPath(path) {
  const suffix = locale.value === 'en-US' ? '/en' : ''

  const basePath = path === '/' || path === '' ? '' : path

  const localizedPath = `${basePath}${suffix}`

  return localizedPath || '/'
}

/**
 * Navigates to a given page using Vue Router, automatically applying the correct locale suffix.
 * @param {object} router - The Vue Router instance obtained from useRouter().
 * @param {string} path - The base path to navigate to (e.g., '/', '/about').
 */
export function goToPage(router, path) {
  const localizedPath = getLocalizedPath(path)
  router.push(localizedPath)
}

/**
 * Extracts the base, non-localized path from a full path.
 * e.g., '/about/en' -> '/about', '/contact' -> '/contact', '/en' -> '/'
 * @param {string} fullPath - The current, potentially localized path.
 * @returns {string} The base, non-localized path.
 */
export function getBasePath(fullPath) {
  if (fullPath.endsWith('/en')) {
    const basePath = fullPath.slice(0, -3)
    return basePath || '/'
  }
  return fullPath
}
