import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createChatCompletion } from '../../../../lib/ai/openai/client'
import { AI_SYSTEM_PROMPTS } from '../../../../lib/ai/openai/prompts'
import { logger, handleApiError } from '../../../../lib/ai/logger'

export const runtime = 'nodejs'

const ContentGeneratorSchema = z.object({
  contentType: z.string().min(1, 'contentType is required'),
  topic: z.string().min(1, 'topic is required'),
  tone: z.string().min(1, 'tone is required'),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { contentType, topic, tone } = ContentGeneratorSchema.parse(body)

    const systemPrompt = `${AI_SYSTEM_PROMPTS['content-generator']}

Generate content of type: ${contentType}
Topic: ${topic}
Tone: ${tone}
`

    const output = await createChatCompletion({
      systemPrompt,
      userMessage: `Generate ${contentType} about "${topic}" in a ${tone} tone.`,
      temperature: 0.7,
      maxTokens: 2000,
    })

    logger.info('Content generator response generated', {
      contentType,
      topic,
    })

    return NextResponse.json({
      output,
      isPreview: false,
      disclaimer: 'AI-generated content. Review before publishing.',
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      logger.warn('Content Generator validation error', { issues: error.issues })
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }
    handleApiError(error, 'Content Generator API')
    return NextResponse.json(
      { error: 'Failed to generate content. Please try again.' },
      { status: 500 }
    )
  }
}
