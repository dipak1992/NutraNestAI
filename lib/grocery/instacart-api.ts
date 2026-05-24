/**
 * Instacart Developer Platform API Client
 * Docs: https://docs.instacart.com/developer-platform
 *
 * This enables "shoppable recipes" — converting ingredient lists
 * directly into Instacart carts with real product matching.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface InstacartProduct {
  id: string
  name: string
  brand: string
  size: string
  price: number
  image_url: string
  in_stock: boolean
}

export interface InstacartCartItem {
  product_id: string
  quantity: number
}

export interface InstacartCartResponse {
  cart_url: string // URL to open Instacart with pre-filled cart
  items: Array<{
    product: InstacartProduct
    quantity: number
    matched: boolean
  }>
  total_estimate: number
  unmatched_ingredients: string[]
}

export interface CreateCartRequest {
  ingredients: Array<{
    name: string
    quantity: string
    unit: string
  }>
  postal_code: string
  store_preference?: 'cheapest' | 'closest' | 'preferred'
}

// ─── Constants ────────────────────────────────────────────────────────────────

const INSTACART_API_BASE = 'https://connect.instacart.com/v2'

// ─── API Functions ────────────────────────────────────────────────────────────

/**
 * Search for products matching an ingredient
 */
export async function searchProducts(
  ingredient: string,
  postalCode: string
): Promise<InstacartProduct[]> {
  const apiKey = process.env.INSTACART_API_KEY

  if (!apiKey) {
    console.warn('[instacart] No API key configured — falling back to affiliate links')
    return []
  }

  try {
    const res = await fetch(`${INSTACART_API_BASE}/products/search`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        query: ingredient,
        postal_code: postalCode,
        limit: 3,
      }),
    })

    if (!res.ok) {
      console.error('[instacart] search failed:', res.status)
      return []
    }

    const data = await res.json()
    return data.products ?? []
  } catch (err) {
    console.error('[instacart] search error:', err)
    return []
  }
}

/**
 * Create a shoppable cart from a list of ingredients
 * Returns a URL that opens Instacart with the cart pre-filled
 */
export async function createShoppableCart(
  request: CreateCartRequest
): Promise<InstacartCartResponse | null> {
  const apiKey = process.env.INSTACART_API_KEY

  if (!apiKey) {
    return null // Graceful fallback — caller should use affiliate link instead
  }

  try {
    const res = await fetch(`${INSTACART_API_BASE}/carts/create`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        items: request.ingredients.map((ing) => ({
          name: `${ing.quantity} ${ing.unit} ${ing.name}`.trim(),
          quantity: 1,
        })),
        postal_code: request.postal_code,
        store_preference: request.store_preference ?? 'cheapest',
      }),
    })

    if (!res.ok) {
      console.error('[instacart] cart creation failed:', res.status)
      return null
    }

    return await res.json()
  } catch (err) {
    console.error('[instacart] cart error:', err)
    return null
  }
}

/**
 * Check if Instacart API is configured and available
 */
export function isInstacartApiAvailable(): boolean {
  return !!process.env.INSTACART_API_KEY
}
