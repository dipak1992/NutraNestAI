import { providerPolicy } from '@/lib/ai/privacy'
/**
 * Unified AI text-generation service.
 *
 * Uses the model router for cost-optimized model selection.
 * Provider priority: OpenAI → Anthropic (automatic fallback).
 * Each call is wrapped with a 30-second AbortSignal timeout.
 */
import logger from '@/lib/logger'
import { getModelForTask, getModelByTier, logCost, type AITask, type ModelConfig } from './model-router'

const TIMEOUT_MS = 30_000

export interface AITextOptions {
  /** System instruction */
  system: string
  /** User message */
  user: string
  /** Max output tokens (default from model config) */
  maxTokens?: number
  /** AI task for model routing (default: 'general') */
  task?: AITask
  /** Force JSON response format (OpenAI only) */
  jsonMode?: boolean
  /** Temperature (0-2, default provider default) */
  temperature?: number
}

export interface AITokenUsage {
  prompt_tokens: number
  completion_tokens: number
}

export interface AITextResult {
  text: string
  provider: 'openai' | 'anthropic'
  model: string
  usage?: AITokenUsage
}

// ── OpenAI ────────────────────────────────────────────────────────────────────

async function callOpenAI(opts: AITextOptions, config: ModelConfig): Promise<AITextResult> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error('OPENAI_API_KEY not set')

  const { default: OpenAI } = await import('openai')
  const client = new OpenAI({ apiKey, maxRetries: 1 })

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await client.chat.completions.create(
      {
        model: config.model,
        max_tokens: opts.maxTokens ?? config.maxTokens,
        ...(opts.temperature != null ? { temperature: opts.temperature } : {}),
        ...(opts.jsonMode ? { response_format: { type: 'json_object' as const } } : {}),
        messages: [
          { role: 'system', content: opts.system },
          { role: 'user', content: opts.user },
        ],
      },
      { signal: controller.signal }
    )

    const text = response.choices[0]?.message?.content ?? ''
    const usage = response.usage
      ? { prompt_tokens: response.usage.prompt_tokens ?? 0, completion_tokens: response.usage.completion_tokens ?? 0 }
      : undefined

    if (usage) {
      logCost(opts.task ?? 'general', config, usage.prompt_tokens, usage.completion_tokens)
    }

    return { text, provider: 'openai', model: config.model, usage }
  } finally {
    clearTimeout(timer)
  }
}

// ── Anthropic ─────────────────────────────────────────────────────────────────

async function callAnthropic(opts: AITextOptions, config: ModelConfig): Promise<AITextResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey || apiKey === 'mock') throw new Error('ANTHROPIC_API_KEY not set')

  const { default: Anthropic } = await import('@anthropic-ai/sdk')
  const client = new Anthropic({ apiKey, maxRetries: 1 })

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const message = await client.messages.create(
      {
        model: config.model,
        max_tokens: opts.maxTokens ?? config.maxTokens,
        ...(opts.temperature != null ? { temperature: opts.temperature } : {}),
        system: opts.system,
        messages: [{ role: 'user', content: opts.user }],
      },
      { signal: controller.signal }
    )

    const content = message.content[0]
    if (content?.type !== 'text' || !content.text.trim()) throw new Error('Unexpected Anthropic response type')

    const usage = message.usage
      ? { prompt_tokens: message.usage.input_tokens, completion_tokens: message.usage.output_tokens }
      : undefined

    if (usage) {
      logCost(opts.task ?? 'general', config, usage.prompt_tokens, usage.completion_tokens)
    }

    return { text: content.text, provider: 'anthropic', model: config.model, usage }
  } finally {
    clearTimeout(timer)
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Call AI with automatic model routing and provider fallback.
 * Uses the model router to select the cheapest appropriate model for the task.
 */
export async function generateText(opts: AITextOptions): Promise<AITextResult> {
  if (!providerPolicy.permitsProcessing()) throw new Error('AI processing is disabled')
  const task = opts.task ?? 'general'
  const config = getModelForTask(task)

  const primary = config.provider === 'openai' ? callOpenAI : callAnthropic
  try {
    return await primary(opts, config)
  } catch (err) {
    const fallback = getModelByTier(config.provider === 'openai' ? 'fallback' : 'fast')
    const key = fallback.provider === 'openai' ? process.env.OPENAI_API_KEY : process.env.ANTHROPIC_API_KEY
    // SDK error messages can include request or response fragments.
    logger.warn('[ai/service] Provider failed', {
      task, model: config.model, fallbackAvailable: Boolean(key && key !== 'mock'),
    })
    if (!key || key === 'mock') throw err
    const retry = fallback.provider === 'openai' ? callOpenAI : callAnthropic
    return retry(opts, { ...fallback, maxTokens: config.maxTokens })
  }
}

/**
 * Strip markdown code fences from an AI JSON response.
 */
export function stripJsonFences(text: string): string {
  let clean = text.trim()
  if (clean.startsWith('```')) {
    clean = clean.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '')
  }
  return clean
}
