'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, HeartHandshake } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function OurWorkHero() {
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
    <section className="relative min-h-[86vh] flex items-center bg-dark text-ivory overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/35" />
        <div className="absolute inset-0 bg-grid-architectural opacity-55" />
        <div className="absolute -top-28 -left-28 w-[440px] h-[440px] rounded-full bg-copper/15 blur-[120px]" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="md:col-span-6 text-center md:text-left">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight/90 border border-copper/40 mb-6"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                OUR WORK
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ivory leading-[1.08] mb-6"
            >
              Building Technology{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                That Makes a Difference.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              Meaningful technology begins with real-world problems. Discover how we turn ideas
              into practical digital experiences through thoughtful engineering and purposeful
              development.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#featured-project"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Project</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Featured Application Preview */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.2 }}
            className="md:col-span-6 w-full"
          >
            <div className="relative rounded-3xl bg-midnight/90 border border-white/15 p-3 sm:p-4 shadow-dark-card">
              <div className="px-4 py-2.5 bg-dark/90 rounded-t-2xl border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-copper/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-sand/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate" />
                </div>
                <span className="text-[11px] font-mono text-sand/80">
                  Elderly Seva • Featured Case Study
                </span>
              </div>

              <div className="relative overflow-hidden rounded-b-2xl bg-ivory">
                <img
                  src="/images/elderly-seva/elderly_seva_welcome.png"
                  alt="Elderly Seva official welcome screen artwork from the Elder-App repository"
                  className="w-full h-auto max-h-[420px] object-cover object-center"
                />
              </div>

              <div className="mt-3 px-2 flex items-center justify-between text-[11px] text-muted">
                <span>Asset from Elder-App repository</span>
                <span className="text-copper font-semibold uppercase tracking-wider">
                  Single Featured Project
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
