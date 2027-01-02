// Owner: B. Deterministic, explainable rules. No AI in the risk decision.
// Prototype weights (our design choice, NOT clinically derived). Must add to 1.
export const WEIGHTS = { allergy: 0.4, diet: 0.15, drug_food: 0.2, additive: 0.1, condition: 0.15 }
const SEVERITY = { HIGH: 1, MODERATE: 0.5 }
const ALLERGEN_SOURCE = 'https://www.fda.gov/consumers/consumer-updates/have-food-allergies-read-label'

export function assess(matches, declared, may, profile, kb) {
  const findings = []
  const originalMatches = matches
  const seen = new Set()
  matches = matches.filter(m => {
    const id = m.names.length ? m.names.slice().sort().join("|") : null
    if (!id) return true
    if (seen.has(id)) return false
    seen.add(id)
    return true
  })
  const info = name => kb.ingredients.get(name)
  const add = (category, level, ingredient, reason, source) => {
    if (!findings.some(f => f.category === category && f.ingredient === ingredient && f.reason === reason))
      findings.push({ category, level, ingredient, reason, source })
  }
  const label = m => m.raw + (m.method === 'fuzzy' ? ' (approximate match, check the label)' : m.method === 'unclear' ? ' (unclear text, check the label)' : '')
  const wanted = a => profile.allergens.includes(a) || (['peanut', 'tree_nut'].includes(a) && profile.allergens.includes('nut'))

  for (const m of matches) for (const name of m.names) {
    const item = info(name)
    item.allergens.filter(wanted).forEach(a => add('allergy', 'HIGH', label(m), `${name} contains or comes from ${a.replace('_', ' ')}.`, (a === 'mustard' ? 'https://inspection.canada.ca/en/food-labels/labelling/industry/food-allergen-labelling' : ALLERGEN_SOURCE)))
    item.possible.filter(wanted).forEach(a => add('allergy', 'MODERATE', label(m), `${name} can be made from ${a.replace('_', ' ')}.`, 'Source varies by maker'))
    if (profile.diet !== 'none') {
      const bad = profile.diet === 'vegan' ? ['nonveg', 'animal'] : ['nonveg']
      if (bad.includes(item.diet)) add('diet', 'HIGH', label(m), `${name} is not ${profile.diet}.`, 'Ingredient origin')
      else if (item.diet === 'maybe_animal') add('diet', 'MODERATE', label(m), `${name} may be animal-derived.`, 'Source varies by maker')
    }
    if (profile.lactose && item.tags.includes('lactose')) add('condition', 'HIGH', label(m), `${name} contains lactose.`, 'Dairy ingredient')
  }
  for (const [list, level, reason, source] of [
    [declared, 'HIGH', a => `The label declares ${a.replace('_', ' ')}.`, "Label 'Contains' statement"],
    [may, 'MODERATE', a => `Label says it may contain ${a.replace('_', ' ')}.`, "Label 'May contain' statement"],
  ]) for (const m of list) for (const name of m.names)
    info(name).allergens.filter(wanted).forEach(a => add('allergy', level, m.raw, reason(a), source))

  const hasTag = (m, tag) => m.names.some(n => info(n).tags.includes(tag))
  for (const r of kb.rules) {
    if (r.category === 'additive') {
      if (matches.some(m => hasTag(m, r.trigger)) && matches.some(m => hasTag(m, r.tag))) {
        const pair = matches.filter(m => hasTag(m, r.trigger) || hasTag(m, r.tag)).map(m => m.raw)
        add('additive', r.level, pair.join(' + '), r.reason, r.source)
      }
    } else if ((r.category === 'drug_food' ? profile.medicines : profile.conditions).includes(r.trigger)) {
      matches.filter(m => hasTag(m, r.tag)).forEach(m => add(r.category, r.level, label(m), r.reason, r.source))
    }
  }

  const unknown = [...new Set([...matches, ...declared, ...may].filter(m => !m.names.length || m.method === 'unclear').map(m => m.raw))]
  const score = Math.round(100 * Object.entries(WEIGHTS).reduce((sum, [c, w]) =>
    sum + w * Math.max(0, ...findings.filter(f => f.category === c).map(f => SEVERITY[f.level])), 0))
  let level = 'LOW'
  if (findings.some(f => f.level === 'HIGH')) level = 'HIGH'
  else if (findings.length) level = 'MODERATE'
  else if (unknown.length || !matches.length) level = 'INCOMPLETE' // never call unread text safe
  findings.sort((a, b) => (a.level !== 'HIGH') - (b.level !== 'HIGH'))
  return { level, score, findings, unknown, matches: originalMatches }
}
