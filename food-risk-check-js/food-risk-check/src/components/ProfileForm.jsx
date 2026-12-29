// Owner: C
const GROUPS = {
  allergens: ['Allergies', ['gluten', 'milk', 'egg', 'fish', 'crustacean', 'nut', 'soy', 'sulphite']],
  conditions: ['Health conditions', ['diabetes', 'hypertension']],
  medicines: ['Medicines', ['statin', 'warfarin', 'maoi']],
}

export default function ProfileForm({ profile, onChange }) {
  const set = (field, value) => onChange({ ...profile, [field]: value })
  const toggle = (field, v) => set(field, profile[field].includes(v) ? profile[field].filter(x => x !== v) : [...profile[field], v])
  return (
    <details open>
      <summary>My profile (saved on this device)</summary>
      {Object.entries(GROUPS).map(([field, [title, options]]) => (
        <fieldset key={field}>
          <legend>{title}</legend>
          {options.map(o => (
            <label key={o}><input type="checkbox" checked={profile[field].includes(o)} onChange={() => toggle(field, o)} /> {o}</label>
          ))}
        </fieldset>
      ))}
      <fieldset>
        <legend>Diet</legend>
        {['none', 'vegetarian', 'vegan'].map(d => (
          <label key={d}><input type="radio" name="diet" checked={profile.diet === d} onChange={() => set('diet', d)} /> {d}</label>
        ))}
        <label><input type="checkbox" checked={profile.lactose} onChange={e => set('lactose', e.target.checked)} /> lactose intolerant</label>
      </fieldset>
    </details>
  )
}
