// The knowledge graph: ingredients linked to allergens, nutrients, diets and profile items.
import { normalize } from './normalize.js'

export function buildGraph(kb) {
  const edges = new Map()
  const link = (from, rel, to, source = '') => {
    if (!edges.has(from)) edges.set(from, [])
    edges.get(from).push({ rel, to, source })
  }
  for (const [name, item] of kb.ingredients) {
    const node = `ingredient:${name}`
    item.allergens.forEach(a => link(node, 'contains', `allergen:${a}`))
    item.possible.forEach(a => link(node, 'can be made from', `allergen:${a}`))
    item.tags.forEach(t => link(node, 'has', `tag:${t}`))
    if (item.diet === 'nonveg') link(node, 'is not', 'diet:vegetarian')
    if (item.diet === 'nonveg' || item.diet === 'animal') link(node, 'is not', 'diet:vegan')
    if (item.diet === 'maybe_animal') ['vegetarian', 'vegan'].forEach(d => link(node, 'may not be', `diet:${d}`))
  }
  link('tag:lactose', 'affects', 'condition:lactose intolerance')
  for (const r of kb.rules) {
    if (r.category === 'additive') continue // pairs of ingredients stay in risk.js
    const kind = r.category === 'drug_food' ? 'medicine' : 'condition'
    link(`tag:${r.tag}`, 'affects', `${kind}:${r.trigger}`, r.source)
  }
  return edges
}

// Every chain from a label word to something in the user's profile
export function trace(word, profile, kb, edges = buildGraph(kb)) {
  const targets = new Set([
    ...profile.allergens.map(a => `allergen:${a}`),
    ...profile.conditions.map(c => `condition:${c}`),
    ...profile.medicines.map(m => `medicine:${m}`),
    ...(profile.diet !== 'none' ? [`diet:${profile.diet}`] : []),
    ...(profile.lactose ? ['condition:lactose intolerance'] : []),
  ])
  const chains = []
  const walk = (node, path, source) => {
    for (const e of edges.get(node) || []) {
      const next = [...path, `${e.rel} ${e.to.split(':')[1]}`]
      if (targets.has(e.to)) chains.push({ path: next, source: e.source || source })
      walk(e.to, next, e.source || source)
    }
  }
  for (const name of normalize(word, kb.aliases).names) walk(`ingredient:${name}`, [word, `is read as ${name}`], '')
  return chains
}