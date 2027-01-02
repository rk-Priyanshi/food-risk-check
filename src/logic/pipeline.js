// Owner: C. The only place where the modules are joined.
import { parseLabel } from './extract.js'
import { normalize } from './normalize.js'
import { assess } from './risk.js'
import { kb } from './kb.js'
import { parseNutrition } from './nutrition.js'
import { explain } from './explain.js'
export function analyze(text, profile) {
  const p = parseLabel(text)
  const norm = items => items.map(i => normalize(i, kb.aliases))
  const report = assess(norm(p.ingredients), norm(p.contains), norm(p.mayContain), profile, kb)
  // No list: never give a normal verdict. Allergen statements still warn.
  if (!p.listFound && !report.findings.length) report.level = 'UNREADABLE'
    return explain({ ...report, listFound: p.listFound, nutrition: parseNutrition(text) }, profile, kb)
}
