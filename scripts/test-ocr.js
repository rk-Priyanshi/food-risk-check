import { createWorker } from 'tesseract.js'
import { fileURLToPath } from 'node:url'
const langPath = fileURLToPath(new URL('../public/ocr/', import.meta.url))
const fixture = fileURLToPath(new URL('../tests/fixtures/synthetic-label.png', import.meta.url))
const worker = await createWorker('eng', 1, { langPath, cacheMethod: 'none' })
try {
  const { data } = await worker.recognize(fixture)
  const text = data.text.toLowerCase()
  if (!['rice', 'milk', 'sesame'].every(word => text.includes(word))) {
    throw new Error('OCR did not recognise the expected ingredients: ' + data.text)
  }
  console.log('Local OCR smoke test passed.\n' + data.text)
} finally {
  await worker.terminate()
}
