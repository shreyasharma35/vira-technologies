import type {
  AIToolId,
  ContentTypeOption,
  ToneOption,
  IndustryOption,
  IdeaCategoryOption,
} from './types'

export const PREVIEW_DISCLAIMER =
  'PREVIEW MODE — AI INTEGRATION COMING SOON. This is a predefined sample demonstration, not a live AI-generated response.'

/**
 * Documented proposed backend endpoints for future co-founder implementation.
 * These routes are not yet active in the frontend-only phase.
 */
export const PROPOSED_AI_ENDPOINTS: Record<AIToolId, string> = {
  'business-assistant': '/api/ai/business-assistant',
  'content-generator': '/api/ai/content-generator',
  'idea-generator': '/api/ai/idea-generator',
  chatbot: '/api/ai/chatbot',
}

export interface AIToolConfig {
  id: AIToolId
  number: string
  title: string
  shortLabel: string
  description: string
  proposedEndpoint: string
}

export const AI_TOOLS_CONFIG: AIToolConfig[] = [
  {
    id: 'business-assistant',
    number: '01',
    title: 'AI Business Assistant',
    shortLabel: 'Business Assistant',
    description:
      'An intelligent assistant concept designed to help businesses explore ideas, organize information and solve everyday business challenges.',
    proposedEndpoint: PROPOSED_AI_ENDPOINTS['business-assistant'],
  },
  {
    id: 'content-generator',
    number: '02',
    title: 'AI Content Generator',
    shortLabel: 'Content Generator',
    description:
      'Explore how AI can assist with creating structured content for websites, marketing and business communication.',
    proposedEndpoint: PROPOSED_AI_ENDPOINTS['content-generator'],
  },
  {
    id: 'idea-generator',
    number: '03',
    title: 'AI Idea Generator',
    shortLabel: 'Idea Generator',
    description:
      'Explore new product ideas, startup concepts and innovative digital opportunities.',
    proposedEndpoint: PROPOSED_AI_ENDPOINTS['idea-generator'],
  },
  {
    id: 'chatbot',
    number: '04',
    title: 'AI Chatbot Experience',
    shortLabel: 'Chatbot Experience',
    description:
      'Explore a conversational assistant interface that demonstrates how intelligent chatbots can improve digital customer experiences.',
    proposedEndpoint: PROPOSED_AI_ENDPOINTS.chatbot,
  },
]

export const BUSINESS_ASSISTANT_PROMPTS: string[] = [
  'Help me plan a new business.',
  'Suggest ways to improve customer engagement.',
  'Create a digital transformation roadmap.',
  'How can AI improve my business operations?',
]

export const CONTENT_TYPES: ContentTypeOption[] = [
  'Website content',
  'Social media captions',
  'Marketing copy',
  'Product descriptions',
  'Professional emails',
]

export const CONTENT_TONES: ToneOption[] = [
  'Professional',
  'Friendly',
  'Creative',
  'Persuasive',
]

export const IDEA_INDUSTRIES: IndustryOption[] = [
  'Healthcare',
  'Education',
  'E-commerce',
  'Finance',
  'Real Estate',
  'Technology',
  'Other',
]

export const IDEA_CATEGORIES: IdeaCategoryOption[] = [
  'Startup Ideas',
  'App Ideas',
  'Business Automation',
  'AI-Powered Products',
  'Digital Solutions',
]

export const CHATBOT_SUGGESTED_QUESTIONS: string[] = [
  'What services does Vira Technologies provide?',
  'Can you build a custom application?',
  'Do you provide AI integration?',
  'How can I start a project?',
]
