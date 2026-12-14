import test from 'node:test'
import assert from 'node:assert/strict'
import { recommend, type Options } from '@/lib/instant/recommend'
import { portionPlan } from '@/lib/instant/portions'
import { hybrid } from '@/lib/instant/hybrid'
import { parseItem } from '@/lib/instant/ingredients'

const eggs = '6 eggs,90 g spinach,75 g cheddar'
const rice = '2 cups cooked rice,2 eggs,1 cup peas,2 tsp olive oil'
const pasta = '240g dry pasta,3 tomatoes,90g spinach,1 tbsp olive oil'
const tofu = '300g tofu,200g broccoli'
const beans = '2 cups canned black beans,1 cucumber'
const chicken = '240g chicken breast,1 bell pepper,2 cups cooked rice,2 tsp olive oil'
type Scenario = [string, number, number, string, RegExp | null, Partial<Options>?, string?]
const cases: Scenario[] = [
  ['school night with separate sides', 3, 12, eggs, /omelette/, { goal: 'picky' }],
  ['break before soccer is too short', 3, 11, eggs, null],
  ['six people in two skillet batches', 6, 20, '12 eggs,180g spinach,150g cheddar', /omelette/],
  ['five eggs cannot cover three plates', 3, 20, eggs.replace('6 eggs', '5 eggs'), null],
  [
    'parent permits a one egg top-up',
    3,
    20,
    eggs.replace('6 eggs', '5 eggs'),
    /omelette/,
    { only: false },
    'egg',
  ],
  ['child avoids dairy', 3, 20, eggs, null, { avoid: ['dairy'] }],
  ['egg exclusion with favorite saved', 3, 30, eggs, null, { avoid: ['eggs'], favorite: 'fold' }],
  ['solo cook with measured tofu', 1, 19, '150g tofu,100g broccoli', /tofu/],
  ['two vegan diners', 2, 20, tofu, /tofu/, { avoid: ['vegan'] }],
  ['soy exclusion', 2, 20, tofu, null, { avoid: ['soy'] }],
  ['small kitchen without stove', 2, 30, tofu, null, { equipment: 'none' }],
  ['unmeasured tofu block', 2, 20, 'tofu,200g broccoli', /tofu/, {}, 'check'],
  ['metric bulk shop', 4, 40, '0.6 kg tofu,400 grams broccoli', /tofu/],
  ['large household batch', 12, 100, '1800 g tofu,1200 g broccoli', /tofu/],
  ['canteen lunch without heat', 2, 10, beans, /salad/, { equipment: 'none' }],
  ['dry beans need advance preparation', 2, 15, '2 cups dry black beans,1 cucumber', null],
  ['lentil salad from tins', 2, 10, '2 cups canned lentils,2 tomatoes', /salad/, { equipment: 'none' }],
  ['reheat cooked lentils', 2, 20, '2 cups cooked lentils,2 carrots', /lentils/, { goal: 'leftovers' }],
  [
    'leftover chicken with squash',
    2,
    20,
    '240g cooked chicken breast,240g zucchini',
    /chicken/,
    { goal: 'leftovers' },
  ],
  ['vegetarian with chicken in fridge', 2, 20, chicken, null, { avoid: ['vegetarian'] }],
  ['rice bowls from fresh chicken', 2, 22, chicken, /chicken/],
  ['cooked grain cannot replace dry pasta', 3, 25, pasta.replace('dry', 'cooked'), null],
  ['Italian dinner', 3, 23, pasta, /pasta/, { cuisine: 'italian' }],
  ['gluten exclusion', 3, 23, pasta, null, { avoid: ['gluten-free'] }],
  ['Asian rice using leftovers', 2, 14, rice, /rice/, { cuisine: 'asian' }],
  ['rice cooking state unknown', 2, 14, rice.replace('cooked ', ''), null],
  [
    'Mediterranean lunch with oil',
    2,
    10,
    '2 cups canned chickpeas,1 cucumber,2 tomatoes,2 tsp olive oil',
    /salad/,
    { cuisine: 'mediterranean' },
  ],
  ['unexpected restriction', 2, 30, tofu, null, { avoid: ['unknown restriction'] }],
  ['empty refrigerator', 2, 30, '', null],
  ['only odds and ends', 4, 20, 'salt,baking soda', null],
  ['fresh peppers with canola', 2, 22, chicken.replace('olive', 'canola'), /chicken/],
  [
    'mixed household uses measured half pepper',
    1,
    22,
    '120g chicken breast,½ bell pepper,1 cup cooked rice,1 tsp olive oil',
    /chicken/,
  ],
  ['no heat for cooked chicken', 2, 20, '240g cooked chicken breast,2 tomatoes', null, { equipment: 'none' }],
  ['negative measurement needs correction', 2, 30, '-300g tofu,200g broccoli', null],
  ['dried spinach is not fresh', 3, 12, eggs.replace('spinach', 'dry spinach'), null],
]
for (const [label, people, minutes, stock, expected, overrides, exception] of cases) {
  test('Dinner · ' + label, () => {
    const options: Options = {
      people,
      minutes,
      only: true,
      separate: true,
      equipment: 'stove',
      avoid: [],
      ...overrides,
    }
    const { choices } = recommend(stock.split(','), options)
    if (!expected) return assert.equal(choices.length, 0)
    const d = choices[0]
    assert.ok(d)
    assert.match(d.meal.title, new RegExp(expected, 'i'))
    assert.equal(d.meal.servings, people)
    assert.ok(d.meal.steps.length >= 2 && d.meal.steps.every((line) => line.trim().length > 5))
    assert.equal(d.meal.totalTime, d.meal.prepTime + d.meal.cookTime)
    assert.ok(d.meal.totalTime <= minutes)
    if (options.equipment === 'none') assert.equal(d.meal.cookTime, 0)
    if (exception === 'check') assert.equal(d.needs.find((n) => n.name === 'tofu')?.status, 'check')
    else if (exception === 'egg')
      assert.deepEqual(
        d.needs.filter((n) => n.status === 'missing').map((n) => [n.name, n.short]),
        [['egg', 1]],
      )
    else assert.ok(d.needs.every((n) => n.status === 'have'))
    const { plates, remaining } = portionPlan(
      d,
      Array.from({ length: people }, (_, i) => (i % 2 ? 0.75 : 1)),
      false,
    )
    for (const [i, n] of d.needs.entries()) {
      const served = plates.reduce((s, p) => s + p.ingredients[i].amount, 0)
      assert.ok(Math.abs(served + remaining.ingredients[i].amount - n.amount) < 1e-6)
    }
  })
}
test('Do not spend a swap on impossible dinners', async () => {
  let attempts = 0
  for (const avoid of [[], ['soy']])
    await hybrid(
      tofu.split(','),
      {
        people: 2,
        minutes: avoid.length ? 25 : 5,
        equipment: 'stove',
        only: true,
        separate: false,
        ai: true,
        avoid,
      },
      async () => {
        attempts++
        return false
      },
    )
  assert.equal(attempts, 0)
})
test('Compact mixed fractions preserve the integer part', () => {
  assert.equal(parseItem('1½ cups peas').amount, 1.5)
})
