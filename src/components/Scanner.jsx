import { useState } from 'react'
import { imageToText } from '../logic/ocr.js'
import { analyze } from '../logic/pipeline.js'
import PhotoReview from './PhotoReview.jsx'
import Report from './Report.jsx'

export const SAMPLE = 'Ingredients: whole wheat flour, sugar, skimmed milk powder, sesame seeds, salt. May contain peanuts.'
export default function Scanner({ profile, onAssessment, initialText = '' }) {
  const [text, setText] = useState(initialText)
  const [file, setFile] = useState(null)
  const [progress, setProgress] = useState(null)
  const [status, setStatus] = useState('')
  const [report, setReport] = useState(null)
  const busy = progress !== null

  function selectFile(e) {
    const next = e.target.files?.[0]
    e.target.value = ''
    if (!next) return
    if (!next.type.startsWith('image/')) { setStatus('Please select an image file.'); return }
    if (next.size > 20 * 1024 * 1024) { setStatus('Please choose an image under 20 MB.'); return }
    setFile(next); setReport(null); setStatus('')
  }
  async function readPhoto(photo) {
    setProgress({ status: 'Loading OCR engine', progress: 0 }); setReport(null); setStatus('')
    try {
      const result = await imageToText(photo, setProgress)
      const { text: found, confidence } = result
      setText(found)
      if (!found) setStatus('No text found. Try a sharper crop or type the ingredients.')
      else if (confidence < 70) setStatus(`Hard to read (${confidence}% OCR confidence). Compare every word with the package, or retake the photo.`)
      else setStatus('Text extracted. Review and correct it before checking.')
    } catch {
      setStatus('Photo reading failed. Try again or enter the ingredients manually.')
    } finally { setProgress(null) }
  }
  function check() {
    const result = analyze(text, profile)
    setReport(result)
    if (result.level !== 'UNREADABLE') onAssessment?.(text, result.level)
    setStatus(result.level === 'UNREADABLE' ? 'Nothing was assessed.' : 'Assessment complete.')
  }
  function reset() { setText(''); setFile(null); setReport(null); setStatus('Scanner cleared.') }
  return <section className="scanner panel">
    <div className="section-heading"><div><span className="eyebrow">LABEL SCANNER</span><h2>Check a food label</h2></div></div>
    <p className="muted">Add a clear photo of the ingredients or type them below.</p>
    <div className="upload-row">
      <label className={'upload-button' + (busy ? ' disabled' : '')}>↑ Upload photo
        <input type="file" accept="image/*" disabled={busy} onChange={selectFile} />
      </label>
      <label className={'upload-button secondary' + (busy ? ' disabled' : '')}>◎ Use camera
        <input type="file" accept="image/*" capture="environment" disabled={busy} onChange={selectFile} />
      </label>
    </div>
    {file && <PhotoReview file={file} busy={busy} onRead={readPhoto} onRemove={() => setFile(null)} />}
    {busy && <div className="progress" role="status"><span>{progress.status} {Number.isFinite(progress.progress) ? Math.round(progress.progress * 100) + '%' : ''}</span>
      <progress max="1" value={Number.isFinite(progress.progress) ? progress.progress : undefined} /></div>}
    <div className="review-heading"><label htmlFor="ingredients">Ingredient text</label><button className="text-button" disabled={busy} onClick={() => { setText(SAMPLE); setFile(null); setReport(null); setStatus('Sample label loaded. Review it before checking.') }}>Try a sample label</button></div>
    <textarea id="ingredients" rows="6" placeholder="Paste or type the full ingredient list, including any ‘may contain’ statements…" value={text} disabled={busy} onChange={e => { setText(e.target.value); setReport(null); setStatus('') }} />
    <div className="actions"><button disabled={busy || !text.trim()} onClick={check}>Check my risk →</button><button className="secondary" disabled={busy} onClick={reset}>Clear</button></div>
    <p role="status" className="status">{status}</p>
    {report && <Report report={report} profile={profile} />}
  </section>
}