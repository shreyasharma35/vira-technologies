import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createChatCompletion } from '../../../../lib/ai/openai/client'
import { AI_SYSTEM_PROMPTS } from '../../../../lib/ai/openai/prompts'
import { logger, handleApiError } from '../../../../lib/ai/logger'

export const runtime = 'nodejs'

const IdeaGeneratorSchema = z.object({
  industry: z.string().min(1, 'industry is required'),
  category: z.string().min(1, 'category is required'),
  requirements: z.string().optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { industry, category, requirements } = IdeaGeneratorSchema.parse(body)

    const systemPrompt = `${AI_SYSTEM_PROMPTS['idea-generator']}

Industry: ${industry}
Category: ${category}
Additional Requirements: ${requirements || 'None specified'}

Generate exactly 3 ideas. For each idea, provide:
1. Title
2. Problem Statement
3. Solution
4. Key Features (bullet list)
5. Implementation Steps (numbered list)

Return the response as valid JSON with an "ideas" array where each item has "title" and "summary" fields.
`

    const output = await createChatCompletion({
      systemPrompt,
      userMessage: `Generate 3 ${category} ideas for the ${industry} industry${requirements ? ` with focus on: ${requirements}` : ''}.`,
      temperature: 0.8,
      maxTokens: 3000,
    })

    // Try to parse JSON, fall back to wrapping the raw response
    let ideas
    try {
      const parsed = JSON.parse(output)
      ideas = parsed.ideas || []
    } catch {
      ideas = [{ title: 'Generated Concept', summary: output }]
    }

    logger.info('Idea generator response generated', {
      industry,
      category,
      ideaCount: ideas.length,
    })

    return NextResponse.json({
      ideas,
      isPreview: false,
      disclaimer: 'AI-generated ideas. Validate market viability before investing.',
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      logger.warn('Idea Generator validation error', { issues: error.issues })
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }
    handleApiError(error, 'Idea Generator API')
    return NextResponse.json(
      { error: 'Failed to generate ideas. Please try again.' },
      { status: 500 }
    )
  }
}
