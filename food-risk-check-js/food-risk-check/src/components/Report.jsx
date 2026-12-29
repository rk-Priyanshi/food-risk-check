// Owner: C
const MESSAGE = {
  HIGH: 'HIGH risk for your profile',
  MODERATE: 'MODERATE risk: check before eating',
  LOW: 'No conflicts found in our limited database',
  INCOMPLETE: 'INCOMPLETE: some text was not recognised',
}

export default function Report({ report }) {
  return (
    <div aria-live="polite">
      <h2 className={report.level}>{MESSAGE[report.level]}</h2>
      <p className="note">Prototype score: {report.score}/100</p>
      {report.findings.map((f, i) => (
        <article key={i}>
          <strong>{f.level}: {f.ingredient}</strong>
          <p>{f.reason}</p>
          <small>Evidence: {f.source}</small>
        </article>
      ))}
      {report.unknown.length > 0 && <p>Not recognised (check these yourself): {report.unknown.join(', ')}</p>}
      <details>
        <summary>How each ingredient was read</summary>
        {report.matches.map((m, i) => <p key={i}>{m.raw}: {m.names.join(', ') || '?'} ({m.method})</p>)}
      </details>
    </div>
  )
}
