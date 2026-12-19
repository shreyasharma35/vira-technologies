'use client'

import { motion } from 'framer-motion'
import { Compass, Layers } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function ServicesIntro() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
            className="md:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border">
              <Compass className="w-4 h-4 text-copper" />
              <span className="text-slate font-semibold text-xs uppercase tracking-wider">
                Tailored Engineering
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight">
              Everything You Need to Build, Scale and Innovate.
            </h2>

            <p className="text-base sm:text-lg text-slate leading-relaxed max-w-2xl">
              Every business has different challenges. We bring together engineering, design and
              modern technologies to create solutions that match your goals.
            </p>
          </motion.div>

          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.15 }}
            className="md:col-span-5"
          >
            <div className="rounded-3xl bg-midnight text-ivory p-6 sm:p-7 border border-slate/60 shadow-bold relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                    Unified Approach
                  </span>
                  <Layers className="w-5 h-5 text-copper" />
                </div>
                <p className="font-display text-lg font-bold text-ivory">
                  Design • Engineering • Intelligence • Operations
                </p>
                <p className="text-sm text-ivory/75 leading-relaxed">
                  Instead of treating websites, apps, AI, and cloud hosting as disconnected pieces,
                  we architect them as one cohesive system.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
