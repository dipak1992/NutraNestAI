import { redirect } from 'next/navigation'
import { storeLink } from '../ios-link'

export function GET() {
  redirect(storeLink('qr') || '/#iphone')
}
