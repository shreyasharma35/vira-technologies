'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Stethoscope,
  GraduationCap,
  ShoppingCart,
  Building2,
  BarChart3,
  Rocket,
  Cpu,
} from 'lucide-react'
import { INDUSTRY_SOLUTIONS, type IndustrySolution } from '../../data/solutions'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function getIndustryIcon(id: IndustrySolution['id']) {
  switch (id) {
    case 'healthcare':
      return Stethoscope
    case 'education':
      return GraduationCap
    case 'retail':
      return ShoppingCart
    case 'real-estate':
      return Building2
    case 'finance':
      return BarChart3
    case 'startups':
      return Rocket
  }
}

export default function SolutionsHero() {
  const reducedMotion = useReducedMotion()
  const [activeId, setActiveId] = useState<IndustrySolution['id']>('healthcare')

  const fadeUp = (delay: number) => ({
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: 'easeOut' as const,
    },
  })

  const activeIndustry =
    INDUSTRY_SOLUTIONS.find((i) => i.id === activeId) || INDUSTRY_SOLUTIONS[0]

  return (
    <section className="relative min-h-[84vh] flex items-center bg-dark text-ivory overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/35" />
        <div className="absolute inset-0 bg-grid-architectural opacity-60" />
        <div className="absolute -top-28 -left-28 w-[440px] h-[440px] rounded-full bg-copper/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-slate/30 blur-[130px]" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="md:col-span-6 text-center md:text-left">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight/90 border border-copper/40 mb-6"
            >
              <Cpu className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                INDUSTRIES WE EMPOWER
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ivory leading-[1.08] mb-6"
            >
              Technology Solutions{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                Designed Around Your Industry.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              Every industry has unique challenges. We help businesses overcome them through custom
              software, intelligent automation, AI integration and modern digital platforms.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#industry-solutions"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Discuss Your Requirements</span>
              </a>
            </motion.div>
          </div>

          {/* Right 3D-Depth Connected Industry Ecosystem */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.2 }}
            className="md:col-span-6 w-full"
            style={{ perspective: '1200px' }}
          >
            <div className="relative rounded-3xl border border-white/15 bg-gradient-to-br from-midnight via-dark to-slate/45 p-6 sm:p-8 shadow-dark-card overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(180,119,82,0.16),transparent_65%)] pointer-events-none" />

              <div className="relative z-10 space-y-5">
                {/* Top Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
                      Connected Industry Infrastructure
                    </span>
                  </div>
                  <span className="text-xs font-mono text-muted">6 Domains</span>
                </div>

                {/* Central Digital Core + Connected Industry Nodes */}
                <div className="rounded-2xl bg-dark/80 border border-copper/35 p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-copper to-slate border border-sand/30 flex items-center justify-center shadow-copper">
                      <span className="font-display text-sm font-bold text-white">VT</span>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-copper font-semibold">
                        Central Digital Core
                      </p>
                      <p className="text-sm font-display font-bold text-ivory">
                        Software • AI • Automation • Cloud
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-mono text-sand/80 px-2.5 py-1 rounded-md bg-midnight border border-white/10">
                    UNIFIED
                  </span>
                </div>

                {/* 6 Interactive Industry Nodes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {INDUSTRY_SOLUTIONS.map((ind) => {
                    const Icon = getIndustryIcon(ind.id)
                    const selected = activeId === ind.id
                    return (
                      <button
                        key={ind.id}
                        type="button"
                        onClick={() => setActiveId(ind.id)}
                        onMouseEnter={() => setActiveId(ind.id)}
                        className={`text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-center gap-3 ${
                          selected
                            ? 'bg-slate/65 border-copper shadow-copper'
                            : 'bg-midnight/85 border-white/10 hover:border-copper/50'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                            selected
                              ? 'bg-copper text-white'
                              : 'bg-dark text-copper border border-white/10'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-ivory truncate">
                            {ind.shortName}
                          </p>
                          <p className="text-[11px] text-ivory/65 truncate">
                            {ind.solutions[0]}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Active Industry Readout */}
                <div className="rounded-2xl bg-dark/90 border border-white/10 px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                      Selected Domain
                    </span>
                    <p className="text-sm font-display font-bold text-ivory truncate">
                      {activeIndustry.name}
                    </p>
                  </div>
                  <a
                    href={`#${activeIndustry.id}`}
                    className="text-xs font-semibold text-sand hover:text-copper transition-colors whitespace-nowrap"
                  >
                    Jump to Section →
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
