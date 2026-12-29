import { test, expect } from 'vitest'
import { parseLabel } from '../src/logic/extract.js'
import { analyze } from '../src/logic/pipeline.js'
import { normalize } from '../src/logic/normalize.js'
import { kb } from '../src/logic/kb.js'

const who = over => ({ allergens: [], diet: 'none', lactose: false, conditions: [], medicines: [], ...over })
const level = (text, over) => analyze(text, who(over)).level

test('parses a label', () => {
  const p = parseLabel('INGREDIENTS: Maida (60%), Sugar, Emulsifier (322, 471), Salt. Contains: Wheat. May contain traces of nuts and milk. Nutrition: 400 kcal')
  expect(p.ingredients).toEqual(['maida', 'sugar', 'ins 322', 'ins 471', 'salt'])
  expect(p.contains).toEqual(['wheat'])
  expect(p.mayContain).toEqual(['nuts', 'milk'])
})
test('risk levels', () => {
  expect(level('Ingredients: sugar, whey powder', { allergens: ['milk'] })).toBe('HIGH')
  expect(level('Ingredients: rice. May contain nuts.', { allergens: ['nut'] })).toBe('MODERATE')
  expect(level('Ingredients: rice, zzqx')).toBe('INCOMPLETE')
  expect(level('')).toBe('INCOMPLETE')
  expect(level('Ingredients: rice, water', { allergens: ['milk'] })).toBe('LOW')
  expect(level('Ingredients: water, INS 211, vitamin C')).toBe('MODERATE')
})
test('nutritional yeast does not cut off the list', () => {
  expect(level('Ingredients: rice, nutritional yeast, milk solids', { allergens: ['milk'] })).toBe('HIGH')
})
test('typos and look-alikes', () => {
  expect(normalize('skimmed mlk powder', kb.aliases).method).toBe('fuzzy')
  expect(normalize('coconut milk', kb.aliases).names).toEqual(['coconut milk'])
  expect(normalize('cocoa butter', kb.aliases).names).toEqual(['cocoa butter'])
})
