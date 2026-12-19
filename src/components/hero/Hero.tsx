'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import DigitalArchitecture from './DigitalArchitecture'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function Hero() {
  const reducedMotion = useReducedMotion()

  const fadeUp = (delay: number) => ({
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : delay, ease: 'easeOut' as const },
  })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-dark text-ivory overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16"
    >
      {/* Atmospheric Midnight & Copper Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/30" />
        <div className="absolute inset-0 bg-grid-architectural opacity-60" />
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-copper/15 blur-[120px]" />
        <div className="absolute -bottom-32 right-0 w-[520px] h-[520px] rounded-full bg-slate/30 blur-[130px]" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Copy & CTAs */}
          <div className="md:col-span-6 text-center md:text-left">
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight/90 border border-copper/40 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                INNOVATION • ENGINEERING • INTELLIGENCE
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold text-ivory leading-[1.08] mb-6"
            >
              Engineering a{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                Smarter Digital Future.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/75 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              From custom software and intelligent automation to AI-powered solutions and cloud
              infrastructure, we help businesses transform ambitious ideas into meaningful digital
              experiences.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#start-project"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Services</span>
              </a>
            </motion.div>

            {/* Architectural Capability Strip */}
            <motion.div
              {...fadeUp(0.45)}
              className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto md:mx-0 text-left"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-copper font-semibold">Software</p>
                <p className="text-xs sm:text-sm text-ivory/75 mt-1">Web, Mobile & Custom Systems</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-copper font-semibold">Intelligence</p>
                <p className="text-xs sm:text-sm text-ivory/75 mt-1">Applied AI & Automation</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-copper font-semibold">Cloud</p>
                <p className="text-xs sm:text-sm text-ivory/75 mt-1">Resilient Infrastructure</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column — Real 3D Digital Architecture */}
          <div className="md:col-span-6 w-full">
            <DigitalArchitecture />
          </div>
        </div>
      </div>
    </section>
  )
}
