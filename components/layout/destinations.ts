import { CalendarDays, Camera, ShoppingCart, User, Utensils } from 'lucide-react'

export const destinations = [
  { href: '/dashboard', label: 'Tonight', icon: Utensils },
  { href: '/planner', label: 'Plan', icon: CalendarDays },
  { href: '/dashboard/cook', label: 'Scan', icon: Camera },
  { href: '/grocery-list', label: 'Groceries', icon: ShoppingCart },
  { href: '/settings', label: 'Profile', icon: User },
] as const

export function selectedDestination(href: string, path: string) {
  if (href === '/dashboard') return path === href || path === '/dashboard/tonight'
  return path === href || path.startsWith(href + '/')
}
