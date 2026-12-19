'use client'

import { motion } from 'framer-motion'
import { HeartHandshake, Monitor, Server, Database } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const verifiedStack = [
  {
    name: 'Flutter Web',
    icon: Monitor,
    role: 'Provides an accessible, responsive web interface tailored for senior citizens, families, and caregivers.',
  },
  {
    name: 'FastAPI',
    icon: Server,
    role: 'Powers structured REST APIs, role-based access logic, and clean communication between clients and data.',
  },
  {
    name: 'PostgreSQL',
    icon: Database,
    role: 'Stores user profiles, care coordination records, and relational data with dependable integrity.',
  },
]

export default function TechnologyRealProject() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-midnight text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="rounded-3xl bg-gradient-to-br from-dark via-midnight to-slate/50 border border-white/15 p-7 sm:p-10 lg:p-12 shadow-dark-card"
        >
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-copper/20 border border-copper/40 mb-5">
              <HeartHandshake className="w-4 h-4 text-copper" />
              <span className="text-xs font-semibold uppercase tracking-wider text-sand">
                Technology in Real Projects
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory mb-4">
              Elderly Seva — Applied Stack in Practice
            </h2>

            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              Elderly Seva demonstrates how we pair an accessible client interface with a structured
              API layer and relational database to solve a real-world coordination challenge for
              seniors, families, and caregivers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiedStack.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.name}
                  className="rounded-2xl bg-dark/80 border border-white/10 p-6 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ivory">{item.name}</h3>
                  <p className="text-sm text-ivory/75 leading-relaxed">{item.role}</p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
