'use client'

import { motion } from 'framer-motion'
import { Layers, Cpu, Compass, ShieldCheck } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const pillars = [
  {
    icon: Compass,
    title: 'Architecture-First',
    detail: 'Structured around your business workflows and long-term goals.',
  },
  {
    icon: Cpu,
    title: 'AI-Ready Systems',
    detail: 'Designed to integrate intelligent automation cleanly and reliably.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for Scale',
    detail: 'Clean engineering foundations that evolve with your organization.',
  },
]

export default function Introduction() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })
  const reducedMotion = useReducedMotion()

  const anim = (delay = 0) => ({
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : delay, ease: 'easeOut' as const },
  })

  return (
    <section id="about" className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              {...anim(0)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-6"
            >
              <Layers className="w-4 h-4 text-copper" />
              <span className="text-slate font-semibold text-xs uppercase tracking-wider">
                Our Vision
              </span>
            </motion.div>

            <motion.h2
              {...anim(0.1)}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-6"
            >
              Technology built around your vision.
            </motion.h2>

            <motion.p
              {...anim(0.2)}
              className="text-base sm:text-lg text-slate leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              We bring software, automation, and intelligent technologies together to build digital
              solutions that solve real business challenges. Every engagement begins with
              understanding your operational needs and ends with dependable software engineered for
              lasting value.
            </motion.p>

            <motion.div
              {...anim(0.3)}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left"
            >
              {pillars.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-light border border-border/90 shadow-soft"
                  >
                    <Icon className="w-5 h-5 text-copper mb-2.5" />
                    <h3 className="text-sm font-bold text-midnight mb-1">{pillar.title}</h3>
                    <p className="text-xs text-slate/90 leading-relaxed">{pillar.detail}</p>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* Right Architectural Blueprint Stack */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl bg-midnight text-ivory p-6 sm:p-8 border border-slate/50 shadow-bold overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-copper/20 blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-copper font-semibold">
                      System Blueprint
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold text-ivory mt-1">
                      Unified Engineering Stack
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center">
                    <Layers className="w-5 h-5 text-copper" />
                  </div>
                </div>

                {/* Layered Cards */}
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-slate/45 border border-white/10 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-sand">
                        Layer 01 • Experience
                      </span>
                      <p className="text-sm font-semibold text-ivory mt-0.5">
                        Web, Mobile & Custom Interfaces
                      </p>
                      <p className="text-xs text-ivory/70 mt-1">
                        Responsive interfaces crafted for clarity, speed, and accessibility.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-dark/60 text-copper text-xs font-mono flex-shrink-0">
                      UI / UX
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate/65 border border-copper/35 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                        Layer 02 • Intelligence
                      </span>
                      <p className="text-sm font-semibold text-ivory mt-0.5">
                        AI Integration & Process Automation
                      </p>
                      <p className="text-xs text-ivory/75 mt-1">
                        Practical automation and conversational systems connected to real data.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-copper/20 text-sand text-xs font-mono flex-shrink-0">
                      AI / RPA
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-dark/80 border border-white/10 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                        Layer 03 • Foundation
                      </span>
                      <p className="text-sm font-semibold text-ivory mt-0.5">
                        Cloud Infrastructure & Monitoring
                      </p>
                      <p className="text-xs text-ivory/70 mt-1">
                        Resilient deployments, database integrity, and proactive support.
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-slate/60 text-ivory text-xs font-mono flex-shrink-0">
                      CLOUD
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
