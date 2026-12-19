'use client'

import { motion } from 'framer-motion'
import { Target, Eye } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function MissionVision() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-dark text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Our Mission */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
            className="group relative rounded-3xl bg-gradient-to-br from-midnight via-dark to-slate/45 border border-copper/40 p-8 sm:p-10 shadow-dark-card overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-copper via-sand to-transparent" />
            <div className="w-14 h-14 rounded-2xl bg-copper/20 border border-copper/50 flex items-center justify-center text-copper mb-6 group-hover:scale-105 transition-transform">
              <Target className="w-7 h-7" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper mb-2">
              Purpose
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ivory mb-4">
              Our Mission
            </h2>
            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              To make technology useful, accessible, and impactful by building digital solutions
              that solve real-world challenges.
            </p>
          </motion.div>

          {/* Our Vision */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{
              duration: reducedMotion ? 0 : 0.65,
              delay: reducedMotion ? 0 : 0.12,
              ease: 'easeOut',
            }}
            className="group relative rounded-3xl bg-gradient-to-br from-slate/75 via-midnight to-dark border border-white/15 hover:border-copper/50 p-8 sm:p-10 shadow-dark-card overflow-hidden transition-colors"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sand/70 via-copper to-transparent" />
            <div className="w-14 h-14 rounded-2xl bg-sand/15 border border-sand/35 flex items-center justify-center text-sand mb-6 group-hover:scale-105 transition-transform">
              <Eye className="w-7 h-7" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand mb-2">
              Direction
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ivory mb-4">
              Our Vision
            </h2>
            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              To become a trusted technology partner for businesses seeking to innovate, grow, and
              create meaningful digital experiences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
