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

// Only known words are removed, so a missing full stop can never hide a real ingredient
const WORD = '(?:milk|eggs?|nuts?|peanuts?|tree nuts?|soy|soya|gluten|wheat|fish|sesame|mustard|shellfish|soybeans?|preservatives?|(?:artificial )?colou?rs?)'
const NEGATED = new RegExp(String.raw`\b(?:does not contain|doesn't contain|contains? no|free from)\s+(?:(?:any|added)\s+)*${WORD}(?:\s*(?:,|and|or|&)\s*${WORD})*\b`, 'g')
const LOOSE = new RegExp(String.raw`\bcontains\s+(${WORD}(?:\s*(?:,|and|or|&)\s*${WORD})*)\b`, 'g')
// "Manufactured in a facility that also processes peanuts" means the same as "may contain"
const FACILITY = /(?:manufactured|made|produced|processed|packed) (?:in|on) (?:a |the )?(?:facility|plant|unit|factory|line|equipment)[^.]*?(?:processes|processing|handles|handling|uses|packs)\s*([^.]*)/g

export function parseLabel(raw) {
  let text = raw.toLowerCase().replace(/(\d),(?=\d{1,2}\s*%)/g, '$1.').replace(/\s+/g, ' ')
  text = eNumbers(text).replace(NEGATED, ' . ')
  const take = pattern => {
    const found = [...text.matchAll(pattern)].flatMap(m => split(m[1].replaceAll(' and ', ', ')))
    text = text.replace(pattern, ' . ')
    return found
  }
  const facility = take(FACILITY)
  const mayContain = take(/may contain(?:s)?(?: traces of)?\s*:?\s*((?:(?!\bingredients?\b)[^.])*)/g)
  const contains = take(/(?:allergens?(?: (?:information|advice))?\s*:?\s*(?:contains)?|\bcontains\s*:|(?<=\. )contains\b)\s*:?\s*((?:(?!\bingredients?\b)[^.])*)/g)
  // OCR often loses punctuation: also note "contains milk" anywhere, without removing any text
  for (const m of text.matchAll(LOOSE)) contains.push(...split(m[1].replace(/\s*(?:\band\b|&)\s*/g, ', ')))
  const body = text.match(new RegExp(String.raw`ingredients?\s*[:-]?\s*(.*?)${END}`))
  return { ingredients: split(body ? body[1] : text), contains: [...new Set(contains)], mayContain: [...new Set([...facility, ...mayContain])] }
}
