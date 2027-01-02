// Owner: A. Label names -> known ingredient names.
const FUZZY_CUTOFF = 88

export function key(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
    .map(w => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w)).join(' ')
}

// Similarity 0-100, based on the longest common subsequence (like RapidFuzz ratio)
export function ratio(a, b) {
  let row = new Array(b.length + 1).fill(0)
  for (const ch of a) {
    const next = [0]
    for (let j = 1; j <= b.length; j++) next[j] = ch === b[j - 1] ? row[j - 1] + 1 : Math.max(row[j], next[j - 1])
    row = next
  }
  return (200 * row[b.length]) / (a.length + b.length)
}

export function normalize(raw, aliases) {
  const k = key(raw)
  const match = (names, method, score) => ({ raw, names, method, score })
  if (aliases.has(k)) return match([aliases.get(k)], 'exact', 100)
  if (k.split(' ').includes('free')) return match([], 'unknown', 0) // "sugar free"

  let rest = ` ${k} `
  const found = []
  for (const alias of [...aliases.keys()].sort((a, b) => b.length - a.length)) {
    if (rest.includes(` ${alias} `)) {
      found.push(aliases.get(alias))
      rest = rest.replaceAll(` ${alias} `, ' | ')
    }
  }
  if (found.length) {
    // A few known words inside a long run of text means it was probably misread
    const words = k.split(' ').length
    const unread = rest.split(/[ |]+/).filter(Boolean).length
    const unclear = words > 6 && unread > words / 2
    return match([...new Set(found)], unclear ? 'unclear' : 'partial', unclear ? 50 : 90)
  }

  if (k.length >= 5) {
    let best = null, score = FUZZY_CUTOFF
    for (const alias of aliases.keys()) {
      const s = ratio(k, alias)
      if (s >= score && (!best || s > score)) { best = alias; score = s }
    }
    if (best) return match([aliases.get(best)], 'fuzzy', score)
  }
  return match([], 'unknown', 0)
}
