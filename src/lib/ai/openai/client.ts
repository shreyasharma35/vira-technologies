import OpenAI from 'openai'

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface ChatCompletionOptions {
  systemPrompt: string
  userMessage: string
  temperature?: number
  maxTokens?: number
  model?: string
}

export async function createChatCompletion(options: ChatCompletionOptions): Promise<string> {
  const model = options.model || process.env.OPENAI_MODEL || 'gpt-4o-mini'
  const temperature = options.temperature ?? parseFloat(process.env.OPENAI_TEMPERATURE || '0.7')
  const maxTokens = options.maxTokens ?? parseInt(process.env.OPENAI_MAX_TOKENS || '2000')

  const response = await openai.chat.completions.create({
    model,
    temperature,
    max_tokens: maxTokens,
    messages: [
      { role: 'system', content: options.systemPrompt },
      { role: 'user', content: options.userMessage },
    ],
  })

  return response.choices[0]?.message?.content ?? 'No response received'
}

export function getOpenAIClient(): OpenAI {
  return openai
}