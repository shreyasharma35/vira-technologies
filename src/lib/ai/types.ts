export type AIToolId =
  | 'business-assistant'
  | 'content-generator'
  | 'idea-generator'
  | 'chatbot'

export interface AIChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  isPreviewSample?: boolean
}

export interface BusinessAssistantRequest {
  prompt: string
  history: AIChatMessage[]
}

export interface BusinessAssistantResponse {
  reply: string
  isPreview: boolean
  disclaimer: string
}

export type ContentTypeOption =
  | 'Website content'
  | 'Social media captions'
  | 'Marketing copy'
  | 'Product descriptions'
  | 'Professional emails'

export type ToneOption = 'Professional' | 'Friendly' | 'Creative' | 'Persuasive'

export interface ContentGeneratorRequest {
  contentType: ContentTypeOption
  topic: string
  tone: ToneOption
}

export interface ContentGeneratorResponse {
  output: string
  isPreview: boolean
  disclaimer: string
}

export type IndustryOption =
  | 'Healthcare'
  | 'Education'
  | 'E-commerce'
  | 'Finance'
  | 'Real Estate'
  | 'Technology'
  | 'Other'

export type IdeaCategoryOption =
  | 'Startup Ideas'
  | 'App Ideas'
  | 'Business Automation'
  | 'AI-Powered Products'
  | 'Digital Solutions'

export interface IdeaGeneratorRequest {
  industry: IndustryOption
  category: IdeaCategoryOption
  requirements?: string
}

export interface GeneratedIdeaItem {
  title: string
  summary: string
}

export interface IdeaGeneratorResponse {
  ideas: GeneratedIdeaItem[]
  isPreview: boolean
  disclaimer: string
}

export interface ChatbotRequest {
  message: string
  history: AIChatMessage[]
}

export interface ChatbotResponse {
  reply: string
  isPreview: boolean
  disclaimer: string
}

/**
 * Integration boundary for future backend / OpenAI API connection.
 * UI components call this interface instead of hardcoding fetch URLs.
 */
export interface AIPlaygroundClient {
  runBusinessAssistant(req: BusinessAssistantRequest): Promise<BusinessAssistantResponse>
  runContentGenerator(req: ContentGeneratorRequest): Promise<ContentGeneratorResponse>
  runIdeaGenerator(req: IdeaGeneratorRequest): Promise<IdeaGeneratorResponse>
  runChatbot(req: ChatbotRequest): Promise<ChatbotResponse>
}
