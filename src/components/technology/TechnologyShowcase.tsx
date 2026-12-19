'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Layout,
  Server,
  Network,
  Brain,
  Database,
  Cloud,
  Activity,
  ArrowRight,
  Layers,
} from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const pipelineNodes = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Layout,
    summary: 'Responsive web & mobile client interfaces',
    role: 'Delivers intuitive, accessible user journeys across desktop, tablet, and mobile screens.',
    connectsTo: 'Backend',
    layer: 'Presentation Layer',
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    summary: 'Core business logic & domain services',
    role: 'Coordinates validation, authentication, permissions, and reliable transaction processing.',
    connectsTo: 'APIs',
    layer: 'Application Layer',
  },
  {
    id: 'apis',
    label: 'APIs',
    icon: Network,
    summary: 'Typed contracts & service integrations',
    role: 'Connects internal services, third-party tools, and mobile or web clients cleanly.',
    connectsTo: 'AI',
    layer: 'Integration Layer',
  },
  {
    id: 'ai',
    label: 'AI',
    icon: Brain,
    summary: 'Intelligent automation & assisted insights',
    role: 'Enriches workflows with classification, conversational assistants, and smart routing.',
    connectsTo: 'Database',
    layer: 'Intelligence Layer',
  },
  {
    id: 'database',
    label: 'Database',
    icon: Database,
    summary: 'Structured relational & analytical storage',
    role: 'Maintains data integrity, indexing, and fast retrieval for operational workloads.',
    connectsTo: 'Cloud',
    layer: 'Persistence Layer',
  },
  {
    id: 'cloud',
    label: 'Cloud',
    icon: Cloud,
    summary: 'Containerized hosting & automated delivery',
    role: 'Provides scalable environments, secure networking, and repeatable deployments.',
    connectsTo: 'Monitoring',
    layer: 'Infrastructure Layer',
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: Activity,
    summary: 'Telemetry, alerts & continuous support',
    role: 'Tracks uptime, latency, and health signals so engineering teams act before issues grow.',
    connectsTo: 'Continuous Feedback',
    layer: 'Observability Layer',
  },
]

export default function TechnologyShowcase() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()
  const [selectedId, setSelectedId] = useState(pipelineNodes[0].id)

  const selectedNode =
    pipelineNodes.find((n) => n.id === selectedId) || pipelineNodes[0]

  return (
    <section id="technology" className="section-padding bg-dark text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-midnight border border-copper/40 mb-5">
            <Layers className="w-4 h-4 text-copper" />
            <span className="text-sand font-semibold text-xs uppercase tracking-wider">
              Technology Ecosystem
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
            Everything connected. Everything working together.
          </h2>

          <p className="text-base sm:text-lg text-ivory/75">
            Inspect how each layer in our engineering ecosystem connects seamlessly from user
            experience down to monitored cloud infrastructure.
          </p>
        </motion.div>

        {/* Connected Pipeline Diagram */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.15 }}
          className="rounded-3xl bg-midnight/90 border border-white/10 p-5 sm:p-8 shadow-dark-card"
        >
          {/* Animated Flow Rail on Desktop */}
          <div className="relative">
            <div className="hidden lg:block absolute top-11 left-8 right-8 h-0.5 bg-white/10 overflow-hidden">
              <motion.div
                className="h-full w-1/3 bg-gradient-to-r from-transparent via-copper to-sand"
                animate={
                  reducedMotion
                    ? undefined
                    : { x: ['-100%', '300%'] }
                }
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            </div>

            {/* 7 Interactive Pipeline Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 sm:gap-4 relative z-10">
              {pipelineNodes.map((node, index) => {
                const Icon = node.icon
                const active = selectedId === node.id
                return (
                  <div key={node.id} className="relative flex flex-col items-stretch">
                    <button
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      className={`group w-full text-left lg:text-center p-4 rounded-2xl border transition-all duration-200 flex lg:flex-col items-center gap-3.5 lg:gap-3 ${
                        active
                          ? 'bg-slate border-copper shadow-copper'
                          : 'bg-dark/90 border-white/10 hover:border-copper/50 hover:bg-slate/40'
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                          active
                            ? 'bg-copper text-white'
                            : 'bg-midnight text-copper border border-white/10 group-hover:border-copper/40'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center lg:justify-center gap-1.5">
                          <span className="text-[10px] font-mono text-copper">
                            0{index + 1}
                          </span>
                          <span className="font-display text-sm font-bold text-ivory truncate">
                            {node.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-ivory/65 mt-1 line-clamp-2 lg:hidden">
                          {node.summary}
                        </p>
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Active Node Inspector Panel */}
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-slate/60 via-dark to-slate/40 border border-copper/35 p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-copper">
                    {selectedNode.layer}
                  </span>
                  <span className="text-xs text-muted">•</span>
                  <span className="inline-flex items-center gap-1 text-xs text-sand">
                    <span>Feeds into</span>
                    <ArrowRight className="w-3 h-3 text-copper" />
                    <strong>{selectedNode.connectsTo}</strong>
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ivory">
                  {selectedNode.label} — {selectedNode.summary}
                </h3>
                <p className="text-sm text-ivory/80 max-w-3xl leading-relaxed">
                  {selectedNode.role}
                </p>
              </div>

              <a
                href="#start-project"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-copper text-white text-sm font-semibold hover:bg-copper/90 transition-colors flex-shrink-0"
              >
                <span>Plan Your Stack</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
