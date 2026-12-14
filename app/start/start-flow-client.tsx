import { Nav } from '@/components/landing/Nav'
import { InstantMeal } from '@/components/instant/InstantMeal'

export function StartFlowClient() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <InstantMeal />
      </main>
    </>
  )
}
