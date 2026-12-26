'use client'

import type {
  AIPlaygroundClient,
  BusinessAssistantRequest,
  BusinessAssistantResponse,
  ContentGeneratorRequest,
  ContentGeneratorResponse,
  IdeaGeneratorRequest,
  IdeaGeneratorResponse,
  ChatbotRequest,
  ChatbotResponse,
} from './types'

const API_BASE = '/api/ai'

async function fetchJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.error || `Request failed with status ${res.status}`)
  }

  return res.json()
}

export const productionAIClient: AIPlaygroundClient = {
  async runBusinessAssistant(
    req: BusinessAssistantRequest
  ): Promise<BusinessAssistantResponse> {
    return fetchJson<BusinessAssistantResponse>('/business-assistant', req)
  },

  async runContentGenerator(
    req: ContentGeneratorRequest
  ): Promise<ContentGeneratorResponse> {
    return fetchJson<ContentGeneratorResponse>('/content-generator', req)
  },

  async runIdeaGenerator(
    req: IdeaGeneratorRequest
  ): Promise<IdeaGeneratorResponse> {
    return fetchJson<IdeaGeneratorResponse>('/idea-generator', req)
  },

  async runChatbot(req: ChatbotRequest): Promise<ChatbotResponse> {
    return fetchJson<ChatbotResponse>('/chatbot', req)
  },
}
