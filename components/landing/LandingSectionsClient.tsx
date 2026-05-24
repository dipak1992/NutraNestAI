'use client'

import { HowItWorks } from './HowItWorks'
import { ConversionStory } from './ConversionStory'
import { FivePillarsSection } from './FivePillarsSection'
import { AutopilotSection } from './AutopilotSection'
import { GroceryCommerceSection } from './GroceryCommerceSection'
import { CopilotShowcase } from './CopilotShowcase'
import { ComparisonTable } from './ComparisonTable'
import { SocialProof } from './SocialProof'
import { FounderNote } from './FounderNote'
import { PricingTeaser } from './PricingTeaser'
import { FAQ } from './FAQ'
import { FinalCTA } from './FinalCTA'
import { Footer } from './Footer'

export function LandingSectionsClient() {
  return (
    <>
      <HowItWorks />
      <ConversionStory />
      <FivePillarsSection />
      <AutopilotSection />
      <GroceryCommerceSection />
      <CopilotShowcase />
      <ComparisonTable />
      <SocialProof />
      <FounderNote />
      <PricingTeaser />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  )
}
