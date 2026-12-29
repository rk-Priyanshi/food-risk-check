// Owner: C
import { useState } from 'react'
import { imageToText } from '../logic/ocr.js'
import { analyze } from '../logic/pipeline.js'
import Report from './Report.jsx'

export default function Scanner({ profile }) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState('')
  const [checked, setChecked] = useState(null) // the text that was last checked

  async function readPhoto(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setText('')
    setChecked(null)
    setStatus('Reading the label...')
    try {
      const result = await imageToText(file)
      setText(result)
      setStatus(result ? 'Correct any reading mistakes, then check.' : 'No text found. Try a closer, sharper photo.')
    } catch {
      setStatus('Could not read this photo. Check your internet, or type the ingredients.')
    }
  }
  const busy = status.startsWith('Reading')

  return (
    <section>
      <label>Photo of the ingredient list
        <input type="file" accept="image/*" onChange={readPhoto} disabled={busy} />
      </label>
      <p role="status">{status}</p>
      <label>Ingredient text
        <textarea rows="6" value={text} onChange={e => { setText(e.target.value); setChecked(null) }} />
      </label>
      <button onClick={() => setChecked(text)} disabled={busy || !text.trim()}>Check my risk</button>
      {checked && <Report report={analyze(checked, profile)} />}
    </section>
  )
}
