'use client'

import { motion } from 'framer-motion'
import { Code2, Brain, Workflow, Smartphone, Cloud } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const disciplines = [
  { label: 'Software Engineering', icon: Code2, note: 'Modular, maintainable architectures' },
  { label: 'Artificial Intelligence', icon: Brain, note: 'Practical, integrated intelligence' },
  { label: 'Process Automation', icon: Workflow, note: 'Streamlined digital workflows' },
  { label: 'Application Development', icon: Smartphone, note: 'Web & mobile experiences' },
  { label: 'Cloud Technologies', icon: Cloud, note: 'Resilient, monitored infrastructure' },
]

export default function WhoWeAre() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })
  const reducedMotion = useReducedMotion()

  return (
    <section id="who-we-are" className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Text Content */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border">
              <Code2 className="w-4 h-4 text-copper" />
              <span className="text-slate font-semibold text-xs uppercase tracking-wider">
                Who We Are
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight">
              Building Technology That Moves Ideas Forward.
            </h2>

            <p className="text-base sm:text-lg text-slate leading-relaxed">
              Vira Technologies is a technology and software engineering company focused on turning
              complex business challenges into clear, dependable digital systems. Rather than
              chasing hype, we focus on practical solutions that teams and customers can rely on
              every day.
            </p>

            <p className="text-base text-slate/90 leading-relaxed">
              Our work brings together software engineering, artificial intelligence, workflow
              automation, web and mobile application development, and cloud technologies—creating
              connected digital foundations designed to grow with your organization.
            </p>
          </motion.div>

          {/* Technology-Inspired Visual */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.15 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-midnight text-ivory p-6 sm:p-8 border border-slate/60 shadow-bold relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />
              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                    Core Capabilities Matrix
                  </span>
                  <span className="text-[11px] font-mono text-sand/75">5 Disciplines</span>
                </div>

                {disciplines.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.label}
                      initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 14 }}
                      animate={inView ? { opacity: 1, x: 0 } : undefined}
                      transition={{
                        duration: reducedMotion ? 0 : 0.45,
                        delay: reducedMotion ? 0 : 0.2 + idx * 0.08,
                      }}
                      className="group p-4 rounded-2xl bg-dark/75 border border-white/10 hover:border-copper/55 transition-colors flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate/70 border border-white/10 group-hover:bg-copper group-hover:text-white text-copper flex items-center justify-center flex-shrink-0 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-sm sm:text-base font-bold text-ivory truncate">
                            {item.label}
                          </p>
                          <p className="text-xs text-ivory/70 truncate">{item.note}</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-copper/85 flex-shrink-0">
                        0{idx + 1}
                      </span>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
