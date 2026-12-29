import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateProactiveNudges } from '@/lib/nudges/proactive'

export async function GET() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ nudges: [] })
  }

  try {
    const nudges = await generateProactiveNudges(user.id)
    return NextResponse.json({ nudges })
  } catch (err) {
    console.error('[nudges] generation error:', err)
    return NextResponse.json({ nudges: [] })
  }
}
