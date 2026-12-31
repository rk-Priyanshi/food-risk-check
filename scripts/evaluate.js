import { readFile } from 'node:fs/promises'
import { evaluateLabel, summarize } from '../src/logic/evaluation.js'

const path = process.argv[2]
if (!path) {
  console.error('Usage: npm run evaluate -- path/to/labels.json')
  process.exit(1)
}
try {
  const samples = JSON.parse(await readFile(path, 'utf8'))
  if (!Array.isArray(samples) || !samples.length || samples.some(s =>
    typeof s.id !== 'string' || typeof s.extractedText !== 'string' ||
    !Array.isArray(s.expectedIngredients) || !Array.isArray(s.expectedAllergens) ||
    [...s.expectedIngredients, ...s.expectedAllergens].some(x => typeof x !== 'string'))) {
    throw new Error('Expected a nonempty array of labels with id, extractedText, expectedIngredients and expectedAllergens.')
  }
  const results = samples.map(evaluateLabel)
  console.log(JSON.stringify({ summary: summarize(results), results }, null, 2))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
