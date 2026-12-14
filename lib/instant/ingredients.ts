const aliases = new Map(
  Object.entries({
    eggs: 'egg',
    aubergine: 'eggplant',
    aubergines: 'eggplant',
    eggplants: 'eggplant',
    'sweet potatoes': 'sweet potato',
    'spring onions': 'green onion',
    'green onions': 'green onion',
    lemons: 'lemon',
    limes: 'lime',
    'minced beef': 'ground beef',
    'penne pasta': 'pasta',
    'pasta penne': 'pasta',
    'firm tofu': 'tofu',
    'extra firm tofu': 'tofu',
    avocados: 'avocado',
    zucchinis: 'zucchini',
    'broccoli florets': 'broccoli',
    'canned garbanzo beans': 'chickpeas',
    'canned black bean': 'canned black beans',
    'large eggs': 'egg',
    'large egg': 'egg',
    'cheddar cheese': 'cheddar',
    'baby spinach': 'spinach',
    'chicken breasts': 'chicken breast',
    'boneless chicken breast': 'chicken breast',
    'bell peppers': 'bell pepper',
    'red bell pepper': 'bell pepper',
    capsicum: 'bell pepper',
    'green peas': 'peas',
    pea: 'peas',
    tomatoes: 'tomato',
    cucumbers: 'cucumber',
    'garbanzo beans': 'chickpeas',
    'canned chickpeas': 'chickpeas',
    chickpea: 'chickpeas',
    'white rice': 'rice',
    'long grain rice': 'rice',
    'white long grain rice': 'rice',
    onions: 'onion',
    'garlic cloves': 'garlic',
    scallions: 'green onion',
    penne: 'pasta',
    spaghetti: 'pasta',
    'dry penne': 'pasta',
    'extra virgin olive oil': 'olive oil',
    potatoes: 'potato',
    carrots: 'carrot',
    mushrooms: 'mushroom',
    courgette: 'zucchini',
    'clove garlic': 'garlic',
    'cloves garlic': 'garlic',
  }),
)
const units = new Map(
  Object.entries({
    cups: 'cup',
    clove: 'cloves',
    tbs: 'tbsp',
    tbls: 'tbsp',
    tblsp: 'tbsp',
    tablespoons: 'tbsp',
    tablespoon: 'tbsp',
    teaspoons: 'tsp',
    teaspoon: 'tsp',
    ounces: 'oz',
    ounce: 'oz',
    grams: 'g',
    gram: 'g',
    kilograms: 'kg',
    kilogram: 'kg',
    pounds: 'lb',
    lbs: 'lb',
    pound: 'lb',
    piece: '',
    pieces: '',
    whole: '',
    each: '',
  }),
)
export function parseItem(input: string) {
  let value = input
    .toLowerCase()
    .trim()
    .replace(/^(?:[•*]\s*|-\s+)/, '')
    .replace(/½/g, ' 1/2')
    .replace(/¼/g, ' 1/4')
    .replace(/¾/g, ' 3/4')
    .trim()
    .replace(/^half (?:an? )?/, '1/2 ')
    .replace(/^(?:an?|one) /, '1 ')
    .replace(/\s+/g, ' ')
  const match = value.match(/^(?:(\d+) )?(\d+\/\d+|\d+(?:\.\d+)?)(?=\s|g\b|kg\b|oz\b|$)/)
  let amount: number | null = null
  let unit = ''
  if (match) {
    const [n, d = 1] = match[2].split('/').map(Number)
    amount = d ? Number(match[1] ?? 0) + n / d : null
    value = value.slice(match[0].length).trim()
    const measure = value.match(
      /^(cups?|cloves?|pinch|handful|sprigs?|bunch|slices?|dash|stalks?|tbs|tbls|tblsp|tbsp|tablespoons?|tsp|teaspoons?|g|grams?|kg|kilograms?|oz|ounces?|lbs?|pounds?|ml|pieces?|whole|each)\b\s*(?:of )?/,
    )
    if (measure) {
      unit = units.get(measure[1]) ?? measure[1]
      value = value.slice(measure[0].length)
    }
  }
  value = value.replace(/^leftover cooked /, 'cooked ')
  const state = value.match(/\b(cooked|uncooked|dry|raw|frozen|fresh)\b/)?.[1] ?? ''
  const plain = value
    .replace(/\b(cooked|uncooked|dry|raw|frozen|fresh|chopped|diced|sliced|shredded|grated)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const name = aliases.get(plain) ?? plain
  return { name, state: state === 'uncooked' ? 'dry' : state, amount, unit }
}

export function sameFood(a: string, b: string) {
  const x = parseItem(a),
    y = parseItem(b)
  if (!x.name || x.name !== y.name) return false
  if (x.state === y.state) return true
  if (x.state === 'cooked' || y.state === 'cooked') return false
  if (x.state === 'frozen' || y.state === 'frozen') return x.name === 'peas' && (!x.state || !y.state)
  return !x.state || !y.state
}

export function parseEntry(text: string) {
  const minutes = text.match(/\b(\d{1,3})\s*min(?:ute)?s?\b/i)
  const people = text.match(/\b(?:for|serves?)\s+(\d+)|\b(\d+)\s+(?:servings?|people)\b/i)
  const avoid: string[] = []
  const items: string[] = []
  let picky = false
  const parts = text
    .toLowerCase()
    .replace(/\b(?:(?:i am|i'm|i’m|we are|we're|we’re|\w+ is) )?allergic to\s+/g, ';allergic to ')
    .replace(/\b(?:i have|we have|i’ve got|i've got|i only have)\s+/g, '')
    .replace(/\b(?:for|serves?)\s+\d+(?:\s+people)?|\b\d+\s+(?:servings?|people)\b/g, '')
    .replace(/(?:in |under |within |only )?\d+\s*min(?:ute)?s?\b/g, '')
    .replace(/\b(picky eaters?|kid[- ]friendly)\b/g, () => {
      picky = true
      return ''
    })
    .replace(/\b(vegan|vegetarian|pescatarian|(?:gluten|dairy|nut|egg|soy|peanut)[ -]free)\b/g, (m) => {
      avoid.push(m.replace(' ', '-'))
      return ''
    })
  for (const sentence of parts.split(/[;\n!?]|\.(?!\d)/)) {
    let excluding = false
    for (const phrase of sentence.split(/,|\band\b/)) {
      const part = phrase.trim()
      if (!part) continue
      const restriction = part.match(/^(?:no|avoid|without|allergic to|exclude)\s+(.+)$/)
      if (restriction) excluding = true
      if (excluding) avoid.push(restriction?.[1] ?? part)
      else items.push(part)
    }
  }
  return {
    items,
    avoid,
    minutes: minutes ? Number(minutes[1]) : undefined,
    people: people ? Number(people[1] ?? people[2]) : undefined,
    picky,
  }
}
