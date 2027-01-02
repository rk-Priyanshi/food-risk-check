import { test, expect } from 'vitest'
import { analyze } from '../src/logic/pipeline.js'

const who = over => ({ allergens: [], diet: 'none', lactose: false, conditions: [], medicines: [], ...over })

test('a finding has its reason chain', () => {
  const [f] = analyze('Ingredients: maida', who({ allergens: ['gluten'] })).findings
  expect(f.chain).toEqual(['maida', 'is read as wheat', 'contains gluten'])
})
test('unread words leave other checks not assessed', () => {
  const r = analyze('Ingredients: salt, zzqx', who({ diet: 'vegetarian' }))
  expect(r.checks[0].status).toBe('not assessed')
})