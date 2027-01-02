// Crop coordinates are fractions of the original image.
export function cropRect(width, height, crop) {
  const x = Math.min(width - 1, Math.max(0, Math.round(width * crop.x)))
  const y = Math.min(height - 1, Math.max(0, Math.round(height * crop.y)))
  return { x, y, width: Math.max(1, Math.min(width - x, Math.round(width * crop.width))), height: Math.max(1, Math.min(height - y, Math.round(height * crop.height))) }
}
// Grayscale, stretch faded text to full black and white, and flip light-on-dark labels.
export function cleanPixels(px) {
  const count = new Array(256).fill(0)
  for (let i = 0; i < px.length; i += 4) {
    px[i] = Math.round(0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2])
    count[px[i]]++
  }
  const total = px.length / 4
  const percentile = p => { let seen = 0; return count.findIndex(n => (seen += n) >= total * p) }
  const low = percentile(0.02), range = Math.max(1, percentile(0.98) - low)
  const dark = percentile(0.5) < low + range / 2
  for (let i = 0; i < px.length; i += 4) {
    let v = Math.min(255, Math.max(0, ((px[i] - low) * 255) / range))
    if (dark) v = 255 - v
    px[i] = px[i + 1] = px[i + 2] = v
  }
}
export function preparePhoto(image, crop, contrast = false) {
  const rect = cropRect(image.naturalWidth, image.naturalHeight, crop)
  const canvas = document.createElement('canvas')
  const scale = Math.min(2, 2200 / Math.max(rect.width, rect.height))
  canvas.width = Math.max(1, Math.round(rect.width * scale))
  canvas.height = Math.max(1, Math.round(rect.height * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Image processing is unavailable')
  ctx.drawImage(image, rect.x, rect.y, rect.width, rect.height, 0, 0, canvas.width, canvas.height)
  if (contrast) {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
    cleanPixels(data.data)
    ctx.putImageData(data, 0, 0)
  }
  return canvas
}

