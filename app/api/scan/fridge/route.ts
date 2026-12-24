import { providerPolicy, unavailable } from '@/lib/ai/privacy'
import { accountProfile } from '@/lib/paywall/profile'
import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { checkAndIncrementScanUsage } from '@/lib/scan/gating'
import { validateScanImageStrict } from '@/lib/scan/upload-validation'
import { analyzeFridgeImage, detectIngredients } from '@/lib/scan/openai-vision'

export async function POST(req: NextRequest) {
  if (!providerPolicy.permitsProcessing()) return unavailable()
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await req.formData()
    const image = formData.get('image') as File | null

    const imageError = await validateScanImageStrict(image)
    if (imageError) return imageError

    const isPlusMember = (await accountProfile(supabase, user.id)).paid

    // Gate check (3 fridge scans/week for free users)
    const gateReason = await checkAndIncrementScanUsage(user.id, 'fridge', isPlusMember)
    if (gateReason) {
      return NextResponse.json({ error: 'Rate limit exceeded', reason: gateReason }, { status: 429 })
    }

    if (formData.get('mode') === 'ingredients') return NextResponse.json(await detectIngredients(image!))
    const result = await analyzeFridgeImage(image!)

    return NextResponse.json(result)
  } catch {
    return NextResponse.json({ error: 'Recognition unavailable' }, { status: 502 })
  }
}
