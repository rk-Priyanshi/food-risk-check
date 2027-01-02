// Owner: A. Raw label text -> { ingredients, contains, mayContain }
const END = String.raw`(?=nutrition(?:al)?\s*(?:info|facts|values?|:)|allergen|may contain|\bcontains\s*:|storage(?=\s*(?:instructions?|conditions?|:))|store in|manufactured|marketed by|best before|mfg|net (?:wt|weight|quantity)|serving size|servings per|amount per serving|distributed by|calories\s*\d|% daily|fssai|$)`
const CLASSES = '(?:emulsifiers?|preservatives?|colou?rs?|stabili[sz]ers?|antioxidants?|acidity regulators?|raising agents?|thickeners?|flavou?r enhancers?|humectants?|sweeteners?|anticaking agents?|food acids?)'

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

// Signs that the text is a nutrition table, not an ingredient list
const NUTRITION = /nutrition (?:facts|information)|serving size|servings per|amount per serving|daily value|total (?:fat|carb)|\bcalories\b|\b(?:sodium|cholesterol|sugars?|protein|fat|fib(?:er|re))\s+(?:\d+(?:\.\d+)?|o)\s*m?g\b/
const OCR_ING = '[il1|]ngred[il1|]ents?'

// The text after the "Ingredients" heading. Without a heading, typed lists are accepted but nutrition text is not.
function ingredientBody(text) {
  const heading = text.match(new RegExp(String.raw`${OCR_ING}\s*[:;]`)) || text.match(/\b[il1|]ngred[il1|]ents\b\s*-?/)
  if (!heading) return NUTRITION.test(text) ? '' : text
  const rest = text.slice(heading.index + heading[0].length)
  return rest.match(new RegExp(String.raw`^\s*(.*?)${END}`))[1]
}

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
  const ingredients = split(ingredientBody(text))
  return { listFound: ingredients.length > 0, ingredients, contains: [...new Set(contains)], mayContain: [...new Set([...facility, ...mayContain])] }
}
