'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Cpu, Layout, Server, Database, Brain, Cloud } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const stackLayers = [
  {
    layer: '01',
    name: 'Frontend Layer',
    detail: 'Responsive UI & interactive web experiences',
    icon: Layout,
    offset: 'sm:ml-0',
  },
  {
    layer: '02',
    name: 'Backend & APIs',
    detail: 'Application logic, auth & service orchestration',
    icon: Server,
    offset: 'sm:ml-4',
  },
  {
    layer: '03',
    name: 'Data & Storage',
    detail: 'Structured persistence & fast retrieval',
    icon: Database,
    offset: 'sm:ml-8',
  },
  {
    layer: '04',
    name: 'AI & Automation',
    detail: 'Intelligent assistants & connected workflows',
    icon: Brain,
    offset: 'sm:ml-4',
  },
  {
    layer: '05',
    name: 'Cloud & Monitoring',
    detail: 'Containerized hosting, CI/CD & observability',
    icon: Cloud,
    offset: 'sm:ml-0',
  },
]

export default function TechnologyHero() {
  const reducedMotion = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: 'easeOut' as const,
    },
  })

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
                OUR TECHNOLOGY
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ivory leading-[1.08] mb-6"
            >
              Engineering Tomorrow{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                with the Right Technology.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              Great digital products begin with the right technology choices. We combine modern
              development frameworks, intelligent systems and scalable infrastructure to turn
              business ideas into reliable digital experiences.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#technology-ecosystem"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Technology</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Discuss Your Project</span>
              </a>
            </motion.div>
          </div>

          {/* Right Layered 3D-Depth Stack Visual */}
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

              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
                      Interconnected Technology Stack
                    </span>
                  </div>
                  <span className="text-xs font-mono text-muted">5 Core Layers</span>
                </div>

                {stackLayers.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.layer}
                      initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.5,
                        delay: reducedMotion ? 0 : 0.25 + idx * 0.08,
                      }}
                      className={`${item.offset} rounded-2xl bg-dark/80 border border-white/10 hover:border-copper/55 p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-colors`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate/65 border border-copper/35 flex items-center justify-center text-copper flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-sm sm:text-base font-bold text-ivory truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-ivory/70 truncate">{item.detail}</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-copper flex-shrink-0">
                        {item.layer}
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
