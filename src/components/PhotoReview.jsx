import { useEffect, useState } from 'react'
import { preparePhoto } from '../logic/photo.js'

const FULL = { x: 0, y: 0, width: 1, height: 1 }

export default function PhotoReview({ file, busy, onRead, onRemove }) {
  const [url, setUrl] = useState('')
  const [image, setImage] = useState(null)
  const [crop, setCrop] = useState(FULL)
  const [contrast, setContrast] = useState(false)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file)
    setUrl(objectUrl)
    setImage(null)
    setCrop(FULL)
    setError('')
    const img = new Image()
    img.onload = () => setImage(img)
    img.onerror = () => setError('This image could not be opened. Try a JPG or PNG.')
    img.src = objectUrl
    return () => { img.onload = null; img.onerror = null; URL.revokeObjectURL(objectUrl) }
  }, [file])
  useEffect(() => {
    if (!image) return
    try { setPreview(preparePhoto(image, crop, contrast).toDataURL('image/png')); setError('') }
    catch { setError('Unable to prepare the image. Try another photo.') }
  }, [image, crop, contrast])
  function adjust(field, value) {
    const next = { ...crop, [field]: Number(value) / 100 }
    next.width = Math.min(next.width, 1 - next.x)
    next.height = Math.min(next.height, 1 - next.y)
    setCrop(next)
  }
  function read() {
    try { onRead(preparePhoto(image, crop, contrast)) }
    catch { setError('Unable to prepare the image. Try another photo.') }
  }
  return <div className="photo-review">
    <div className="preview-grid">
      <div><small>Original photo</small><div className="original"><img src={url || undefined} alt="Uploaded food label" />
        <span className="crop-box" style={{ left: crop.x * 100 + '%', top: crop.y * 100 + '%', width: crop.width * 100 + '%', height: crop.height * 100 + '%' }} />
      </div></div>
      <div><small>OCR preview</small>{preview && <img className="crop-preview" src={preview} alt="Cropped and processed label" />}</div>
    </div>
    <p className="muted">Adjust the crop to include the full ingredient list and allergen statements.</p>
    <div className="sliders">
      {Object.entries({ x: 'Left', y: 'Top', width: 'Width', height: 'Height' }).map(([field, label]) =>
        <label key={field}>{label} · {Math.round(crop[field] * 100)}%
          <input type="range" min={field === 'x' || field === 'y' ? 0 : 5} max={100} value={Math.round(crop[field] * 100)} disabled={busy} onChange={e => adjust(field, e.target.value)} />
        </label>)}
    </div>
    <label className="check"><input type="checkbox" checked={contrast} disabled={busy} onChange={e => setContrast(e.target.checked)} /> Enhance contrast</label>
    {error && <p role="alert">{error}</p>}
    <div className="actions"><button disabled={!image || busy || !!error} onClick={read}>Extract ingredients</button>
      <button className="secondary" disabled={busy} onClick={() => setCrop(FULL)}>Reset crop</button>
      <button className="text-button" disabled={busy} onClick={onRemove}>Remove photo</button></div>
  </div>
}

