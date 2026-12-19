'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function ServicesCTA() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-dark text-ivory relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(180,119,82,0.16),transparent_60%)] pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="max-w-3xl mx-auto text-center rounded-3xl bg-gradient-to-br from-midnight via-dark to-slate/55 border border-copper/40 p-8 sm:p-12 shadow-dark-card"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
            Let&apos;s Build Something Meaningful.
          </h2>

          <p className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto mb-8 leading-relaxed">
            Have an idea, a challenge or a business process that needs a better solution? Let&apos;s
            discuss how technology can help.
          </p>

          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
