import { analyze } from './pipeline.js'

// Examples describe a base ingredient, never a specific packaged product.
const OPTIONS = {
  milk: [
    { name: 'Plain soy drink', ingredients: 'soy, water' },
    { name: 'Plain oat drink', ingredients: 'oats, water' },
    { name: 'Plain coconut drink', ingredients: 'coconut milk, water' },
  ],
  wheat: [
    { name: 'Rice flour', ingredients: 'rice flour' },
    { name: 'Maize flour', ingredients: 'maize flour' },
  ],
}
export function suggestAlternatives(report, profile) {
  const triggers = new Set(report.findings.filter(f => f.category === 'allergy' && f.level === 'HIGH')
    .flatMap(f => ['milk', 'wheat'].filter(a => f.reason.includes(' ' + a + '.'))))
  return [...triggers].flatMap(a => OPTIONS[a]).filter(option => {
    const check = analyze(option.ingredients, profile)
    return check.level === 'LOW' && !check.unknown.length
  })
}

