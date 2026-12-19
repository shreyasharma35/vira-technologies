'use client'

import { motion } from 'framer-motion'
import {
  Users,
  Layers,
  Lightbulb,
  Cpu,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const pillars = [
  {
    id: 'client-focused',
    title: 'Client-focused development',
    description:
      'Every architectural decision is anchored in your real operational priorities rather than unnecessary complexity.',
    icon: Users,
  },
  {
    id: 'scalable-engineering',
    title: 'Scalable engineering',
    description:
      'Modular codebases, clean APIs, and structured data models designed to handle growing workloads smoothly.',
    icon: Layers,
  },
  {
    id: 'practical-innovation',
    title: 'Practical innovation',
    description:
      'We apply AI and automation where they create clear, dependable improvements in speed and usability.',
    icon: Lightbulb,
  },
  {
    id: 'modern-technology',
    title: 'Modern technology',
    description:
      'Proven contemporary frameworks and cloud-native workflows selected for maintainability and performance.',
    icon: Cpu,
  },
  {
    id: 'reliable-support',
    title: 'Reliable technical support',
    description:
      'Clear communication, proactive monitoring, and responsive engineering assistance beyond initial launch.',
    icon: LifeBuoy,
  },
  {
    id: 'long-term-solutions',
    title: 'Long-term digital solutions',
    description:
      'Well-documented software built so your team can iterate, extend, and rely on it for years ahead.',
    icon: ShieldCheck,
  },
]

export default function WhyVira() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="why-vira"
      className="section-padding bg-gradient-to-br from-midnight via-slate to-dark text-ivory relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark/70 border border-copper/40 mb-5">
            <ShieldCheck className="w-4 h-4 text-copper" />
            <span className="text-sand font-semibold text-xs uppercase tracking-wider">
              Our Approach
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
            Why Vira Technologies?
          </h2>

          <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
            Software engineering grounded in clarity, reliability, and practical innovation.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.id}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: 'easeOut',
                }}
                className="group relative rounded-2xl bg-dark/65 backdrop-blur-md border border-white/10 hover:border-copper/60 p-7 transition-all duration-300 hover:-translate-y-1 shadow-dark-card"
              >
                <div className="absolute top-0 left-7 right-7 h-0.5 bg-gradient-to-r from-copper/70 via-sand/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                <div className="w-12 h-12 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper mb-5 group-hover:bg-copper group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-display text-xl font-bold text-ivory mb-3 capitalize">
                  {pillar.title}
                </h3>

                <p className="text-sm text-ivory/75 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
