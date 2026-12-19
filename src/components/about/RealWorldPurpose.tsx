'use client'

import { motion } from 'framer-motion'
import { HeartHandshake, Users, Monitor, Server, Database } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const verifiedStack = [
  { name: 'Flutter Web', icon: Monitor, detail: 'Accessible web interface' },
  { name: 'FastAPI', icon: Server, detail: 'Structured Python APIs' },
  { name: 'PostgreSQL', icon: Database, detail: 'Reliable relational storage' },
]

export default function RealWorldPurpose() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-midnight text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: 'easeOut' }}
          className="rounded-3xl bg-gradient-to-br from-dark via-midnight to-slate/50 border border-white/15 shadow-dark-card overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-copper/20 border border-copper/40">
                <HeartHandshake className="w-4 h-4 text-copper" />
                <span className="text-xs font-semibold uppercase tracking-wider text-sand">
                  Technology with Real-World Purpose
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory">
                Elderly Seva — Supporting Care Through Clarity
              </h2>

              <p className="text-base text-ivory/80 leading-relaxed">
                Elderly Seva is a featured project developed by Vira Technologies to support
                elderly people and improve day-to-day coordination with their families and
                caregivers through approachable digital tools.
              </p>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-copper mb-3">
                  Verified Technology Stack
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {verifiedStack.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.name}
                        className="p-3.5 rounded-2xl bg-dark/80 border border-white/10"
                      >
                        <Icon className="w-4 h-4 text-copper mb-2" />
                        <p className="text-sm font-bold text-ivory">{item.name}</p>
                        <p className="text-xs text-ivory/65 mt-0.5">{item.detail}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right Clean Interface Visual */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 bg-dark/45 border-t lg:border-t-0 lg:border-l border-white/10">
              <div className="rounded-2xl bg-dark border border-white/15 shadow-dark-card overflow-hidden">
                <div className="px-4 py-3 bg-midnight border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-copper/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-sand/50" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate" />
                  </div>
                  <span className="text-[11px] font-mono text-muted">Elderly Seva Platform</span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-copper font-semibold">
                        Coordinated Ecosystem
                      </p>
                      <p className="font-display text-lg font-bold text-ivory">
                        Seniors • Families • Caregivers
                      </p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-midnight border border-white/10">
                      <p className="text-xs font-semibold text-sand">Elderly Support</p>
                      <p className="text-[11px] text-ivory/70 mt-1">
                        Clear, readable interface built for ease of use.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate/55 border border-copper/35">
                      <p className="text-xs font-semibold text-sand">Family Connection</p>
                      <p className="text-[11px] text-ivory/75 mt-1">
                        Shared visibility for coordinated family care.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-midnight border border-white/10">
                      <p className="text-xs font-semibold text-sand">Caregiver Workflow</p>
                      <p className="text-[11px] text-ivory/70 mt-1">
                        Organized coordination with dependable records.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate/30 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-sand">
                    <span>Flutter Web</span>
                    <span className="text-copper">→</span>
                    <span>FastAPI</span>
                    <span className="text-copper">→</span>
                    <span>PostgreSQL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
