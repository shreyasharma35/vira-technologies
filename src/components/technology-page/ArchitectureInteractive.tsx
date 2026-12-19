'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Layout,
  Server,
  Database,
  Brain,
  Cloud,
  Activity,
  ArrowRight,
  Layers,
} from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const layers = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Layout,
    plainSummary: 'What your users see and interact with in their browser or mobile device.',
    roleDetail:
      'Handles page layout, forms, navigation, and instant visual feedback—sending clean requests to the backend and rendering responses clearly.',
    next: 'Backend APIs',
  },
  {
    id: 'backend',
    label: 'Backend APIs',
    icon: Server,
    plainSummary: 'The rulebook and coordinator that processes requests securely.',
    roleDetail:
      'Verifies user permissions, runs business logic, validates incoming data, and orchestrates communication between the interface, database, and external services.',
    next: 'Database',
  },
  {
    id: 'database',
    label: 'Database',
    icon: Database,
    plainSummary: 'Organized long-term memory for your application records.',
    roleDetail:
      'Stores user accounts, operational records, and relationships reliably so information can be searched, updated, and reported accurately.',
    next: 'AI & Integrations',
  },
  {
    id: 'ai',
    label: 'AI & Integrations',
    icon: Brain,
    plainSummary: 'Smart assistance and connections to external tools.',
    roleDetail:
      'Adds natural-language understanding, summarization, automated notifications, and third-party service integrations where they save manual effort.',
    next: 'Cloud Infrastructure',
  },
  {
    id: 'cloud',
    label: 'Cloud Infrastructure',
    icon: Cloud,
    plainSummary: 'The hosting environment where everything runs reliably.',
    roleDetail:
      'Provides servers, containers, SSL security, domains, and repeatable deployment pipelines so updates ship smoothly.',
    next: 'Monitoring',
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: Activity,
    plainSummary: 'Continuous health visibility for live applications.',
    roleDetail:
      'Tracks uptime, server resource usage, and error logs so technical teams detect and resolve issues early.',
    next: 'Continuous Improvement',
  },
]

export default function ArchitectureInteractive() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()
  const [activeId, setActiveId] = useState(layers[0].id)

  const current = layers.find((l) => l.id === activeId) || layers[0]

  return (
    <section className="section-padding bg-dark text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-midnight border border-copper/40 mb-5">
            <Layers className="w-4 h-4 text-copper" />
            <span className="text-sand font-semibold text-xs uppercase tracking-wider">
              How Everything Works Together
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
            From Interface to Infrastructure.
          </h2>

          <p className="text-base sm:text-lg text-ivory/75">
            Select any layer below to see how user actions travel smoothly from the screen down to
            monitored cloud systems.
          </p>
        </motion.div>

        <div className="rounded-3xl bg-midnight/90 border border-white/10 p-5 sm:p-8 shadow-dark-card">
          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-8 right-8 h-0.5 bg-white/10 overflow-hidden">
              <motion.div
                className="h-full w-1/3 bg-gradient-to-r from-transparent via-copper to-sand"
                animate={reducedMotion ? undefined : { x: ['-100%', '300%'] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative z-10">
              {layers.map((layer, idx) => {
                const Icon = layer.icon
                const active = activeId === layer.id
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveId(layer.id)}
                    className={`p-4 rounded-2xl border text-left lg:text-center transition-all flex lg:flex-col items-center gap-3 ${
                      active
                        ? 'bg-slate border-copper shadow-copper'
                        : 'bg-dark/90 border-white/10 hover:border-copper/50'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        active
                          ? 'bg-copper text-white'
                          : 'bg-midnight text-copper border border-white/10'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono text-copper block">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-sm font-bold text-ivory">
                        {layer.label}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-slate/60 via-dark to-slate/40 border border-copper/35 p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-sand mb-2">
              <span className="uppercase tracking-wider text-copper font-semibold">
                {current.label}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <span>Connects to</span>
                <ArrowRight className="w-3 h-3 text-copper" />
                <strong>{current.next}</strong>
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-ivory mb-2">
              {current.plainSummary}
            </h3>
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-3xl">
              {current.roleDetail}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
