import { suggestAlternatives } from '../logic/alternatives.js'

const VERDICT = {
  HIGH: ['⛔', 'High risk', 'This conflicts with your profile.', 'Do not eat it unless you have checked the package and ruled out the warning.'],
  MODERATE: ['⚠️', 'Check carefully', 'There is a possible concern.', 'Read the package, and ask the maker or a health professional if unsure.'],
  LOW: ['✅', 'No conflicts found', 'Nothing matched in our limited database. This does not guarantee safety.', 'Still read the allergen statement on the package.'],
  INCOMPLETE: ['❔', 'Assessment incomplete', 'Some ingredients could not be assessed.', 'Check the unread words on the package, correct the text and run the check again.'],
  UNREADABLE: ['📷', 'Couldn’t read the ingredients', 'Nothing was assessed.', 'Crop to the ingredient list, retake the photo closer, or type the list.'],
}
const STATUS = { confirmed: 'Confirmed concern', possible: 'Possible concern', 'none found': 'Nothing found', 'not assessed': 'Not assessed' }
const ORDER = { confirmed: 0, possible: 1, 'not assessed': 2, 'none found': 3 }

function Finding({ finding: f }) {
  return <div className="finding">
    <p><span className={'badge ' + f.level}>{f.certainty === 'confirmed' ? 'Confirmed' : 'Possible'}</span> <strong>{f.ingredient}</strong></p>
    <p>{f.reason}</p>
    <details><summary>Why?</summary>
      <p>{f.chain.join(' → ')}</p>
      <small>Source: {f.source.startsWith('https://') ? <a href={f.source} target="_blank" rel="noreferrer">Reference</a> : f.source}</small>
    </details>
  </div>
}

export default function Report({ report, profile }) {
  const [icon, title, summary, next] = VERDICT[report.level]
  const readable = report.level !== 'UNREADABLE'
  const checks = [...report.checks].sort((a, b) => ORDER[a.status] - ORDER[b.status])
  const covered = new Set(checks.flatMap(c => c.findings))
  const others = report.findings.filter(f => !covered.has(f))
  const alternatives = suggestAlternatives(report, profile)
  const flagged = word => report.findings.filter(f => f.words.includes(word))

  return <div className="report" aria-live="polite">
    <div className={'verdict ' + report.level}>
      <span className="eyebrow">ASSESSMENT RESULT</span>
      <h2><span aria-hidden="true">{icon}</span> {title}</h2>
      <p>{summary}</p>
      {readable && <ul className="counts">
        {Object.entries(STATUS).map(([key, label]) => {
          const n = checks.filter(c => c.status === key).length
          return n ? <li key={key}><strong>{n}</strong> {label.toLowerCase()}</li> : null
        })}
      </ul>}
      <p><strong>Next step:</strong> {next}</p>
    </div>
    {!report.listFound && readable && <p role="alert">The ingredient list was not read. These warnings come from allergen statements only.</p>}

    {readable && <>
      <h3>Your profile</h3>
      {!checks.length && <p>Select allergies, diet or medicines in your profile for a personal check.</p>}
      <div className="cards">{checks.map(c => <article className={'card ' + c.status.replace(' ', '-')} key={c.name}>
        <h4>{c.name}</h4>
        <p className="state">{STATUS[c.status]}</p>
        {c.findings.map(f => <Finding finding={f} key={f.ingredient + f.reason} />)}
      </article>)}</div>
      {!!others.length && <><h3>Other warnings</h3>
        <div className="cards">{others.map(f => <article className="card possible" key={f.ingredient + f.reason}><Finding finding={f} /></article>)}</div></>}

      <h3>Ingredients on this label</h3>
      <p className="muted">{report.coverage.read} of {report.coverage.total} understood. ⚠ flagged · ? not understood</p>
      <ul className="chips-list">{report.matches.map((m, i) => {
        const hits = flagged(m.raw)
        const unread = !m.names.length || m.method === 'unclear'
        const kind = hits.some(f => f.level === 'HIGH') ? 'high' : hits.length ? 'maybe' : unread ? 'unread' : 'ok'
        return <li className={kind} key={i}>{hits.length ? '⚠ ' : unread ? '? ' : ''}{m.raw}</li>
      })}</ul>
      <details><summary>How each ingredient was read</summary>
        {report.matches.map((m, i) => <p key={i}>{m.raw} → {m.names.join(', ') || 'Unrecognised'} ({m.method})</p>)}
      </details>
    </>}

    {!!report.nutrition.values.length && <section className="unknown"><h3>Nutrition values read</h3>
      <small>{report.nutrition.basis}. Compare these with the package.</small>
      <div className="numbers">{report.nutrition.values.map(v => <p key={v.name}><strong>{v.lessThan ? '<' : ''}{v.amount} {v.unit}</strong><span>{v.name}</span></p>)}</div>
    </section>}
    {!!alternatives.length && <section className="unknown"><h3>Alternative ideas</h3><p>{alternatives.map(a => a.name).join(' · ')}</p><small>Check the label and cross-contact warnings for every product.</small></section>}
  </div>
}