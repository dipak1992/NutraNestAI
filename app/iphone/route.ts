import { redirect } from 'next/navigation'
import { download } from '../ios-link'

export function GET() {
  redirect(download || '/#iphone')
}
