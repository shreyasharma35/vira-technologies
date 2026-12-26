import { NextResponse } from 'next/server'
import { createChatCompletion } from '../../../../lib/ai/openai/client'
import { AI_SYSTEM_PROMPTS } from '../../../../lib/ai/openai/prompts'
import { logger, handleApiError } from '../../../../lib/ai/logger'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { prompt, history } = body

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const systemPrompt = AI_SYSTEM_PROMPTS['business-assistant']

    const reply = await createChatCompletion({
      systemPrompt,
      userMessage: prompt,
      temperature: 0.7,
      maxTokens: 2000,
    })

    logger.info('Business assistant response generated', {
      promptLength: prompt.length,
    })

    return NextResponse.json({
      reply,
      isPreview: false,
      disclaimer: 'AI-generated response. Please verify critical business decisions with a professional.',
    })
  } catch (error) {
    handleApiError(error, 'Business Assistant API')
    return NextResponse.json(
      { error: 'Failed to generate response. Please try again.' },
      { status: 500 }
    )
  }
}
