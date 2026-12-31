import { useState } from 'react'
import ProfileForm from './components/ProfileForm.jsx'
import Scanner from './components/Scanner.jsx'

const EMPTY = { allergens: [], diet: 'none', lactose: false, conditions: [], medicines: [] }
function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage unavailable */ } }
function loadProfile() {
  const p = readStorage('profile', {})
  return { ...EMPTY, ...p, allergens: Array.isArray(p.allergens) ? [...new Set(p.allergens.flatMap(a => a === 'nut' ? ['peanut', 'tree_nut'] : [a]))] : [],
    conditions: Array.isArray(p.conditions) ? p.conditions : [],
    medicines: Array.isArray(p.medicines) ? p.medicines : [] }
}
export default function App() {
  const [profile, setProfile] = useState(loadProfile)
  const [page, setPage] = useState('Home')
  const [history, setHistory] = useState(() => { const h = readStorage('assessments', []); return Array.isArray(h) ? h : [] })
  const [initialText, setInitialText] = useState('')
  const update = p => { setProfile(p); save('profile', p) }
  const navigate = p => { setInitialText(''); setPage(p) }
  const record = (text, level) => {
    const next = [{ text, level, date: new Date().toISOString() }, ...history].slice(0, 20)
    setHistory(next); save('assessments', next)
  }
  return <div className="app-shell">
    <header className="topbar"><div className="top-inner">
      <button className="brand" onClick={() => navigate('Home')}><span className="brand-mark" aria-hidden="true">✳</span><span>Food Risk Check<small>Label companion</small></span></button>
      <nav aria-label="Main navigation">{['Home','Scan','Profile','History'].map(p =>
        <button key={p} className={page === p ? 'active' : ''} aria-current={page === p ? 'page' : undefined} onClick={() => navigate(p)}>{p}</button>)}</nav>
    </div></header>
    <main>
      {page === 'Home' && <>
        <section className="hero">
          <div className="hero-copy"><span className="eyebrow">YOUR FOOD COMPANION</span>
            <h1>Know what’s in<br />your food.</h1>
            <p>Check ingredient labels against your allergies, diet and health preferences with a clear, personal assessment.</p>
            <div className="actions"><button onClick={() => navigate('Scan')}>▣ &nbsp; Scan food</button><button className="secondary" onClick={() => navigate('Profile')}>Set up profile</button></div>
          </div>
          <div className="hero-art" aria-hidden="true"><svg viewBox="0 0 280 240" fill="none">
            <circle cx="140" cy="120" r="95" fill="#d5eed7"/><circle cx="140" cy="120" r="75" fill="#fffdf1"/>
            <path d="M90 137c-14-32 10-63 46-67-2 35-17 63-46 67Z" fill="#45a36b"/>
            <path d="M112 153c-5-33 20-54 54-52-8 32-26 51-54 52Z" fill="#208456"/>
            <circle cx="169" cy="88" r="17" fill="#ef985f"/><circle cx="180" cy="132" r="13" fill="#e8bd55"/>
            <path d="M90 138l34-53m-12 69 42-42" stroke="#186c44" strokeWidth="3" strokeLinecap="round"/>
            <path d="M42 58l7-12 7 12-7 12Z" fill="#efbd62"/><circle cx="238" cy="181" r="8" fill="#75b78d"/>
          </svg></div>
        </section>
        <section className="home-steps"><span className="eyebrow">HOW IT WORKS</span><h2>A simpler label check</h2>
          <div className="step-grid">{[['01','Set your profile','Choose allergies and dietary preferences.','Profile'],['02','Add a label','Upload a photo or enter ingredients.','Scan'],['03','Review results','See which ingredients need attention.','History']].map(([n,t,d,p]) =>
            <button className="step" key={n} onClick={() => navigate(p)}><span className="step-number">{n}</span><strong>{t}</strong><small>{d}</small></button>)}</div>
        </section>
      </>}
      {page === 'Scan' && <Scanner key={initialText} profile={profile} onAssessment={record} initialText={initialText} />}
      {page === 'Profile' && <><h1 className="page-title">Your profile</h1><ProfileForm profile={profile} onChange={update} /></>}
      {page === 'History' && <section className="panel"><span className="eyebrow">ON THIS DEVICE</span><h1>Recent assessments</h1>
        {!history.length ? <><p className="muted">No assessments yet. Your checks will appear here.</p><button onClick={() => navigate('Scan')}>Scan a label</button></> :
          <><div className="history-list">{history.map((h, i) => <article key={i}><span className={'badge ' + h.level}>{h.level}</span>
            <small>{new Date(h.date).toLocaleString()}</small><p>{h.text.slice(0, 160)}</p>
            <button className="secondary" onClick={() => { setInitialText(h.text); setPage('Scan') }}>Review label</button></article>)}</div>
            <button className="secondary" onClick={() => { setHistory([]); save('assessments', []) }}>Clear history</button></>}
      </section>}
      <footer>Educational prototype · Check the actual package and consult a qualified professional for medical advice.</footer>
    </main>
  </div>
}

