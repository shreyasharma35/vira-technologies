'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Mail, Phone, MessageSquare } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function ContactHero() {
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
    <section className="relative min-h-[80vh] flex items-center bg-dark text-ivory overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/35" />
        <div className="absolute inset-0 bg-grid-architectural opacity-55" />
        <div className="absolute -top-28 -left-28 w-[420px] h-[420px] rounded-full bg-copper/15 blur-[120px]" />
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
              <MessageSquare className="w-3.5 h-3.5 text-copper flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                LET&apos;S CONNECT
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-display text-4xl sm:text-5xl xl:text-[54px] font-bold text-ivory leading-[1.08] mb-6"
            >
              Let&apos;s Build Something{' '}
              <span className="bg-gradient-to-r from-copper via-sand to-copper bg-clip-text text-transparent">
                Meaningful Together.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.25)}
              className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed"
            >
              Have an idea, a business challenge or a digital product in mind? We&apos;d love to
              hear about it. Tell us what you&apos;re looking to build, and let&apos;s explore how
              technology can bring your vision to life.
            </motion.p>

            <motion.div
              {...fadeUp(0.35)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center md:justify-start gap-4"
            >
              <a
                href="#enquiry-form"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start a Conversation</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-semibold text-base bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 hover:bg-slate/60 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Connected Communication Visual */}
          <motion.div
            initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.75, delay: reducedMotion ? 0 : 0.2 }}
            className="md:col-span-6 w-full"
          >
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-midnight via-dark to-slate/45 p-6 sm:p-8 shadow-dark-card relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
                      Direct Channels
                    </span>
                  </div>
                  <span className="text-xs font-mono text-muted">VIRA • CONNECT</span>
                </div>

                <a
                  href="mailto:viratechnologies2026@gmail.com"
                  className="block rounded-2xl bg-dark/80 border border-copper/40 hover:border-copper p-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/45 flex items-center justify-center text-copper flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                        Official Email
                      </p>
                      <p className="font-display text-sm sm:text-base font-bold text-ivory truncate">
                        viratechnologies2026@gmail.com
                      </p>
                    </div>
                  </div>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="tel:+918851003818"
                    className="rounded-2xl bg-midnight/90 border border-white/10 hover:border-copper/60 p-4 transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate/70 border border-white/10 flex items-center justify-center text-copper flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-sand/75">Phone 1</p>
                      <p className="text-sm font-bold text-ivory">+91 88510 03818</p>
                    </div>
                  </a>

                  <a
                    href="tel:+919899460001"
                    className="rounded-2xl bg-midnight/90 border border-white/10 hover:border-copper/60 p-4 transition-colors flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate/70 border border-white/10 flex items-center justify-center text-copper flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-sand/75">Phone 2</p>
                      <p className="text-sm font-bold text-ivory">+91 9899460001</p>
                    </div>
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
