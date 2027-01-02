import { test, expect } from 'vitest'
import labels from './labels.json' with { type: 'json' }
import { analyze } from '../src/logic/pipeline.js'
import { evaluateLabel, summarize } from '../src/logic/evaluation.js'

test('no expected allergen is missed', () => {
  const missed = []
  for (const label of labels) for (const allergen of label.expectedAllergens) {
    const profile = { allergens: [allergen], diet: 'none', lactose: false, conditions: [], medicines: [] }
    if (!analyze(label.extractedText, profile).findings.length) missed.push(`${label.id}: ${allergen}`)
  }
  expect(missed).toEqual([])
})
test('accuracy report', () => {
  const s = summarize(labels.map(evaluateLabel))
  console.log('Labels:', s.labels, '\nIngredients:', s.ingredients, '\nAllergens:', s.allergens)
})