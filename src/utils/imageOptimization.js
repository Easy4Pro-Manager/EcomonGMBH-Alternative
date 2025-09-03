export const createImageSrcSet = (basePath, sizes = [400, 800, 1200]) => {
  return sizes.map((size) => `${basePath}?w=${size} ${size}w`).join(', ')
}

export const getOptimizedImageUrl = (path, width, quality = 80) => {
  return `/_next/image?url=${encodeURIComponent(path)}&w=${width}&q=${quality}`
}
