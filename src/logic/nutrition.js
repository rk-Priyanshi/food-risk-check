// Reads sugar and sodium from nutrition text. Only values with a unit are accepted.
const ROWS = [
  ['Total sugar', '(?<!added )\\b(?:total )?sugars?'],
  ['Added sugar', '\\badded sugars?'],
  ['Sodium', '\\bsodium'],
]
const NUM = '(<)?\\s*(\\d+(?:\\.\\d+)?|o(?=\\s*m?g\\b))'

export function parseNutrition(raw) {
  const text = raw.toLowerCase().replace(/(\d),(\d)(?=\s*m?g\b)/g, '$1.$2').replace(/\s+/g, ' ')
  const per100 = text.match(/per 100 ?(g|ml)\b/)
  const serving = /per serving|serving size/.test(text)
  const basis = per100 && serving ? 'check which column this is' : per100 ? `per 100 ${per100[1]}` : serving ? 'per serving' : 'serving basis not read'

  const values = []
  for (const [name, label] of ROWS) {
    // "Sodium 0mg" or "Sodium (mg) 230"
    const m = text.match(new RegExp(`${label}(?:\\s*\\((m?g)\\))?\\s*[:-]?\\s*${NUM}\\s*(m?g\\b)?`))
    let unit = m && (m[4] || m[1])
    let less = m?.[2], number = m?.[3]
    if (!unit && name === 'Added sugar') { // "Includes 10g Added Sugars"
      const us = text.match(new RegExp(`includes ${NUM}\\s*(g) added sugars?`))
      if (us) [, less, number, unit] = us
    }
    if (unit) values.push({ name, amount: number === 'o' ? 0 : Number(number), unit, lessThan: Boolean(less) })
  }
  return { basis, values }
}