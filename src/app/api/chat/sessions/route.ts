import { NextResponse } from 'next/server'
import { getDb, initDb } from '../../../../lib/db/client'

export const runtime = 'nodejs'

initDb()

export async function GET() {
  try {
    const db = getDb()
    const sessions = db
      .prepare(
        `SELECT s.id, s.title, s.created_at, s.updated_at,
                COUNT(m.id) as message_count
         FROM chat_sessions s
         LEFT JOIN chat_messages m ON m.session_id = s.id
         GROUP BY s.id
         ORDER BY s.updated_at DESC`
      )
      .all()
    return NextResponse.json({ sessions })
  } catch (error) {
    console.error('Get chat sessions error:', error)
    return NextResponse.json(
      { error: 'Failed to load chat sessions' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const { title } = (await req.json()) as { title?: string }
    const db = getDb()
    const id = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    db.prepare(
      `INSERT INTO chat_sessions (id, title) VALUES (?, ?)`
    ).run(id, title || 'New Conversation')
    return NextResponse.json({ id, title: title || 'New Conversation' })
  } catch (error) {
    console.error('Create chat session error:', error)
    return NextResponse.json(
      { error: 'Failed to create chat session' },
      { status: 500 }
    )
  }
}
