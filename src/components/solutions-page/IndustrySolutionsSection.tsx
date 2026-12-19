'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check, AlertCircle, Sparkles } from 'lucide-react'
import { INDUSTRY_SOLUTIONS } from '../../data/solutions'
import { getIndustryIcon } from './SolutionsHero'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function IndustrySolutionsSection() {
  const reducedMotion = useReducedMotion()

  return (
    <div id="industry-solutions">
      {/* Quick Industry Anchor Navigation */}
      <div className="sticky top-16 sm:top-20 z-30 bg-midnight/95 backdrop-blur-md border-y border-white/10">
        <div className="container py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-copper whitespace-nowrap mr-2">
            Jump to Industry:
          </span>
          {INDUSTRY_SOLUTIONS.map((ind) => (
            <a
              key={ind.id}
              href={`#${ind.id}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-dark/80 text-sand border border-white/10 hover:border-copper hover:text-white transition-colors whitespace-nowrap"
            >
              {ind.number}. {ind.shortName}
            </a>
          ))}
        </div>
      </div>

      {/* Six Detailed Industry Sections */}
      {INDUSTRY_SOLUTIONS.map((industry, index) => {
        const isDark = index % 2 === 1
        const Icon = getIndustryIcon(industry.id)

        return (
          <section
            key={industry.id}
            id={industry.id}
            className={`section-padding relative overflow-hidden scroll-mt-32 ${
              isDark ? 'bg-midnight text-ivory' : 'bg-ivory text-midnight'
            }`}
          >
            <div
              className={`absolute inset-0 pointer-events-none ${
                isDark ? 'bg-grid-architectural opacity-45' : 'bg-grid-light'
              }`}
            />

            <div className="container relative z-10">
              <motion.div
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reducedMotion ? 0 : 0.6, ease: 'easeOut' }}
                className="space-y-10"
              >
                {/* Section Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-current/10">
                  <div className="max-w-3xl space-y-4">
                    <div
                      className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border ${
                        isDark
                          ? 'bg-dark/80 border-copper/40 text-sand'
                          : 'bg-sand/70 border-border text-slate'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-copper" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        {industry.number} • {industry.name}
                      </span>
                    </div>

                    <h2
                      className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-bold ${
                        isDark ? 'text-ivory' : 'text-midnight'
                      }`}
                    >
                      {industry.headline}
                    </h2>

                    <p
                      className={`text-base sm:text-lg leading-relaxed ${
                        isDark ? 'text-ivory/80' : 'text-slate'
                      }`}
                    >
                      {industry.howWeHelp}
                    </p>
                  </div>

                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-copper text-white font-semibold text-sm hover:bg-copper/90 shadow-copper transition-all flex-shrink-0 self-start lg:self-end"
                  >
                    <span>{industry.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* 3-Card Structured Breakdown: Challenges | Solutions | Benefits */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Common Challenges */}
                  <div
                    className={`lg:col-span-4 rounded-2xl p-6 sm:p-7 border ${
                      isDark
                        ? 'bg-dark/75 border-white/10'
                        : 'bg-white border-border shadow-soft'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-5">
                      <AlertCircle className="w-5 h-5 text-copper flex-shrink-0" />
                      <h3
                        className={`font-display text-lg font-bold ${
                          isDark ? 'text-ivory' : 'text-midnight'
                        }`}
                      >
                        Common Challenges
                      </h3>
                    </div>
                    <ul className="space-y-3">
                      {industry.challenges.map((challenge) => (
                        <li
                          key={challenge}
                          className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                            isDark ? 'text-ivory/80' : 'text-slate'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-copper mt-2 flex-shrink-0" />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Solutions We Develop */}
                  <div
                    className={`lg:col-span-4 rounded-2xl p-6 sm:p-7 border ${
                      isDark
                        ? 'bg-slate/45 border-copper/40'
                        : 'bg-midnight text-ivory border-slate/60 shadow-bold'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-5">
                      <Sparkles className="w-5 h-5 text-copper flex-shrink-0" />
                      <h3 className="font-display text-lg font-bold text-ivory">
                        Solutions We Develop
                      </h3>
                    </div>
                    <ul className="space-y-2.5">
                      {industry.solutions.map((sol) => (
                        <li
                          key={sol}
                          className="flex items-start gap-2.5 text-sm text-ivory/85 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Practical Benefits & Relevant Services */}
                  <div
                    className={`lg:col-span-4 rounded-2xl p-6 sm:p-7 border flex flex-col justify-between ${
                      isDark
                        ? 'bg-dark/75 border-white/10'
                        : 'bg-white border-border shadow-soft'
                    }`}
                  >
                    <div>
                      <h3
                        className={`font-display text-lg font-bold mb-5 ${
                          isDark ? 'text-ivory' : 'text-midnight'
                        }`}
                      >
                        Practical Business Benefits
                      </h3>
                      <ul className="space-y-3 mb-6">
                        {industry.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                              isDark ? 'text-ivory/80' : 'text-slate'
                            }`}
                          >
                            <Check className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-current/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-copper mb-2.5">
                        Relevant Services
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {industry.relevantServices.map((srv) => (
                          <Link
                            key={srv.href}
                            href={srv.href}
                            className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                              isDark
                                ? 'bg-midnight text-sand border-white/15 hover:border-copper'
                                : 'bg-ivory text-slate border-border hover:border-copper hover:text-copper'
                            }`}
                          >
                            {srv.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
