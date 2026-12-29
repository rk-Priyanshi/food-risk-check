// Owner: A. Raw label text -> { ingredients, contains, mayContain }
const END = String.raw`(?=nutrition(?:al)?\s*(?:info|facts|values?|:)|allergen|may contain|\bcontains\s*:|storage|store in|manufactured|marketed|best before|mfg|net (?:wt|weight|quantity)|fssai|$)`
const CLASSES = '(?:emulsifiers?|preservatives?|colou?rs?|stabili[sz]ers?|antioxidants?|acidity regulators?|raising agents?|thickeners?|flavou?r enhancers?|humectants?|sweeteners?|anticaking agents?)'

function eNumbers(text) {
  text = text.replace(/\b(?:ins|e)[\s-]?(\d{3,4}[a-z]?)\b/g, 'ins $1')
  const group = new RegExp(String.raw`${CLASSES}\s*[(\[]((?:\s*(?:ins)?\s*\d{3,4}[a-z]?(?:\s*\([ivx]+\))?\s*(?:,|&|and)?)+)[)\]]`, 'g')
  return text.replace(group, (_, codes) => codes.match(/\d{3,4}[a-z]?/g).map(c => `ins ${c}`).join(', '))
}

function split(chunk) {
  const out = []
  for (let p of chunk.split(/[,;()[\]{}•|:]|\.(?!\d)/)) {
    p = p.replace(/\d+(?:\.\d+)?\s*%/g, ' ').replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/\s+/g, ' ').replace(/^[ -]+|[ -]+$/g, '').replace(/^and\s+/, '')
    if (p.length > 1 && !/^\d+$/.test(p) && !out.includes(p)) out.push(p)
  }
  return out
}

export function parseLabel(raw) {
  let text = raw.toLowerCase().replace(/(\d),(?=\d{1,2}\s*%)/g, '$1.').replace(/\s+/g, ' ')
  text = eNumbers(text)
  const take = pattern => {
    const found = [...text.matchAll(pattern)].flatMap(m => split(m[1].replaceAll(' and ', ', ')))
    text = text.replace(pattern, ' . ')
    return found
  }
  const mayContain = take(/may contain(?:s)?(?: traces of)?\s*:?\s*([^.]*)/g)
  const contains = take(/(?:allergens?(?: (?:information|advice))?\s*:?\s*(?:contains)?|\bcontains\s*:|(?<=\. )contains\b)\s*:?\s*([^.]*)/g)
  const body = text.match(new RegExp(String.raw`ingredients?\s*[:-]?\s*(.*?)${END}`))
  return { ingredients: split(body ? body[1] : text), contains, mayContain }
}
