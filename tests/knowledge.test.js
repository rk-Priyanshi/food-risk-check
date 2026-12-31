import { test, expect } from 'vitest'
import { analyze } from '../src/logic/pipeline.js'
import { suggestAlternatives } from '../src/logic/alternatives.js'
const profile = (allergens = [], extra = {}) => ({ allergens, diet: 'none', lactose: false, conditions: [], medicines: [], ...extra })
test('Indian names and declared allergens', () => {
  expect(analyze('Ingredients: besan, til, salt', profile(['sesame'])).level).toBe('HIGH')
  expect(analyze('Ingredients: rice. May contain mustard.', profile(['mustard'])).level).toBe('MODERATE')
  expect(analyze('Ingredients: sarson', profile(['mustard'])).level).toBe('HIGH')
})
test('peanut and tree nut profiles remain distinct', () => {
  expect(analyze('Ingredients: groundnut', profile(['tree_nut'])).level).toBe('LOW')
  expect(analyze('Ingredients: groundnut', profile(['peanut'])).level).toBe('HIGH')
  expect(analyze('Ingredients: badam', profile(['nut'])).level).toBe('HIGH')
})
test('wheat and oats are treated differently', () => {
  expect(analyze('Ingredients: atta', profile(['wheat'])).level).toBe('HIGH')
  expect(analyze('Ingredients: oats', profile(['gluten'])).level).toBe('MODERATE')
})
test('health guidance links to sources', () => {
  const r = analyze('Ingredients: sugar, salt', profile([], { conditions: ['diabetes', 'hypertension'] }))
  expect(r.findings.filter(f => f.category === 'condition')).toHaveLength(2)
  expect(r.findings.every(f => f.source.startsWith('https://'))).toBe(true)
})
test('alternatives exclude conflicts with other selected allergies', () => {
  const p = profile(['milk', 'soy', 'gluten'])
  const r = analyze('Ingredients: milk', p)
  expect(suggestAlternatives(r, p).map(a => a.name)).toEqual(['Plain coconut drink'])
})
test('duplicate aliases produce one finding', () => {
  expect(analyze('Ingredients: milk, milk powder', profile(['milk'])).findings).toHaveLength(1)
})

