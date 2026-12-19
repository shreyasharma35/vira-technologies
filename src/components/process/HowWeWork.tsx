'use client'

import { motion } from 'framer-motion'
import { Compass, ClipboardList, PenTool, Code2, Rocket } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We examine your goals, operational workflows, and user needs to align on the exact problem worth solving.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Planning',
    description:
      'We define architecture, technical stack, milestones, and clear deliverables before writing production code.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Design',
    description:
      'We craft structured user journeys, interface systems, and interactive prototypes built for clarity and usability.',
    icon: PenTool,
  },
  {
    number: '04',
    title: 'Development and Testing',
    description:
      'We build iteratively with clean modular code, integration checks, and responsive verification across devices.',
    icon: Code2,
  },
  {
    number: '05',
    title: 'Deployment and Support',
    description:
      'We launch into reliable cloud environments with active monitoring, maintenance, and long-term engineering support.',
    icon: Rocket,
  },
]

export default function HowWeWork() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const reducedMotion = useReducedMotion()

  return (
    <section id="process" className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Compass className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Our Process
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            From idea to implementation.
          </h2>

          <p className="text-base sm:text-lg text-slate leading-relaxed">
            A disciplined five-stage engineering process that keeps every project transparent,
            predictable, and built for production.
          </p>
        </motion.div>

        {/* Connected Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Spine */}
          <div className="absolute left-6 sm:left-8 top-6 bottom-6 w-0.5 bg-border" aria-hidden="true">
            <motion.div
              className="w-full bg-gradient-to-b from-copper via-copper to-slate origin-top"
              initial={reducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : undefined}
              transition={{ duration: reducedMotion ? 0 : 1.1, ease: 'easeOut' }}
              style={{ height: '100%' }}
            />
          </div>

          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.number}
                  initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : undefined}
                  transition={{
                    duration: reducedMotion ? 0 : 0.55,
                    delay: reducedMotion ? 0 : index * 0.1,
                    ease: 'easeOut',
                  }}
                  className="relative pl-16 sm:pl-24"
                >
                  {/* Timeline Node */}
                  <div className="absolute left-0 top-5 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-midnight border-2 border-copper text-ivory flex flex-col items-center justify-center shadow-copper z-10">
                    <span className="text-[10px] font-mono text-copper leading-none">
                      {step.number}
                    </span>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 mt-1 text-sand" />
                  </div>

                  {/* Step Card */}
                  <div className="rounded-2xl bg-white border border-border p-6 sm:p-7 shadow-soft hover:border-copper/60 transition-colors">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-midnight mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
