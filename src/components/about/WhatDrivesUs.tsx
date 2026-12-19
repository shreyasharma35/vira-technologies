'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const values = [
  {
    number: '01',
    title: 'Innovation',
    summary: 'Exploring better ways to solve problems.',
    detail:
      'We evaluate emerging technologies thoughtfully and apply creative engineering where it genuinely simplifies complexity.',
  },
  {
    number: '02',
    title: 'Quality',
    summary: 'Building reliable and thoughtful solutions.',
    detail:
      'From clean architecture to responsive interfaces, we sweat the engineering details that make software dependable.',
  },
  {
    number: '03',
    title: 'Collaboration',
    summary: 'Working closely with clients and teams.',
    detail:
      'Transparent communication and shared ownership ensure every technical choice stays aligned with business goals.',
  },
  {
    number: '04',
    title: 'Adaptability',
    summary: 'Learning and evolving with technology.',
    detail:
      'We continuously refine our tools and architectures so your systems stay ready for changing requirements.',
  },
  {
    number: '05',
    title: 'Purpose',
    summary: 'Creating solutions that deliver practical value.',
    detail:
      'Every feature exists to serve real people and solve tangible operational challenges—never technology for its own sake.',
  },
]

export default function WhatDrivesUs() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="section-padding bg-light text-midnight relative overflow-hidden">
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Sparkles className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Core Values
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            What Drives Us
          </h2>

          <p className="text-base sm:text-lg text-slate">
            Five engineering principles that guide how we design, collaborate, and deliver.
          </p>
        </motion.div>

        {/* Interactive Architectural Value Selector */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 5 Interactive Value Strips */}
          <div className="lg:col-span-7 space-y-3">
            {values.map((val, idx) => {
              const active = activeIndex === idx
              return (
                <button
                  key={val.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 flex items-center justify-between gap-4 ${
                    active
                      ? 'bg-midnight text-ivory border-copper shadow-bold'
                      : 'bg-white text-midnight border-border hover:border-copper/60'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-display text-lg sm:text-xl font-bold px-3 py-1.5 rounded-xl flex-shrink-0 ${
                        active
                          ? 'bg-copper text-white'
                          : 'bg-ivory text-copper border border-border'
                      }`}
                    >
                      {val.number}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-lg sm:text-xl font-bold ${
                          active ? 'text-ivory' : 'text-midnight'
                        }`}
                      >
                        {val.title}
                      </h3>
                      <p
                        className={`text-sm mt-0.5 ${
                          active ? 'text-ivory/80' : 'text-slate'
                        }`}
                      >
                        {val.summary}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`hidden sm:block w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                      active ? 'bg-copper' : 'bg-border'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Right Spotlight Panel */}
          <div className="lg:col-span-5">
            <motion.div
              key={values[activeIndex].number}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="h-full rounded-3xl bg-gradient-to-br from-slate via-midnight to-dark text-ivory p-8 sm:p-10 border border-copper/40 shadow-dark-card flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />
              <div className="relative z-10">
                <span className="font-display text-5xl sm:text-6xl font-bold text-copper/35 block mb-4">
                  {values[activeIndex].number}
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper mb-2">
                  Guiding Value
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ivory mb-4">
                  {values[activeIndex].title}
                </h3>
                <p className="text-base sm:text-lg text-sand font-medium mb-4">
                  {values[activeIndex].summary}
                </p>
                <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                  {values[activeIndex].detail}
                </p>
              </div>

              <div className="relative z-10 pt-6 mt-8 border-t border-white/10 flex items-center justify-between text-xs text-muted">
                <span>Vira Engineering Principle</span>
                <span className="text-copper font-mono">
                  {values[activeIndex].number} / 05
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
