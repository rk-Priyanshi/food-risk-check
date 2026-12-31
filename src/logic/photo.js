// Crop coordinates are fractions of the original image.
export function cropRect(width, height, crop) {
  const x = Math.min(width - 1, Math.max(0, Math.round(width * crop.x)))
  const y = Math.min(height - 1, Math.max(0, Math.round(height * crop.y)))
  return { x, y, width: Math.max(1, Math.min(width - x, Math.round(width * crop.width))), height: Math.max(1, Math.min(height - y, Math.round(height * crop.height))) }
}

export function preparePhoto(image, crop, contrast = false) {
  const rect = cropRect(image.naturalWidth, image.naturalHeight, crop)
  const canvas = document.createElement('canvas')
  const scale = Math.min(2, 2200 / Math.max(rect.width, rect.height))
  canvas.width = Math.max(1, Math.round(rect.width * scale))
  canvas.height = Math.max(1, Math.round(rect.height * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Image processing is unavailable')
  if (contrast) ctx.filter = 'grayscale(1) contrast(1.5)'
  ctx.drawImage(image, rect.x, rect.y, rect.width, rect.height, 0, 0, canvas.width, canvas.height)
  return canvas
}

