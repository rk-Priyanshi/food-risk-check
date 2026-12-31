import { expect, test } from 'vitest'
import { evaluateLabel, summarize } from '../src/logic/evaluation.js'
test('measures canonical matches and reports missing allergens', () => {
  const r = evaluateLabel({ id: 'test', extractedText: 'Ingredients: rice, milk',
    expectedIngredients: ['rice','milk','sesame'], expectedAllergens: ['milk','sesame'], ocrMs: 1200 })
  expect(r.ingredients).toEqual({ tp: 2, fp: 0, fn: 1 })
  expect(r.allergens).toEqual({ tp: 1, fp: 0, fn: 1 })
  expect(summarize([r]).allergens.recall).toBe(.5)
  expect(summarize([r]).meanOcrMs).toBe(1200)
})

