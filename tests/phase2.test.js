import { test, expect } from 'vitest'
import { parseNutrition } from '../src/logic/nutrition.js'

const read = t => parseNutrition(t).values.map(v => [v.name, v.amount, v.unit])

test('reads zero as zero, including OCR letter o', () => {
  expect(read('Sodium 0mg\nSugars Og')).toEqual([['Total sugar', 0, 'g'], ['Sodium', 0, 'mg']])
})
test('reads an Indian style table', () => {
  expect(read('Per 100 g\nTotal Sugars (g) 22.5\nSodium (mg) 230'))
    .toEqual([['Total sugar', 22.5, 'g'], ['Sodium', 230, 'mg']])
})
test('ignores ingredient lists', () => {
  expect(read('Ingredients: sugar 5%, sodium benzoate')).toEqual([])
})