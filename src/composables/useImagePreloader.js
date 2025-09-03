export function useImagePreloader() {
  const preloadedImages = new Set()

  const preloadImage = (src) => {
    if (preloadedImages.has(src) || !src) return Promise.resolve()

    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        preloadedImages.add(src)
        resolve()
      }
      img.onerror = reject
      img.src = src
    })
  }

  const preloadImages = (srcs) => {
    return Promise.all(srcs.filter(Boolean).map(preloadImage))
  }

  return {
    preloadImage,
    preloadImages,
  }
}
