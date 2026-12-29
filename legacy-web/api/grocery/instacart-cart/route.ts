import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createShoppableCart, isInstacartApiAvailable } from '@/lib/grocery/instacart-api'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!isInstacartApiAvailable()) {
    return NextResponse.json(
      {
        error: 'Instacart API not configured',
        fallback: 'affiliate',
        affiliate_url: 'https://www.instacart.com',
      },
      { status: 503 }
    )
  }

  const body = await req.json()
  const { ingredients, postal_code } = body

  if (!ingredients || !postal_code) {
    return NextResponse.json(
      { error: 'Missing ingredients or postal_code' },
      { status: 400 }
    )
  }

  const result = await createShoppableCart({
    ingredients,
    postal_code,
    store_preference: body.store_preference ?? 'cheapest',
  })

  if (!result) {
    return NextResponse.json(
      {
        error: 'Cart creation failed',
        fallback: 'affiliate',
      },
      { status: 502 }
    )
  }

  return NextResponse.json(result)
}
