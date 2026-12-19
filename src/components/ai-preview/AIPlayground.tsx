'use client'

import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, Sparkles, Terminal, Bot, Info } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const MODES = [
  {
    id: 'assistant',
    label: 'AI Integration',
    prompt: 'How can Vira integrate AI into our existing workflow?',
    reply:
      '[Simulated Demo] We design practical AI integrations—connecting structured APIs, document retrieval, and workflow triggers so teams automate repetitive analysis without replacing core systems.',
  },
  {
    id: 'automation',
    label: 'Automation',
    prompt: 'What processes can we automate first?',
    reply:
      '[Simulated Demo] High-impact starting points include intake routing, status notifications, data validation between tools, and scheduled operational reporting.',
  },
  {
    id: 'architecture',
    label: 'Architecture',
    prompt: 'How do you structure scalable web and cloud systems?',
    reply:
      '[Simulated Demo] We pair modular frontend applications with clean API layers (such as FastAPI or Node services), relational databases like PostgreSQL, and monitored cloud deployments.',
  },
]

const FALLBACK_RESPONSES = [
  '[Simulated Demo] This interactive preview demonstrates conversational UX patterns—custom assistants can connect to your approved knowledge bases and internal APIs.',
  '[Simulated Demo] Our engineering team builds conversational interfaces with clear guardrails, structured handoffs, and audit-friendly logging.',
  '[Simulated Demo] Explore our Technology Showcase below to see how frontend interfaces, APIs, AI modules, and cloud monitoring connect in production.',
]

export default function AIPlayground() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  const [activeMode, setActiveMode] = useState(MODES[0].id)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Welcome to the Vira AI Interface Preview. Select a sample prompt or type a message below to test the demo interaction flow.',
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = chatScrollRef.current
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  }, [messages, isTyping])

  const sendMessage = (text: string, presetReply?: string) => {
    const trimmed = text.trim()
    if (!trimmed || isTyping) return

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    }

    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setIsTyping(true)

    const delay = reducedMotion ? 150 : 750
    setTimeout(() => {
      const reply =
        presetReply ||
        FALLBACK_RESPONSES[messages.length % FALLBACK_RESPONSES.length]
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: reply,
        },
      ])
      setIsTyping(false)
    }, delay)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(inputValue)
    }
  }

  return (
    <section id="ai-demo" className="section-padding bg-midnight text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[280px] bg-copper/10 blur-[110px] pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark/80 border border-copper/40 mb-5">
            <Sparkles className="w-4 h-4 text-copper" />
            <span className="text-sand font-semibold text-xs uppercase tracking-wider">
              Interactive AI Preview • Demo Mode
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
            Experience AI interface design in action.
          </h2>

          <p className="text-base sm:text-lg text-ivory/75 max-w-2xl mx-auto">
            A visual demonstration of how Vira designs structured conversational interfaces.
            Responses shown here are pre-defined demo examples and not connected to a live AI
            model.
          </p>
        </motion.div>

        {/* Interactive Console */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.15, ease: 'easeOut' }}
          className="max-w-4xl mx-auto rounded-3xl bg-dark border border-white/15 shadow-dark-card overflow-hidden"
        >
          {/* Top Console Bar */}
          <div className="px-5 py-4 bg-midnight/90 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center flex-shrink-0">
                <Terminal className="w-5 h-5 text-copper" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-ivory">
                  Vira Conversational UI Preview
                </h3>
                <div className="flex items-center gap-2 text-xs text-sand/75">
                  <span className="w-2 h-2 rounded-full bg-copper" />
                  <span>Demo Interface — Simulated Responses Only</span>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate/50 border border-white/10 text-xs text-sand self-start sm:self-auto">
              <Info className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span>Not Connected to Live LLM</span>
            </div>
          </div>

          {/* Mode / Prompt Selector */}
          <div className="px-5 py-3 bg-dark/90 border-b border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted mr-1">Try a demo topic:</span>
            {MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setActiveMode(mode.id)
                  sendMessage(mode.prompt, mode.reply)
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeMode === mode.id
                    ? 'bg-copper text-white'
                    : 'bg-midnight text-sand/85 border border-white/10 hover:border-copper/50'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* Message Viewport */}
          <div
            ref={chatScrollRef}
            className="h-[320px] sm:h-[360px] overflow-y-auto p-5 sm:p-6 space-y-4 bg-gradient-to-b from-dark to-midnight/60"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-copper/20 border border-copper/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-copper" />
                  </div>
                )}

                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed max-w-[85%] sm:max-w-[78%] ${
                    message.role === 'user'
                      ? 'bg-copper text-white'
                      : 'bg-slate/45 text-ivory border border-white/10'
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-copper/20 border border-copper/40 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-copper" />
                </div>
                <div className="rounded-2xl px-4 py-3 bg-slate/45 border border-white/10 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-sand animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="p-4 sm:p-5 bg-midnight/95 border-t border-white/10">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a test prompt to preview the demo flow..."
                aria-label="Demo prompt input"
                disabled={isTyping}
                className="flex-1 px-4 py-3 rounded-xl bg-dark border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper"
              />
              <button
                type="button"
                onClick={() => sendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                className="px-6 py-3 rounded-xl bg-copper text-white text-sm font-semibold hover:bg-copper/90 disabled:opacity-45 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Demo</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
