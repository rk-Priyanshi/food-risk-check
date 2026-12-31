// Owner: B. Builds the knowledge base from the JSON files.
import ingredients from '../data/ingredients.json' with { type: 'json' }
import rules from '../data/rules.json' with { type: 'json' }
import { key } from './normalize.js'

const split = s => (s || '').split('|').filter(Boolean)
export const kb = { ingredients: new Map(), aliases: new Map(), rules }

for (const r of ingredients) {
  kb.ingredients.set(r.name, { allergens: split(r.allergens), possible: split(r.possible_allergens), tags: split(r.tags), diet: r.diet })
  for (const alias of new Set([r.name, ...split(r.aliases)].map(key))) {
    if (kb.aliases.has(alias)) throw new Error(`Two ingredients share the alias "${alias}"`)
    kb.aliases.set(alias, r.name)
  }
}
