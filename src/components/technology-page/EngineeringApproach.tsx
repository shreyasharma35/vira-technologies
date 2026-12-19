'use client'

import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const steps = [
  {
    number: '01',
    title: 'Understand',
    description: 'Understand the business and technical requirements.',
  },
  {
    number: '02',
    title: 'Evaluate',
    description: 'Identify suitable technologies.',
  },
  {
    number: '03',
    title: 'Architect',
    description: 'Plan the system structure.',
  },
  {
    number: '04',
    title: 'Develop',
    description: 'Build the application and integrations.',
  },
  {
    number: '05',
    title: 'Validate',
    description: 'Test quality, security and performance.',
  },
  {
    number: '06',
    title: 'Deploy & Maintain',
    description: 'Support deployment and ongoing improvements.',
  },
]

export default function EngineeringApproach() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Compass className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Our Engineering Approach
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Disciplined Execution at Every Step
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-7 top-6 bottom-6 w-0.5 bg-border" aria-hidden="true">
            <motion.div
              className="w-full h-full bg-gradient-to-b from-copper via-copper to-slate origin-top"
              initial={reducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : undefined}
              transition={{ duration: reducedMotion ? 0 : 1.1, ease: 'easeOut' }}
            />
          </div>

          <div className="space-y-5">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                animate={inView ? { opacity: 1, x: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : index * 0.08,
                }}
                className="relative pl-20"
              >
                <div className="absolute left-0 top-3 w-14 h-14 rounded-2xl bg-midnight border-2 border-copper flex items-center justify-center shadow-copper">
                  <span className="font-display text-base font-bold text-copper">{step.number}</span>
                </div>
                <div className="rounded-2xl bg-white border border-border p-6 shadow-soft hover:border-copper/60 transition-colors">
                  <h3 className="font-display text-xl font-bold text-midnight mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
