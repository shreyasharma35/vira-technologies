import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createChatCompletion } from '../../../../lib/ai/openai/client'
import { AI_SYSTEM_PROMPTS } from '../../../../lib/ai/openai/prompts'
import { getDb, initDb } from '../../../../lib/db/client'
import { logger, handleApiError } from '../../../../lib/ai/logger'

export const runtime = 'nodejs'

initDb()

const ChatbotSchema = z.object({
  message: z.string().min(1, 'message is required'),
  history: z.array(z.object({ role: z.string(), content: z.string() })).optional(),
  sessionId: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { message, history, sessionId } = ChatbotSchema.parse(body)

    const systemPrompt = AI_SYSTEM_PROMPTS['chatbot']

    // Build conversation context from history
    const recentHistory = (history || []).slice(-10)
    const conversationMessages = recentHistory
      .map((m: { role: string; content: string }) => `${m.role}: ${m.content}`)
      .join('\n')

    const userMessage = conversationMessages
      ? `${conversationMessages}\nuser: ${message}`
      : message

    const reply = await createChatCompletion({
      systemPrompt,
      userMessage,
      temperature: 0.7,
      maxTokens: 2000,
    })

    // Persist user and assistant messages if a session id is provided
    if (sessionId) {
      const db = getDb()
      const userId = `msg-${Date.now()}-u`
      const assistantId = `msg-${Date.now()}-a`
      const now = new Date().toISOString()
      const insert = db.prepare(
        `INSERT OR REPLACE INTO chat_messages (id, session_id, role, content, timestamp, is_preview_sample)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      insert.run(userId, sessionId, 'user', message, now, 0)
      insert.run(assistantId, sessionId, 'assistant', reply, now, 0)
    }

    logger.info('Chatbot response generated', {
      sessionId,
      messageLength: message.length,
    })

    return NextResponse.json({
      reply,
      isPreview: false,
      disclaimer: 'AI-generated response. For project inquiries, visit our Contact page.',
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      logger.warn('Chatbot validation error', { issues: error.issues })
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }
    handleApiError(error, 'Chatbot API')
    return NextResponse.json(
      { error: 'Failed to generate response. Please try again.' },
      { status: 500 }
    )
  }
}
