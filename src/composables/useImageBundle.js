import { ref } from 'vue'

const iconModules = import.meta.glob('/src/assets/icons/*.{webp,png,jpg,svg}', {
  eager: true,
  import: 'default',
})

const criticalRootAssetModules = import.meta.glob(
  ['/src/assets/csrd-logo.webp', '/src/assets/vsme-logo.webp', '/src/assets/xbrl-logo.webp'],
  {
    eager: true,
    import: 'default',
  },
)

const allCriticalModules = { ...iconModules, ...criticalRootAssetModules }

const allLazyImageModules = import.meta.glob('/src/assets/**/*.{webp,png,jpg,svg}')

export function useImageBundle() {
  const imageCache = ref(new Map())

  /**
   * Gets a pre-loaded critical image URL. Checks /icons/ first, then the root /assets/. SYNCHRONOUS.
   * @param {string} imageName - The filename, e.g., 'my-icon.webp' or 'csrd-logo.webp'
   * @returns {string | null} The resolved image URL or null.
   */
  const getCriticalImage = (imageName) => {
    if (!imageName) return null

    // Construct paths for both possible locations
    const iconPath = `/src/assets/icons/${imageName}`
    const rootPath = `/src/assets/${imageName}`

    // Check the combined object for either path
    if (allCriticalModules[iconPath]) {
      return allCriticalModules[iconPath]
    }
    if (allCriticalModules[rootPath]) {
      return allCriticalModules[rootPath]
    }

    console.warn(
      `Critical image "${imageName}" not found. Ensure it's in /assets/icons/ or specified in the critical root glob.`,
    )
    return null
  }

  /**
   * Asynchronously loads any image from the /assets/ directory.
   */
  const getLazyImage = async (imagePathInAssets) => {
    if (!imagePathInAssets) return null
    const fullPath = `/src/assets/${imagePathInAssets}`

    if (imageCache.value.has(fullPath)) {
      return imageCache.value.get(fullPath)
    }

    const imageModuleLoader = allLazyImageModules[fullPath]
    if (!imageModuleLoader) {
      console.warn(`Lazy image module not found: ${fullPath}`)
      return null
    }

    try {
      const imageModule = await imageModuleLoader()
      const imageSrc = imageModule.default || imageModule
      imageCache.value.set(fullPath, imageSrc)
      return imageSrc
    } catch (error) {
      console.error(`Failed to load image: ${fullPath}`, error)
      return null
    }
  }

  return { getCriticalImage, getLazyImage }
}

export { useImagePreloader } from './useImagePreloader.js'
