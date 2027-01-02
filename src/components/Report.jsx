import { suggestAlternatives } from '../logic/alternatives.js'
const MESSAGE = {
  HIGH: ['High risk', 'A potential conflict with your profile was found. Avoid the product until you have checked the label.'],
  MODERATE: ['Check carefully', 'A possible concern was found. Review the details and the package before eating.'],
  LOW: ['No conflicts found', 'No matching conflicts were found in this limited database. This does not guarantee safety.'],
  UNREADABLE: ['Couldn’t read the ingredients', 'No ingredient list was found, so nothing was assessed. Crop the photo to the ingredient list and allergen statement, retake it closer, or type the list.'],
  INCOMPLETE: ['Assessment incomplete', 'Some ingredients could not be assessed. Check the full label before eating.'],
}
const CATEGORIES = { allergy: 'Allergy alerts', diet: 'Dietary restrictions', condition: 'Health preferences', drug_food: 'Medicine considerations', additive: 'Ingredient combinations' }
export default function Report({ report, profile }) {
  const [title, description] = MESSAGE[report.level]
  const groups = Object.entries(CATEGORIES).map(([key, name]) => [name, report.findings.filter(f => f.category === key)]).filter(([, items]) => items.length)
  const alternatives = suggestAlternatives(report, profile)
  return <div className="report" aria-live="polite">
    <div className={'verdict ' + report.level}><span className="eyebrow">ASSESSMENT RESULT</span><h2>{title}</h2><p>{description}</p></div>
    {!report.listFound && report.level !== 'UNREADABLE' && <p role="alert">The ingredient list was not read. These warnings come from allergen statements only; other risks were not checked.</p>}
    {profile.diet !== 'none' && !!report.unknown.length && <p role="alert">Your {profile.diet} diet is not confirmed: {report.unknown.length} item(s) on this label could not be checked.</p>}
    {groups.map(([name, items]) => <section className="finding-group" key={name}><h3>{name}</h3>
      {items.map(f => <article key={f.ingredient + f.reason}><span className={'badge ' + f.level}>{f.level === 'HIGH' ? 'High' : 'Possible'}</span>
        <strong>{f.ingredient}</strong><p>{f.reason}</p><small>Source: {f.source.startsWith("https://") ? <a href={f.source} target="_blank" rel="noreferrer">Reference</a> : f.source}</small></article>)}
    </section>)}
    {!!report.unknown.length && <div className="unknown"><strong>Not recognised</strong><p>{report.unknown.join(', ')}</p><small>Review these ingredients manually.</small></div>}
    {!!report.nutrition.values.length && <section className="unknown"><h3>Nutrition values read</h3>
      <small>{report.nutrition.basis}. Compare these with the package.</small>
      {report.nutrition.values.map(v => <p key={v.name}>{v.name}: <strong>{v.lessThan ? 'less than ' : ''}{v.amount} {v.unit}</strong></p>)}
    </section>}
    {!!alternatives.length && <section className="unknown"><h3>Alternative ideas</h3><p>{alternatives.map(a => a.name).join(" · ")}</p><small>Check the label and cross-contact warnings for every product.</small></section>}
    {report.level !== 'UNREADABLE' && <><details><summary>Ingredient matching details</summary>
      {report.matches.map((m, i) => <p key={i}>{m.raw} → {m.names.join(', ') || 'Unrecognised'} ({m.method})</p>)}
    </details>
    <p className="muted">Prototype score: {report.score}/100. This score is not clinically validated.</p></>}
  </div>
}