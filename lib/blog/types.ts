export type BlogCategory =
  | 'tonight'
  | 'leftovers'
  | 'budget'
  | 'weekly'
  | 'pantry'
  | 'commercial'
  | 'autopilot'
  | 'snap'
  | 'household'

export const CATEGORY_LABELS: Record<BlogCategory, string> = {
  tonight: 'Tonight',
  leftovers: 'Leftovers',
  budget: 'Budget',
  weekly: 'Weekly Planning',
  pantry: 'Pantry & Fridge',
  commercial: 'Meal Planning Apps',
  autopilot: 'Planning routines',
  snap: 'Photos & ingredients',
  household: 'Family meals',
}

export type BlogFrontmatter = {
  title: string
  description: string
  publishedAt: string // YYYY-MM-DD
  updatedAt?: string
  author: string
  category: BlogCategory
  tags?: string[]
  coverImage?: string
  recipe?: {
    image: string
    alt: string
    servings: number
    ingredients: string[]
    steps: string[]
  }
  draft?: boolean
}

export type BlogPost = BlogFrontmatter & {
  slug: string
  readingTimeMinutes: number
  wordCount: number
}
