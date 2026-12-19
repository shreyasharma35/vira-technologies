import { PREVIEW_DISCLAIMER } from './config'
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

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function matchBusinessSample(prompt: string): string {
  const q = prompt.toLowerCase()
  if (q.includes('plan') || q.includes('new business')) {
    return '[Sample Preview] To plan a new digital business: (1) Define the core customer problem, (2) Outline a focused MVP feature list, (3) Choose a maintainable web/mobile architecture, and (4) Validate early with real user feedback before scaling.'
  }
  if (q.includes('engagement') || q.includes('customer')) {
    return '[Sample Preview] Practical ways to improve customer engagement include faster self-service portals, clear onboarding flows, timely automated notifications, and structured conversational assistance for common questions.'
  }
  if (q.includes('roadmap') || q.includes('transformation')) {
    return '[Sample Preview] A phased digital roadmap: Phase 1 — Audit manual bottlenecks; Phase 2 — Centralize records in a clean web portal & database; Phase 3 — Automate repetitive handoffs; Phase 4 — Layer in AI assistance and monitoring.'
  }
  return '[Sample Preview] AI can support business operations through structured document lookup, inquiry triage, workflow automation, and guided customer assistants—connected cleanly to your existing software.'
}

function matchChatbotSample(message: string): string {
  const q = message.toLowerCase()
  if (q.includes('service')) {
    return '[Sample Preview] Vira Technologies provides Website & Web Application Development, Mobile App Development, AI Development & Integration, Chatbot Development, Business Process Automation, Cloud & Infrastructure Management, and Server Monitoring & Technical Support.'
  }
  if (q.includes('custom') || q.includes('application')) {
    return '[Sample Preview] Yes. Vira Technologies builds custom web and mobile applications tailored around your workflows, user roles, and data requirements.'
  }
  if (q.includes('ai') || q.includes('integration')) {
    return '[Sample Preview] Yes. We design practical AI integrations—including LLM APIs, conversational assistants, and intelligent data processing—adapted to existing or new applications.'
  }
  if (q.includes('start') || q.includes('project') || q.includes('contact')) {
    return '[Sample Preview] You can start a project by visiting the Contact page (/contact), emailing viratechnologies2026@gmail.com, or calling +91 88510 03818 / +91 9899460001.'
  }
  return '[Sample Preview] This chatbot preview demonstrates Vira Technologies’ verified service information. Live AI responses will be enabled once the backend OpenAI integration is connected.'
}

export const previewAIClient: AIPlaygroundClient = {
  async runBusinessAssistant(req: BusinessAssistantRequest): Promise<BusinessAssistantResponse> {
    await delay(350)
    return {
      reply: matchBusinessSample(req.prompt),
      isPreview: true,
      disclaimer: PREVIEW_DISCLAIMER,
    }
  },

  async runContentGenerator(req: ContentGeneratorRequest): Promise<ContentGeneratorResponse> {
    await delay(350)
    const topic = req.topic.trim() || 'your digital product'
    return {
      output: `[Sample ${req.tone} ${req.contentType} Preview]\n\nTopic: ${topic}\n\n"Built for clarity and measurable usability, ${topic} brings together thoughtful design and dependable engineering to help teams work smarter every day."`,
      isPreview: true,
      disclaimer: PREVIEW_DISCLAIMER,
    }
  },

  async runIdeaGenerator(req: IdeaGeneratorRequest): Promise<IdeaGeneratorResponse> {
    await delay(350)
    const extra = req.requirements?.trim()
      ? ` Tailored focus: ${req.requirements.trim()}.`
      : ''
    return {
      ideas: [
        {
          title: `${req.industry} — ${req.category} Concept A`,
          summary: `[Sample Preview] A unified web and mobile portal streamlining intake, record organization, and status updates for ${req.industry.toLowerCase()} teams.${extra}`,
        },
        {
          title: `${req.industry} — ${req.category} Concept B`,
          summary: `[Sample Preview] An AI-assisted workflow coordinator reducing repetitive manual handoffs and surfacing clear next actions.${extra}`,
        },
        {
          title: `${req.industry} — ${req.category} Concept C`,
          summary: `[Sample Preview] A knowledge-grounded assistant helping customers and staff navigate ${req.industry.toLowerCase()} information cleanly.${extra}`,
        },
      ],
      isPreview: true,
      disclaimer: PREVIEW_DISCLAIMER,
    }
  },

  async runChatbot(req: ChatbotRequest): Promise<ChatbotResponse> {
    await delay(300)
    return {
      reply: matchChatbotSample(req.message),
      isPreview: true,
      disclaimer: PREVIEW_DISCLAIMER,
    }
  },
}
