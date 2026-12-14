import { create } from 'zustand'
import { STEPS, type StepId } from '@/lib/onboarding/steps'

// ─── Types ────────────────────────────────────────────────────────────────────

type OnboardingData = {
  /** Step: household — number of people in the household */
  householdSize: number
  /** Step: goal — primary cooking goal selected by the user */
  cookingGoal: string | null
  /** Step: dietary — dietary restrictions/preferences */
  dietary: string[]
  // The fields below are collected by step components that exist but are not
  // currently wired into the active STEPS flow. They are kept here so those
  // components continue to compile and can be activated without store changes.
  cuisinePreferences: string[]
  spiceTolerance: 'none' | 'mild' | 'medium' | 'hot'
  budgetStyle: number
  pickyEaterMode: boolean
  dislikes: string[]
  skillLevel: 'beginner' | 'intermediate' | 'advanced'
  weeklyBudget: number | null
}

type OnboardingStore = {
  sessionDefaults?: { userId: string; data: OnboardingData }
  step: StepId
  data: OnboardingData
  isSubmitting: boolean
  error: string | null

  setStep: (s: StepId) => void
  next: () => void
  back: () => void
  patch: (patch: Partial<OnboardingData>) => void
  submit: () => Promise<boolean>
}

const DEFAULT_DATA: OnboardingData = {
  householdSize: 2,
  cookingGoal: null,
  dietary: [],
  cuisinePreferences: [],
  spiceTolerance: 'mild',
  budgetStyle: 2,
  pickyEaterMode: false,
  dislikes: [],
  skillLevel: 'intermediate',
  weeklyBudget: null,
}

// ─── Store (plain Zustand v5, no immer) ───────────────────────────────────────

export const useOnboardingStore = create<OnboardingStore>((set, get) => ({
  step: 'household',
  data: DEFAULT_DATA,
  isSubmitting: false,
  error: null,

  setStep: (s) => set({ step: s }),

  next: () => {
    const idx = STEPS.findIndex((s) => s.id === get().step)
    if (idx < STEPS.length - 1) set({ step: STEPS[idx + 1].id })
  },

  back: () => {
    const idx = STEPS.findIndex((s) => s.id === get().step)
    if (idx > 0) set({ step: STEPS[idx - 1].id })
  },

  patch: (patch) =>
    set((state) => ({
      data: { ...state.data, ...patch },
    })),

  submit: async () => {
    set({ isSubmitting: true, error: null })
    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(get().data),
      })
      if (!res.ok) throw new Error('Setup incomplete')
      const result = await res.json()
      set({
        isSubmitting: false,
        sessionDefaults: result.userId ? { userId: result.userId, data: get().data } : undefined,
      })
      return true
    } catch {
      set({
        isSubmitting: false,
        error: 'We couldn’t save setup. Try again or continue and check your preferences before cooking.',
      })
      return false
    }
  },
}))
