'use client'

import { motion } from 'framer-motion'
import { Target, Code2, ShieldCheck, Cpu, Users, LifeBuoy } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const reasons = [
  {
    title: 'Solutions built around business needs',
    description:
      'We start from your real workflows and objectives instead of forcing generic templates.',
    icon: Target,
  },
  {
    title: 'Practical and thoughtful engineering',
    description:
      'Clean architecture and readable codebases designed to remain maintainable over time.',
    icon: Code2,
  },
  {
    title: 'Focus on quality and reliability',
    description:
      'Careful validation across devices, APIs, and edge cases before production release.',
    icon: ShieldCheck,
  },
  {
    title: 'Modern technology adoption',
    description:
      'Contemporary web, mobile, AI, and cloud tools applied where they create clear value.',
    icon: Cpu,
  },
  {
    title: 'Collaborative development',
    description:
      'Transparent communication and steady milestone reviews throughout every phase.',
    icon: Users,
  },
  {
    title: 'Support beyond initial delivery',
    description:
      'Continued monitoring, maintenance, and technical guidance after your product launches.',
    icon: LifeBuoy,
  },
]

export default function WhyChooseServices() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-gradient-to-br from-midnight via-slate to-dark text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark/70 border border-copper/40 mb-5">
            <ShieldCheck className="w-4 h-4 text-copper" />
            <span className="text-sand font-semibold text-xs uppercase tracking-wider">
              Why Choose Vira Technologies?
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
            Engineering Partnership Built on Trust
          </h2>

          <p className="text-base sm:text-lg text-ivory/80">
            Focused on dependable execution, clear communication, and long-term technical value.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : index * 0.07,
                }}
                className="rounded-2xl bg-dark/65 backdrop-blur-md border border-white/10 hover:border-copper/60 p-7 transition-all duration-300 shadow-dark-card"
              >
                <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-ivory mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-ivory/75 leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
