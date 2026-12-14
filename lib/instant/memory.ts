import { z } from 'zod'
export const dinnerMemory = z
  .object({
    id: z.string().trim().min(1).max(120),
    title: z.string().trim().min(1).max(160),
    ingredients: z.array(z.string().trim().min(1).max(80)).max(40).optional(),
    plates: z
      .array(z.union([z.literal(1), z.literal(0.75)]))
      .min(1)
      .max(12),
    extra: z.boolean(),
    spicy: z.boolean(),
    soft: z.boolean(),
    separate: z.boolean(),
  })
  .strict()
export type DinnerMemory = z.infer<typeof dinnerMemory>
export const memorySubject = 'Instant Meal favorite'
