'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Globe,
  Smartphone,
  Server,
  Database,
  Brain,
  Workflow,
  Cloud,
  Layers,
  ArrowUpRight,
} from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const capabilities = [
  {
    title: 'Web development',
    description: 'Responsive websites, portals, and dashboards built with Next.js, React, and Flutter Web.',
    icon: Globe,
    href: '/services/web-development',
  },
  {
    title: 'Mobile application development',
    description: 'Android, iOS, and cross-platform apps designed for intuitive everyday interaction.',
    icon: Smartphone,
    href: '/services/mobile-app-development',
  },
  {
    title: 'Backend and API development',
    description: 'Structured REST APIs and business logic built with Python, FastAPI, and Node.js.',
    icon: Server,
    href: '/services/web-development',
  },
  {
    title: 'Database systems',
    description: 'Reliable relational schemas and query foundations powered by PostgreSQL.',
    icon: Database,
    href: '/services/cloud-infrastructure',
  },
  {
    title: 'AI and LLM integrations',
    description: 'Practical AI assistants, document lookup, and intelligent workflow enhancements.',
    icon: Brain,
    href: '/services/ai-development',
  },
  {
    title: 'Workflow automation',
    description: 'Connected API pipelines, automated notifications, and task synchronization.',
    icon: Workflow,
    href: '/services/business-automation',
  },
  {
    title: 'Cloud and infrastructure management',
    description: 'Dependable hosting, deployment pipelines, and ongoing server monitoring.',
    icon: Cloud,
    href: '/services/cloud-infrastructure',
  },
]

export default function TechnologyCapabilities() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section className="section-padding bg-light text-midnight relative overflow-hidden">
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
              Our Technology Capabilities
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Connected Engineering Foundations
          </h2>

          <p className="text-base sm:text-lg text-slate">
            Every industry solution is powered by modern, maintainable engineering disciplines that
            work together as one system.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon
            const isLast = index === capabilities.length - 1
            return (
              <motion.div
                key={cap.title}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  delay: reducedMotion ? 0 : index * 0.06,
                }}
                className={isLast ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <Link
                  href={cap.href}
                  className="group h-full rounded-2xl bg-white border border-border hover:border-copper/60 p-6 shadow-soft hover:shadow-bold transition-all duration-200 flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-midnight text-copper group-hover:bg-copper group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-midnight capitalize mb-1.5 group-hover:text-copper transition-colors">
                        {cap.title}
                      </h3>
                      <p className="text-sm text-slate leading-relaxed">{cap.description}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-copper flex-shrink-0 mt-1 opacity-70 group-hover:opacity-100" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
