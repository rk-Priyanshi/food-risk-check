import { useState } from 'react'

const GROUPS = {
  allergens: ['Allergies', [['gluten','Gluten'],['milk','Milk'],['egg','Egg'],['fish','Fish'],['crustacean','Shellfish'],['peanut','Peanuts'],['tree_nut','Tree nuts'],['wheat','Wheat'],['soy','Soy'],['sulphite','Sulphites'],['sesame','Sesame'],['mustard','Mustard']]],
  conditions: ['Health preferences', [['diabetes','Diabetes'],['hypertension','High blood pressure']]],
  medicines: ['Medicines', [['statin','Statins'],['warfarin','Warfarin'],['maoi','MAOI antidepressants']]],
}
export default function ProfileForm({ profile, onChange }) {
  const [open, setOpen] = useState(true)
  const set = (field, value) => onChange({ ...profile, [field]: value })
  const toggle = (field, v) => set(field, profile[field].includes(v) ? profile[field].filter(x => x !== v) : [...profile[field], v])
  return <section className="panel profile-panel">
    <button className="profile-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span><span className="eyebrow">PERSONALIZATION</span><strong>My food profile</strong>
      <small>{profile.allergens.length} allergies · {profile.diet === 'none' ? 'No diet selected' : profile.diet}</small></span><span>{open ? '−' : '+'}</span>
    </button>
    {open && <div className="profile-fields">
      <p className="muted">Selections are saved on this device as you make them.</p>
      {Object.entries(GROUPS).map(([field, [title, options]]) => <fieldset key={field}><legend>{title}</legend>
        <div className="chips">{options.map(([value, label]) => {
          // Read existing profiles using the original misspelled key.
          const v = value === 'diabetes' && profile.conditions.includes('diabetes') ? 'diabetes' : value
          return <label className={'chip ' + (profile[field].includes(v) ? 'selected' : '')} key={value}>
            <input type="checkbox" checked={profile[field].includes(v)} onChange={() => toggle(field, v)} />{label}
          </label>
        })}</div></fieldset>)}
      <fieldset><legend>Diet</legend><div className="chips">{['none','vegetarian','vegan'].map(d =>
        <label key={d} className={'chip ' + (profile.diet === d ? 'selected' : '')}><input type="radio" name="diet" checked={profile.diet === d} onChange={() => set('diet', d)} />{d[0].toUpperCase() + d.slice(1)}</label>)}</div>
      <label className="check"><input type="checkbox" checked={profile.lactose} onChange={e => set('lactose', e.target.checked)} /> Lactose intolerance</label></fieldset>
      <button onClick={() => setOpen(false)}>Done</button>
    </div>}
  </section>
}

