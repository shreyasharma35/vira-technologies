'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Globe, Smartphone, Brain, Workflow, Cloud, Layers } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const ecosystemNodes = [
  { id: 'web', label: 'Web Platforms', detail: 'Websites, portals & dashboards', icon: Globe },
  { id: 'mobile', label: 'Mobile Apps', detail: 'Android, iOS & cross-platform', icon: Smartphone },
  { id: 'ai', label: 'AI & Chatbots', detail: 'LLMs, assistants & data intelligence', icon: Brain },
  { id: 'automation', label: 'Automation', detail: 'Connected operational workflows', icon: Workflow },
  { id: 'cloud', label: 'Cloud & Support', detail: 'Infrastructure & monitoring', icon: Cloud },
]

export default function ServicesHero() {
  const reducedMotion = useReducedMotion()
  const [activeNode, setActiveNode] = useState(ecosystemNodes[0].id)

  const fadeUp = (delay: number) => ({
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: 'easeOut' as const,
    },
  })

  const current = ecosystemNodes.find((n) => n.id === activeNode) || ecosystemNodes[0]

  return (
    <section className="relative min-h-[84vh] flex items-center bg-dark text-ivory overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/35" />
        <div className="absolute inset-0 bg-grid-architectural opacity-60" />
        <div className="absolute -top-28 -left-28 w-[440px] h-[440px] rounded-full bg-copper/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-slate/30 blur-[130px]" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="md:col-span-6 text-center md:text-left">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight/90 border border-copper/40 mb-6"
            >
              <Layers className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                WHAT WE DO
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ivory leading-[1.08] mb-6"
            >
              Technology Solutions{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                Built Around Your Business.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              From powerful digital experiences to intelligent automation and cloud infrastructure, we
              create technology solutions that help businesses operate smarter, grow faster and move
              forward.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#core-services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start a Project</span>
              </a>
            </motion.div>
          </div>

          {/* Right Interactive Layered Digital Architecture Composition */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.2 }}
            className="md:col-span-6 w-full"
            style={{ perspective: '1200px' }}
          >
            <div className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-midnight via-dark to-slate/45 p-6 sm:p-8 shadow-dark-card overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(180,119,82,0.16),transparent_65%)] pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
                      Connected Service Architecture
                    </span>
                  </div>
                  <span className="text-xs font-mono text-muted">7 Core Capabilities</span>
                </div>

                {/* Interactive Connected Nodes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ecosystemNodes.map((node, idx) => {
                    const Icon = node.icon
                    const selected = activeNode === node.id
                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveNode(node.id)}
                        onMouseEnter={() => setActiveNode(node.id)}
                        animate={
                          reducedMotion
                            ? undefined
                            : { y: selected ? -2 : 0 }
                        }
                        className={`text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-3 ${
                          idx === ecosystemNodes.length - 1 ? 'sm:col-span-2' : ''
                        } ${
                          selected
                            ? 'bg-slate/65 border-copper shadow-copper'
                            : 'bg-dark/80 border-white/10 hover:border-copper/50'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                            selected
                              ? 'bg-copper text-white'
                              : 'bg-midnight text-copper border border-white/10'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-ivory">
                            {node.label}
                          </p>
                          <p className="text-xs text-ivory/70 mt-0.5">{node.detail}</p>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>

                {/* Active Layer Readout */}
                <div className="rounded-2xl bg-dark/90 border border-copper/35 px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                      Active Focus
                    </span>
                    <p className="text-sm font-display font-bold text-ivory truncate">
                      {current.label} — {current.detail}
                    </p>
                  </div>
                  <a
                    href="#core-services"
                    className="text-xs font-semibold text-sand hover:text-copper transition-colors whitespace-nowrap"
                  >
                    View All →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
