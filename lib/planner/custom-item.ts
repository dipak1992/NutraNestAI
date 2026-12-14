import type { GroceryList, StoreFormat } from './types'

export type CustomItem = { name: string; quantity: number; unit: string; category: string; note?: string }

export function addGroceryItem(
  current: GroceryList | null,
  weekStart: string,
  storeFormat: StoreFormat,
  item: CustomItem,
): GroceryList {
  const list: GroceryList = current ?? {
    weekStart,
    storeFormat,
    items: [],
    totalEstimatedCost: 0,
    generatedAt: new Date().toISOString(),
  }
  const normalize = (value: string) => value.trim().toLowerCase().replace(/\s+/g, ' ')
  const existing = list.items.find(
    (line) =>
      !line.isChecked &&
      !line.isInPantry &&
      !line.userRemoved &&
      normalize(line.name) === normalize(item.name) &&
      normalize(line.unit) === normalize(item.unit) &&
      line.category === item.category,
  )
  if (existing)
    return {
      ...list,
      items: list.items.map((line) =>
        line === existing
          ? {
              ...line,
              quantity: Math.round((line.quantity + item.quantity) * 100) / 100,
              note: line.note ?? item.note,
            }
          : line,
      ),
    }
  return {
    ...list,
    items: [
      ...list.items,
      {
        ...item,
        id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9),
        estimatedCost: 0,
        fromMeals: [],
        isInPantry: false,
        isChecked: false,
        isCustom: true,
      },
    ],
  }
}
