'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Compass, Cpu, Layers, Network, Cloud } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function AboutHero() {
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
    <section className="relative min-h-[82vh] flex items-center bg-dark text-ivory overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
      {/* Midnight & Copper Architectural Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/35" />
        <div className="absolute inset-0 bg-grid-architectural opacity-60" />
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-copper/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-slate/30 blur-[130px]" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="md:col-span-6 text-center md:text-left">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight/90 border border-copper/40 mb-6"
            >
              <Compass className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                About Vira Technologies
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ivory leading-[1.08] mb-6"
            >
              Technology with Purpose.{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                Innovation with Direction.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              At Vira Technologies, we turn ambitious ideas into meaningful digital solutions. We
              combine engineering, creativity, and emerging technologies to help businesses solve
              real problems and build for the future.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#who-we-are"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start a Conversation</span>
              </a>
            </motion.div>
          </div>

          {/* Right Layered Architectural 3D-Depth Composition */}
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

              {/* Layered 3D Isometric Architectural Planes */}
              <div
                className="relative z-10 min-h-[340px] sm:min-h-[380px] flex flex-col justify-between"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
                      Architectural Philosophy
                    </span>
                  </div>
                  <span className="text-xs font-mono text-muted">VIRA • CORE</span>
                </div>

                {/* Elevated Layered Stack */}
                <div className="my-6 space-y-4">
                  <motion.div
                    animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-2xl bg-slate/55 backdrop-blur-md border border-copper/45 p-4 sm:p-5 shadow-copper flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/50 flex items-center justify-center text-copper flex-shrink-0">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-copper">
                          Direction
                        </p>
                        <p className="font-display text-base font-bold text-ivory">
                          Purpose-Driven Engineering
                        </p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-dark/70 text-sand text-[11px] font-mono">
                      01
                    </span>
                  </motion.div>

                  <motion.div
                    animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                    className="sm:ml-6 rounded-2xl bg-midnight/90 backdrop-blur-md border border-white/15 p-4 sm:p-5 shadow-dark-card flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-slate/80 border border-sand/30 flex items-center justify-center text-sand flex-shrink-0">
                        <Network className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-sand/80">
                          Integration
                        </p>
                        <p className="font-display text-base font-bold text-ivory">
                          Software, AI &amp; Automation
                        </p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-dark/70 text-sand text-[11px] font-mono">
                      02
                    </span>
                  </motion.div>

                  <motion.div
                    animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                    className="sm:ml-12 rounded-2xl bg-dark/90 border border-white/10 p-4 sm:p-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-copper/15 border border-copper/35 flex items-center justify-center text-copper flex-shrink-0">
                        <Cloud className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Foundation
                        </p>
                        <p className="font-display text-base font-bold text-ivory">
                          Scalable Cloud Systems
                        </p>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-midnight text-copper text-[11px] font-mono">
                      03
                    </span>
                  </motion.div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-ivory/70">
                  <span className="inline-flex items-center gap-2">
                    <Layers className="w-4 h-4 text-copper" />
                    <span>Built for clarity &amp; longevity</span>
                  </span>
                  <span className="text-sand/80 font-medium">Midnight &amp; Copper</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
