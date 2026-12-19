'use client'

import { motion } from 'framer-motion'
import { Layout, Server, Smartphone, Database, Brain, Cloud, Layers } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const stackCategories = [
  {
    title: 'Frontend Development',
    icon: Layout,
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Flutter Web'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    items: ['FastAPI', 'Python', 'Node.js', 'REST APIs', 'Webhooks'],
  },
  {
    title: 'Mobile Development',
    icon: Smartphone,
    items: ['Flutter', 'React Native', 'Android & iOS', 'Mobile UI/UX'],
  },
  {
    title: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'Relational Schema Design', 'Query Optimization'],
  },
  {
    title: 'AI & Integrations',
    icon: Brain,
    items: ['LLM API Integrations', 'Conversational Assistants', 'Structured Data Processing'],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    items: ['Linux Servers', 'Docker', 'Nginx', 'CI/CD Pipelines', 'Server Monitoring'],
  },
]

export default function TechStackSection() {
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
            <Layers className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Technology Stack
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Powered by Modern Technologies.
          </h2>

          <p className="text-base sm:text-lg text-slate">
            Proven tools and frameworks selected for clarity, maintainability, and dependable
            performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stackCategories.map((cat, index) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.title}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : index * 0.07,
                }}
                className="rounded-2xl bg-white border border-border p-6 shadow-soft hover:border-copper/60 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-midnight text-copper flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-midnight">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1.5 rounded-full bg-ivory border border-border text-slate font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
