'use client'

import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const deliverySteps = [
  { number: '01', title: 'Discover', description: 'Understand your goals and requirements.' },
  { number: '02', title: 'Plan', description: 'Choose the right solution and technology.' },
  { number: '03', title: 'Design', description: 'Create an effective user experience.' },
  { number: '04', title: 'Develop', description: 'Build and integrate the solution.' },
  { number: '05', title: 'Test', description: 'Validate quality and performance.' },
  { number: '06', title: 'Launch & Support', description: 'Deploy and provide ongoing assistance.' },
]

export default function HowWeDeliver() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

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
            <Compass className="w-4 h-4 text-copper" />
            <span className="text-sand font-semibold text-xs uppercase tracking-wider">
              How We Deliver
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
            From Business Challenge to Digital Solution.
          </h2>

          <p className="text-base sm:text-lg text-ivory/75">
            A structured six-stage delivery workflow designed for clarity from initial discovery to
            ongoing support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {deliverySteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : index * 0.08,
                ease: 'easeOut',
              }}
              className="rounded-2xl bg-midnight/90 border border-white/10 hover:border-copper/60 p-6 sm:p-7 transition-colors shadow-dark-card relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-display text-2xl font-bold text-copper">{step.number}</span>
                <span className="w-8 h-0.5 bg-copper/50" />
              </div>
              <h3 className="font-display text-xl font-bold text-ivory mb-2">{step.title}</h3>
              <p className="text-sm text-ivory/75 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
