import { createWorker } from 'tesseract.js'

// Assets are served with the app, including on a GitHub Pages subpath.
export async function imageToText(file, onProgress = () => {}) {
  const base = new URL(import.meta.env.BASE_URL + 'ocr/', document.baseURI)
  onProgress({ status: 'Loading OCR engine', progress: 0 })
  const worker = await createWorker('eng', 1, {
    workerPath: new URL('worker.min.js', base).href,
    corePath: new URL('tesseract-core-lstm.wasm.js', base).href,
    langPath: base.href.replace(/\/$/, ''),
    workerBlobURL: false,
    logger: m => onProgress({ status: m.status, progress: m.progress })
  })
  try {
    const { data } = await worker.recognize(file)
    return { text: data.text.trim(), confidence: Math.round(data.confidence) }
  } finally {
    await worker.terminate()
  }
}
