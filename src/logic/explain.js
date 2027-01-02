// Adds to a report: why each finding happened, how sure we are, and what was not assessed.
import { buildGraph, trace } from './graph.js'

const tidy = s => s.replaceAll('_', ' ')
const NAMES = { crustacean: 'Shellfish', nut: 'Nuts', hypertension: 'High blood pressure', maoi: 'MAOI antidepressants', statin: 'Statins' }
const title = v => NAMES[v] || tidy(v[0].toUpperCase() + v.slice(1))

let edges

function chainFor(finding, word, profile, kb) {
  if (finding.source.startsWith('Label') || finding.category === 'additive') return null
  edges ||= buildGraph(kb)
  const nuts = profile.allergens.includes('nut') ? ['peanut', 'tree_nut'] : []
  const chains = trace(word, { ...profile, allergens: [...profile.allergens, ...nuts] }, kb, edges)
  const hit = chains.find(({ path, source }) => {
    const last = path.at(-1)
    if (finding.category === 'allergy') return /^(contains|can be made from) /.test(last) && tidy(finding.reason).includes(tidy(last.split(' ').at(-1)))
    if (finding.category === 'diet') return /^(is not|may not be) /.test(last)
    if (finding.reason.includes('lactose')) return path.includes('has lactose')
    return last.startsWith('affects ') && source === finding.source
  })
  return hit ? hit.path.map(tidy) : null
}

// Which profile items a finding is about
function concerns(finding, kind, value) {
  if (kind === 'allergy') return finding.category === 'allergy' && (value === 'nut' ? /peanut|tree nut/ : new RegExp(tidy(value))).test(finding.reason)
  if (kind === 'diet') return finding.category === 'diet'
  if (kind === 'lactose') return finding.reason.includes('lactose')
  return finding.category === (kind === 'medicine' ? 'drug_food' : 'condition') && finding.chain.at(-1) === `affects ${value}`
}

export function explain(report, profile, kb) {
  const findings = report.findings.map(f => {
    const words = f.ingredient.replace(/ \((approximate match|unclear text), check the label\)$/, '').split(' + ')
    const chain = chainFor(f, words[0], profile, kb) || [words.join(' + '), f.reason]
    const shaky = report.matches.some(m => words.includes(m.raw) && ['fuzzy', 'unclear'].includes(m.method))
    return { ...f, words, chain, certainty: f.level === 'HIGH' && !shaky ? 'confirmed' : 'possible' }
  })

  const coverage = { total: report.matches.length, read: report.matches.filter(m => m.names.length && m.method !== 'unclear').length }
  const gaps = !report.listFound || report.unknown.length > 0 || !coverage.total
  const selected = [
    ...profile.allergens.map(v => ['allergy', v, `${title(v)} allergy`]),
    ...(profile.diet !== 'none' ? [['diet', profile.diet, `${title(profile.diet)} diet`]] : []),
    ...(profile.lactose ? [['lactose', 'lactose', 'Lactose intolerance']] : []),
    ...profile.conditions.map(v => ['condition', v, title(v)]),
    ...profile.medicines.map(v => ['medicine', v, title(v)]),
  ]
  const checks = selected.map(([kind, value, name]) => {
    const hits = findings.filter(f => concerns(f, kind, value))
    const status = hits.some(f => f.certainty === 'confirmed') ? 'confirmed' : hits.length ? 'possible' : gaps ? 'not assessed' : 'none found'
    return { name, status, findings: hits }
  })
  return { ...report, findings, checks, coverage }
}