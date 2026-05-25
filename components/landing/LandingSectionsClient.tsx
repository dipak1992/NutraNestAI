'use client'

import { HowItWorks } from './HowItWorks'
import { ProductProofStrip } from './ProductProofStrip'
import { StoryBridge } from './StoryBridge'
import { FivePillarsSection } from './FivePillarsSection'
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
      <ProductProofStrip />
      <StoryBridge />
      <FivePillarsSection />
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
