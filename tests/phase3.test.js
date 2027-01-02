import { test, expect } from 'vitest'
import { trace } from '../src/logic/graph.js'
import { kb } from '../src/logic/kb.js'

const who = over => ({ allergens: [], diet: 'none', lactose: false, conditions: [], medicines: [], ...over })

test('traces maida to gluten', () => {
  expect(trace('maida', who({ allergens: ['gluten'] }), kb)[0].path)
    .toEqual(['maida', 'is read as wheat', 'contains gluten'])
})
test('traces salt to blood pressure', () => {
  expect(trace('salt', who({ conditions: ['hypertension'] }), kb)[0].path)
    .toEqual(['salt', 'is read as salt', 'has sodium', 'affects hypertension'])
})