'use client'

import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import { Send, Trash2, Bot, User, AlertCircle } from 'lucide-react'
import { CHATBOT_SUGGESTED_QUESTIONS } from '../../../lib/ai/config'
import type { AIChatMessage, AIPlaygroundClient } from '../../../lib/ai/types'

const WELCOME_MSG: AIChatMessage = {
  id: 'cb-welcome',
  role: 'assistant',
  content:
    'Hello! This is a frontend preview of Vira Technologies’ conversational assistant interface. Ask a question about our verified services or select a suggested question to test the preview.',
  timestamp: 'Preview',
  isPreviewSample: true,
}

export default function ChatbotTool({ client }: { client: AIPlaygroundClient }) {
  const [messages, setMessages] = useState<AIChatMessage[]>([WELCOME_MSG])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  const sendQuestion = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    setError(null)
    const userMsg: AIChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: 'Now',
    }
    const nextHistory = [...messages, userMsg]
    setMessages(nextHistory)
    setInput('')
    setLoading(true)

    try {
      const res = await client.runChatbot({
        message: trimmed,
        history: nextHistory,
      })
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: res.reply,
          timestamp: res.isPreview ? 'Sample Preview' : 'Live',
          isPreviewSample: res.isPreview,
        },
      ])
    } catch {
      setError('Unable to load chatbot preview response.')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendQuestion(input)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 space-y-4">
        <div className="rounded-2xl bg-dark/80 border border-white/10 p-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-copper">
            Suggested Questions
          </p>
          <div className="space-y-2">
            {CHATBOT_SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={loading}
                onClick={() => sendQuestion(q)}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-midnight border border-white/10 hover:border-copper/60 text-xs sm:text-sm text-sand hover:text-white transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMessages([WELCOME_MSG])
            setError(null)
            setInput('')
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-midnight border border-white/15 hover:border-copper/60 text-xs font-semibold text-ivory/85 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5 text-copper" />
          <span>Clear Chat</span>
        </button>
      </div>

      <div className="lg:col-span-8 rounded-2xl bg-dark border border-white/10 flex flex-col overflow-hidden">
        <div
          ref={scrollRef}
          className="h-[340px] sm:h-[380px] overflow-y-auto p-5 space-y-4"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg bg-copper/20 border border-copper/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-copper" />
                </div>
              )}

              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed max-w-[85%] ${
                  msg.role === 'user'
                    ? 'bg-copper text-white'
                    : 'bg-slate/45 text-ivory border border-white/10'
                }`}
              >
                <p>{msg.content}</p>
                <span className="block text-[10px] opacity-65 mt-1.5">{msg.timestamp}</span>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate/70 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-sand" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-xs text-sand">
              <div className="w-8 h-8 rounded-lg bg-copper/20 border border-copper/40 flex items-center justify-center">
                <Bot className="w-4 h-4 text-copper" />
              </div>
              <span className="px-4 py-2.5 rounded-2xl bg-slate/35 border border-white/10">
                Loading preview reply...
              </span>
            </div>
          )}
        </div>

        {error && (
          <div className="mx-5 mb-3 px-3.5 py-2 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="p-4 bg-midnight/95 border-t border-white/10 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Vira Technologies' verified services..."
            aria-label="Chatbot message"
            disabled={loading}
            className="flex-1 px-4 py-3 rounded-xl bg-dark border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper"
          />
          <button
            type="button"
            disabled={!input.trim() || loading}
            onClick={() => sendQuestion(input)}
            className="px-6 py-3 rounded-xl bg-copper text-white text-sm font-semibold hover:bg-copper/90 disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  )
}
