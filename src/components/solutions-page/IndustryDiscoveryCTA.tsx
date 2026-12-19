'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const challengeOptions = [
  {
    id: 'operations',
    label: 'Streamline Manual Operations',
    recommendation: 'Custom Web Portals + Business Process Automation',
    href: '/services/business-automation',
  },
  {
    id: 'customers',
    label: 'Improve Customer & Patient Experience',
    recommendation: 'Responsive Web/Mobile Apps + Conversational Assistants',
    href: '/services/mobile-app-development',
  },
  {
    id: 'ai',
    label: 'Add AI & Intelligent Assistance',
    recommendation: 'AI Development & LLM Integration + Knowledge Chatbots',
    href: '/services/ai-development',
  },
  {
    id: 'mvp',
    label: 'Launch a New Digital Product / MVP',
    recommendation: 'Full-Stack Web/Mobile Build + Cloud Infrastructure',
    href: '/services/web-development',
  },
]

export default function IndustryDiscoveryCTA() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 })
  const reducedMotion = useReducedMotion()
  const [selectedId, setSelectedId] = useState(challengeOptions[0].id)

  const selected =
    challengeOptions.find((c) => c.id === selectedId) || challengeOptions[0]

  return (
    <section className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="rounded-3xl bg-white border border-border shadow-bold p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sand/70 border border-border">
                <Compass className="w-4 h-4 text-copper" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate">
                  Solution Discovery
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight">
                Not Sure Which Solution Your Business Needs?
              </h2>

              <p className="text-base sm:text-lg text-slate leading-relaxed">
                Tell us about your industry, your challenges and your goals. We can help identify a
                suitable technology approach.
              </p>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 shadow-copper transition-all"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Interactive Goal Selector */}
            <div className="lg:col-span-6 rounded-2xl bg-midnight text-ivory p-6 sm:p-7 border border-slate/60">
              <p className="text-xs font-semibold uppercase tracking-wider text-copper mb-3">
                Select Your Primary Goal
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {challengeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedId(opt.id)}
                    className={`p-3 rounded-xl text-left text-xs sm:text-sm font-medium border transition-all ${
                      selectedId === opt.id
                        ? 'bg-copper text-white border-copper'
                        : 'bg-dark/80 text-sand border-white/10 hover:border-copper/50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-dark/90 border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-copper font-semibold">
                    Suggested Approach
                  </span>
                  <p className="text-sm font-display font-bold text-ivory mt-0.5">
                    {selected.recommendation}
                  </p>
                </div>
                <Link
                  href={selected.href}
                  className="text-xs font-semibold text-sand hover:text-copper whitespace-nowrap"
                >
                  Explore Service →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
