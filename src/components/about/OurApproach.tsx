'use client'

import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const approachSteps = [
  {
    number: '01',
    title: 'Understand',
    description: 'Learn about the problem and business goals.',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Define the right approach and technology.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Design and develop the solution.',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Test, improve, and optimize.',
  },
  {
    number: '05',
    title: 'Deliver',
    description: 'Launch and provide ongoing support.',
  },
]

export default function OurApproach() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Compass className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Our Approach
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            From an Idea to a Working Solution.
          </h2>

          <p className="text-base sm:text-lg text-slate">
            A connected five-stage journey built to move concepts cleanly into dependable
            production systems.
          </p>
        </motion.div>

        {/* Horizontal Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative">
          {/* Desktop Horizontal Connecting Rail */}
          <div
            className="hidden lg:block absolute top-8 left-10 right-10 h-0.5 bg-border"
            aria-hidden="true"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-copper via-copper to-slate origin-left"
              initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : undefined}
              transition={{ duration: reducedMotion ? 0 : 1.1, ease: 'easeOut' }}
            />
          </div>

          {/* Mobile Vertical Connecting Rail */}
          <div
            className="lg:hidden absolute top-6 bottom-6 left-7 w-0.5 bg-border"
            aria-hidden="true"
          >
            <motion.div
              className="w-full h-full bg-gradient-to-b from-copper via-copper to-slate origin-top"
              initial={reducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : undefined}
              transition={{ duration: reducedMotion ? 0 : 1.1, ease: 'easeOut' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
            {approachSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : index * 0.1,
                  ease: 'easeOut',
                }}
                className="relative pl-20 lg:pl-0 flex flex-col lg:items-center"
              >
                {/* Step Node Badge */}
                <div className="absolute left-0 top-2 lg:static w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-midnight border-2 border-copper text-ivory flex items-center justify-center shadow-copper lg:mb-6">
                  <span className="font-display text-lg font-bold text-copper">
                    {step.number}
                  </span>
                </div>

                {/* Card */}
                <div className="w-full rounded-2xl bg-white border border-border p-6 shadow-soft hover:border-copper/60 transition-colors lg:text-center flex-1">
                  <h3 className="font-display text-xl font-bold text-midnight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
