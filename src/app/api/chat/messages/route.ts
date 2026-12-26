import { NextResponse } from 'next/server'
import { getDb, initDb } from '../../../../lib/db/client'

export const runtime = 'nodejs'

initDb()

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const sessionId = searchParams.get('sessionId')
    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId is required' },
        { status: 400 }
      )
    }

    const db = getDb()
    const messages = db
      .prepare(
        `SELECT id, role, content, timestamp, is_preview_sample
         FROM chat_messages
         WHERE session_id = ?
         ORDER BY created_at ASC`
      )
      .all(sessionId)
    return NextResponse.json({ messages })
  } catch (error) {
    console.error('Get chat messages error:', error)
    return NextResponse.json(
      { error: 'Failed to load chat messages' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const { sessionId, messages } = (await req.json()) as {
      sessionId: string
      messages: Array<{
        id: string
        role: 'user' | 'assistant'
        content: string
        timestamp: string
        is_preview_sample?: boolean
      }>
    }

    if (!sessionId || !messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'sessionId and messages are required' },
        { status: 400 }
      )
    }

    const db = getDb()
    const insert = db.prepare(
      `INSERT OR REPLACE INTO chat_messages (id, session_id, role, content, timestamp, is_preview_sample)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    const transaction = db.transaction((msgs: typeof messages) => {
      for (const m of msgs) {
        insert.run(
          m.id,
          sessionId,
          m.role,
          m.content,
          m.timestamp,
          m.is_preview_sample ? 1 : 0
        )
      }
    })
    transaction(messages)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Save chat messages error:', error)
    return NextResponse.json(
      { error: 'Failed to save chat messages' },
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const sessionId = searchParams.get('sessionId')
    if (!sessionId) {
      return NextResponse.json(
        { error: 'sessionId is required' },
        { status: 400 }
      )
    }

    const db = getDb()
    db.prepare(`DELETE FROM chat_sessions WHERE id = ?`).run(sessionId)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete chat session error:', error)
    return NextResponse.json(
      { error: 'Failed to delete chat session' },
      { status: 500 }
    )
  }
}
