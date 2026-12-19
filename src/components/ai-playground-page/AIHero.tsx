'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Sparkles, Brain, FileText, Lightbulb, MessageSquare } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const previewPanels = [
  { label: 'AI Business Assistant', tag: 'Strategy & Ops', icon: Brain },
  { label: 'AI Content Generator', tag: 'Structured Copy', icon: FileText },
  { label: 'AI Idea Generator', tag: 'Product Concepts', icon: Lightbulb },
  { label: 'AI Chatbot Experience', tag: 'Guided Support', icon: MessageSquare },
]

export default function AIHero() {
  const reducedMotion = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: 'easeOut' as const,
    },
  })

  return (
    <section className="relative min-h-[84vh] flex items-center bg-dark text-ivory overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/35" />
        <div className="absolute inset-0 bg-grid-architectural opacity-55" />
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
              <Sparkles className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                EXPERIENCE INTELLIGENT TECHNOLOGY
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ivory leading-[1.08] mb-6"
            >
              Explore the{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                Possibilities of AI.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              Discover how artificial intelligence can simplify workflows, accelerate creativity and
              transform the way businesses work. Explore interactive AI experiences developed by
              Vira Technologies.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#ai-workspace"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore AI Tools</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Discuss an AI Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Layered AI Interface Composition */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.2 }}
            className="md:col-span-6 w-full"
          >
            <div className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-midnight via-dark to-slate/45 p-6 sm:p-8 shadow-dark-card overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
                      Interactive AI Workspace
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate/60 text-sand border border-copper/35">
                    PREVIEW MODE
                  </span>
                </div>

                {/* Connected Architectural Geometry */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {previewPanels.map((panel, idx) => {
                    const Icon = panel.icon
                    return (
                      <motion.div
                        key={panel.label}
                        animate={reducedMotion ? undefined : { y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
                        transition={{
                          duration: 5 + idx * 0.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="rounded-2xl bg-dark/85 border border-white/10 p-4 flex items-start gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-copper font-semibold">
                            {panel.tag}
                          </p>
                          <p className="font-display text-sm font-bold text-ivory mt-0.5">
                            {panel.label}
                          </p>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                <div className="rounded-2xl bg-slate/35 border border-white/10 px-4 py-3 flex items-center justify-between text-xs text-ivory/80">
                  <span>Modular Frontend Architecture</span>
                  <span className="font-mono text-copper">Ready for Backend API</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
