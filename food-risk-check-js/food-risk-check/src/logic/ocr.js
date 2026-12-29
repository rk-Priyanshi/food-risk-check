// Owner: A. Image -> text, inside the browser. The photo is not uploaded.
// Tesseract.js downloads its engine and English data on first use (needs internet).
import { createWorker } from 'tesseract.js'

export async function imageToText(file) {
  const worker = await createWorker('eng')
  try {
    const { data } = await worker.recognize(file)
    return data.text.trim()
  } finally {
    await worker.terminate()
  }
}
