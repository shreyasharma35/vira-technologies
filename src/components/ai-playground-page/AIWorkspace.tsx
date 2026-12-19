'use client'

import { useState } from 'react'
import { Brain, FileText, Lightbulb, MessageSquare, Info } from 'lucide-react'
import { AI_TOOLS_CONFIG, PREVIEW_DISCLAIMER } from '../../lib/ai/config'
import { previewAIClient } from '../../lib/ai/previewClient'
import type { AIToolId } from '../../lib/ai/types'
import BusinessAssistantTool from './tools/BusinessAssistantTool'
import ContentGeneratorTool from './tools/ContentGeneratorTool'
import IdeaGeneratorTool from './tools/IdeaGeneratorTool'
import ChatbotTool from './tools/ChatbotTool'

const TOOL_ICONS: Record<AIToolId, typeof Brain> = {
  'business-assistant': Brain,
  'content-generator': FileText,
  'idea-generator': Lightbulb,
  chatbot: MessageSquare,
}

export default function AIWorkspace() {
  const [activeTool, setActiveTool] = useState<AIToolId>('business-assistant')

  const currentConfig =
    AI_TOOLS_CONFIG.find((t) => t.id === activeTool) || AI_TOOLS_CONFIG[0]

  return (
    <section id="ai-workspace" className="section-padding bg-ivory text-midnight scroll-mt-24">
      <div className="container">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
            Interactive Tools
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mt-2 mb-4">
            Your AI Workspace.
          </h2>
          <p className="text-base sm:text-lg text-slate">
            Explore different ways AI can support business operations, creativity and intelligent
            digital experiences.
          </p>
        </div>

        {/* Workspace Container */}
        <div className="rounded-3xl bg-midnight text-ivory border border-slate/60 shadow-bold overflow-hidden">
          {/* Preview Mode Banner */}
          <div className="px-5 py-3.5 bg-dark border-b border-copper/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-sand">
              <Info className="w-4 h-4 text-copper flex-shrink-0" />
              <span>
                <strong className="text-ivory">PREVIEW MODE — AI INTEGRATION COMING SOON:</strong>{' '}
                {PREVIEW_DISCLAIMER}
              </span>
            </div>
            <span className="text-[11px] font-mono text-copper whitespace-nowrap">
              Future endpoint: {currentConfig.proposedEndpoint}
            </span>
          </div>

          {/* 4-Tool Tab Navigation */}
          <div
            role="tablist"
            aria-label="AI Playground tools"
            className="p-4 sm:p-5 bg-dark/60 border-b border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {AI_TOOLS_CONFIG.map((tool) => {
              const Icon = TOOL_ICONS[tool.id]
              const active = activeTool === tool.id
              return (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTool(tool.id)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                    active
                      ? 'bg-copper text-white border-copper shadow-copper'
                      : 'bg-midnight/90 text-sand border-white/10 hover:border-copper/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      active ? 'bg-white/20 text-white' : 'bg-dark text-copper'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`text-[10px] font-mono block ${
                        active ? 'text-white/85' : 'text-copper'
                      }`}
                    >
                      TOOL {tool.number}
                    </span>
                    <span className="font-display text-sm font-bold block truncate">
                      {tool.shortLabel}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Tool Header & Workspace */}
          <div className="p-5 sm:p-8 space-y-6">
            <div className="border-b border-white/10 pb-5">
              <h3 className="font-display text-2xl font-bold text-ivory mb-1.5">
                {currentConfig.title}
              </h3>
              <p className="text-sm sm:text-base text-ivory/75 max-w-3xl">
                {currentConfig.description}
              </p>
            </div>

            {activeTool === 'business-assistant' && (
              <BusinessAssistantTool client={previewAIClient} />
            )}
            {activeTool === 'content-generator' && (
              <ContentGeneratorTool client={previewAIClient} />
            )}
            {activeTool === 'idea-generator' && (
              <IdeaGeneratorTool client={previewAIClient} />
            )}
            {activeTool === 'chatbot' && <ChatbotTool client={previewAIClient} />}
          </div>
        </div>
      </div>
    </section>
  )
}
