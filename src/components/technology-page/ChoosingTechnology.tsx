'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scale, Check } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const decisionFactors = [
  'Project requirements',
  'Business goals',
  'Expected users and workload',
  'Security requirements',
  'Scalability needs',
  'Budget and maintenance requirements',
]

const scenarios = [
  {
    id: 'portal',
    label: 'Web Portal & Admin Dashboard',
    priority: 'Clear UX, fast loading, structured permissions',
    stackApproach: 'Next.js + React + TypeScript paired with FastAPI or Node.js and PostgreSQL',
    why: 'Combines responsive browser interfaces with typed API contracts and reliable relational data integrity.',
  },
  {
    id: 'mobile',
    label: 'Cross-Platform Mobile & Web',
    priority: 'Consistent experience across Android, iOS, and Web',
    stackApproach: 'Flutter / Flutter Web backed by REST APIs and PostgreSQL',
    why: 'Reduces duplicate UI engineering while keeping mobile and web experiences cohesive.',
  },
  {
    id: 'ai-workflow',
    label: 'AI-Assisted Operations',
    priority: 'Natural-language assistance and automated triage',
    stackApproach: 'Python + FastAPI service layer integrating LLM APIs with structured validation',
    why: 'Python’s ecosystem makes AI API orchestration, data parsing, and schema checks straightforward.',
  },
  {
    id: 'mvp',
    label: 'Early-Stage Product / MVP',
    priority: 'Speed to validation with room to evolve cleanly',
    stackApproach: 'Modular full-stack web architecture with containerized cloud deployment',
    why: 'Avoids over-engineering early while keeping clean boundaries for future scaling.',
  },
]

export default function ChoosingTechnology() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()
  const [activeId, setActiveId] = useState(scenarios[0].id)

  const current = scenarios.find((s) => s.id === activeId) || scenarios[0]

  return (
    <section className="section-padding bg-light text-midnight relative overflow-hidden">
      <div ref={ref} className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Explanation & 6 Factors */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border">
              <Scale className="w-4 h-4 text-copper" />
              <span className="text-slate font-semibold text-xs uppercase tracking-wider">
                Choosing the Right Technology
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight">
              Technology Should Fit the Problem.
            </h2>

            <p className="text-base text-slate leading-relaxed">
              No single framework or programming language is the right fit for every project. We
              evaluate trade-offs objectively so the architecture serves your product—not the other
              way around.
            </p>

            <div className="rounded-2xl bg-white border border-border p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wider text-copper mb-4">
                Key Selection Criteria
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {decisionFactors.map((factor) => (
                  <li key={factor} className="flex items-center gap-2.5 text-sm text-midnight">
                    <Check className="w-4 h-4 text-copper flex-shrink-0" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Interactive Decision Matrix */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.12 }}
            className="lg:col-span-7 rounded-3xl bg-midnight text-ivory p-6 sm:p-8 border border-slate/60 shadow-bold"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-copper mb-4">
              Interactive Requirement Explorer
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {scenarios.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setActiveId(sc.id)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    activeId === sc.id
                      ? 'bg-copper text-white border-copper shadow-copper'
                      : 'bg-dark/80 text-sand border-white/10 hover:border-copper/50'
                  }`}
                >
                  <p className="font-display text-sm sm:text-base font-bold">{sc.label}</p>
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-dark/90 border border-white/10 p-6 space-y-4">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-copper font-semibold">
                  Primary Priority
                </span>
                <p className="text-sm sm:text-base font-medium text-ivory mt-1">
                  {current.priority}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-copper font-semibold">
                  Typical Technical Direction
                </span>
                <p className="font-display text-base sm:text-lg font-bold text-sand mt-1">
                  {current.stackApproach}
                </p>
              </div>
              <div className="pt-3 border-t border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                  Why It Fits
                </span>
                <p className="text-sm text-ivory/80 leading-relaxed mt-1">{current.why}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
