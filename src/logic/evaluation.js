import { parseLabel } from './extract.js'
import { normalize } from './normalize.js'
import { kb } from './kb.js'

function counts(expected, actual) {
  const e = new Set(expected), a = new Set(actual)
  const tp = [...a].filter(x => e.has(x)).length
  return { tp, fp: a.size - tp, fn: e.size - tp }
}
export function evaluateLabel(sample) {
  const start = performance.now()
  const parsed = parseLabel(sample.extractedText)
  const names = list => list.flatMap(raw => normalize(raw, kb.aliases).names)
  const ingredients = names(parsed.ingredients)
  const allergens = [...ingredients, ...names(parsed.contains), ...names(parsed.mayContain)]
    .flatMap(n => [...kb.ingredients.get(n).allergens, ...kb.ingredients.get(n).possible])
  return { id: sample.id,
    ingredients: counts(sample.expectedIngredients, ingredients),
    allergens: counts(sample.expectedAllergens, allergens),
    analysisMs: Math.round((performance.now() - start) * 100) / 100,
    ocrMs: Number.isFinite(sample.ocrMs) && sample.ocrMs >= 0 ? sample.ocrMs : null }
}
export function summarize(results) {
  const total = field => {
    const c = results.reduce((a, r) => ({ tp: a.tp + r[field].tp, fp: a.fp + r[field].fp, fn: a.fn + r[field].fn }), { tp: 0, fp: 0, fn: 0 })
    return { ...c, precision: c.tp + c.fp ? c.tp / (c.tp + c.fp) : null, recall: c.tp + c.fn ? c.tp / (c.tp + c.fn) : null }
  }
  const times = results.map(r => r.ocrMs).filter(t => t !== null)
  return { labels: results.length, ingredients: total('ingredients'), allergens: total('allergens'),
    meanOcrMs: times.length ? times.reduce((a,b) => a+b, 0) / times.length : null }
}

