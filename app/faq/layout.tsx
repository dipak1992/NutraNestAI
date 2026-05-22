import type { Metadata } from 'next'
import { FAQJsonLd } from '@/components/seo'

export const metadata: Metadata = {
  title: 'FAQ — MealEase',
  description:
    'Frequently asked questions about MealEase — from getting started to what Plus unlocks.',
}

const faqItems = [
  { question: 'What is MealEase?', answer: "MealEase learns your household, plans dinner, builds the grocery list, and includes Copilot for conversational meal help. It answers the food questions every family asks every week: What's for dinner tonight? What can I make from my fridge? What's the plan for this week? What do I do with leftovers? What will it cost me?" },
  { question: 'Is MealEase free to use?', answer: 'Yes. MealEase has a useful free tier that includes Tonight Suggestions, 3 meal swaps per day, 3 basic Copilot meal assists per day, a 3-day Planner preview, basic Snap & Cook, basic grocery preview, cook mode, and basic dietary filters. Plus unlocks the full connected system.' },
  { question: 'Do I need to create an account?', answer: 'Yes — a free account lets us personalize suggestions to your household, remember your preferences, and sync across devices. Sign up takes under 60 seconds with Google or email.' },
  { question: 'What does the free plan include?', answer: "The free plan includes: Tonight Suggestions, 3 meal swaps per day, 3 basic Copilot meal assists per day, a 3-day Planner preview, basic Snap & Cook, basic grocery preview, step-by-step cook mode, and basic dietary filters. It's genuinely useful, not a crippled demo." },
  { question: 'What does MealEase Plus unlock?', answer: 'Plus unlocks the full food operating system: unlimited/fair-use Copilot with voice, weekly instructions, memory, proactive nudges, plan refinements, budget swaps, grocery actions, and schedule learning, plus 7-day Planner / Weekly Autopilot, unlimited swaps and Snap & Cook usage, pantry-aware grocery lists with estimated cost, supported grocery handoff tools, Budget Intelligence, Leftovers AI, household memory, saved meal resurfacing, and post-cook follow-ups like leftovers and tomorrow\'s lunch.' },
  { question: 'What is MealEase Copilot?', answer: 'Copilot is not a generic chatbot. It is the action layer over your household food system. Free users get basic reactive meal assists. Plus users unlock weekly briefings, voice, weekly instructions like "Thai this week," memory, proactive nudges, plan refinements, budget-aware swaps, leftover monitoring, grocery actions, schedule learning, and household preference learning.' },
  { question: 'Is MealEase Copilot like ChatGPT?', answer: 'No. ChatGPT can brainstorm meal ideas, but MealEase Copilot is connected to MealEase. It can route actions across your plan, groceries, leftovers, budget, schedule patterns, and household memory so you are not rebuilding context from a blank prompt.' },
  { question: 'How much does Plus cost?', answer: 'MealEase Plus is available monthly or annually. Annual billing saves you significantly. Visit our pricing page for current rates. We also offer a 7-day free trial so you can try everything before committing.' },
  { question: 'How does Snap & Cook work?', answer: 'Open the MealEase scanner, point your camera at your open fridge or pantry, and take a photo. OpenAI-powered vision identifies visible ingredients, you can tap to correct anything, then we surface 3 recipes you can make right now with what you have — no grocery run needed.' },
  { question: 'What is Weekly Autopilot?', answer: 'Weekly Autopilot is the full Planner experience. Free users can preview 3 days; Plus unlocks the full 7-day plan with budget-aware swaps, grocery impact, household memory, and a consolidated shopping workflow.' },
  { question: 'How does Leftovers AI work?', answer: "After you cook a meal, tap 'Mark cooked'. MealEase can create tracked leftovers, update your budget, and suggest a next use like tomorrow's lunch. Leftovers AI then turns those extras into practical meals before they expire." },
  { question: 'Does it work for my diet?', answer: 'Yes. MealEase supports vegetarian, vegan, gluten-free, dairy-free, keto, paleo, halal, kosher, low-FODMAP, nut-free, and more. Set your restrictions once during onboarding — we remember them forever and never suggest meals that violate them.' },
  { question: 'Is my data private?', answer: 'Yes. Your meal history, fridge photos, and household details are yours. We never sell your data to third parties. You can delete your account and all associated data with one click from your account settings.' },
  { question: 'Can I cancel anytime?', answer: 'Absolutely. Cancel in two taps from your account page — no retention calls, no guilt trips, no hidden fees. If you cancel, you keep Plus access until the end of your current billing period.' },
]

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FAQJsonLd items={faqItems} />
      {children}
    </>
  )
}
