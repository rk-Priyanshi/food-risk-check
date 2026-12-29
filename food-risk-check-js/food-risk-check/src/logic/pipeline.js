// Owner: C. The only place where the modules are joined.
import { parseLabel } from './extract.js'
import { normalize } from './normalize.js'
import { assess } from './risk.js'
import { kb } from './kb.js'

export function analyze(text, profile) {
  const p = parseLabel(text)
  const norm = items => items.map(i => normalize(i, kb.aliases))
  return assess(norm(p.ingredients), norm(p.contains), norm(p.mayContain), profile, kb)
}
