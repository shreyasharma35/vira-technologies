'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
  ChevronDown,
  Layers,
  Sparkles,
} from 'lucide-react'
import { SERVICES, type ServiceDefinition } from '../../data/services'
import { getServiceIcon, ServiceMotif } from './ServiceVisuals'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function ServiceDetailView({ service }: { service: ServiceDefinition }) {
  const reducedMotion = useReducedMotion()
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const Icon = getServiceIcon(service.iconName)

  const currentIndex = SERVICES.findIndex((s) => s.slug === service.slug)
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length]

  return (
    <>
      {/* 1. Dedicated Hero Section */}
      <section className="relative bg-dark text-ivory pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-dark via-midnight to-slate/35" />
          <div className="absolute inset-0 bg-grid-architectural opacity-60" />
          <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-copper/15 blur-[120px]" />
        </div>

        <div className="container relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sand hover:text-copper transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.6 }}
              className="md:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight/90 border border-copper/40 mb-5">
                <Icon className="w-4 h-4 text-copper" />
                <span className="text-xs font-mono font-semibold text-sand">
                  SERVICE {service.number}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-ivory leading-tight mb-5">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-ivory/80 leading-relaxed max-w-2xl mb-8">
                {service.tagline}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 border border-sand/20 shadow-copper transition-all"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#overview"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-slate/40 text-ivory border border-white/15 hover:border-copper/60 font-semibold text-base transition-all"
                >
                  Explore Capabilities
                </a>
              </div>
            </motion.div>

            {/* Right Architectural Visual Card */}
            <motion.div
              initial={reducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.1 }}
              className="md:col-span-5"
            >
              <div className="rounded-3xl bg-midnight/90 border border-white/15 p-6 sm:p-7 shadow-dark-card">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-copper">
                    Core Scope
                  </span>
                  <Icon className="w-5 h-5 text-sand" />
                </div>
                <ServiceMotif iconName={service.iconName} />
                <ul className="mt-5 space-y-2.5">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-center gap-2.5 text-sm text-ivory/85">
                      <Check className="w-4 h-4 text-copper flex-shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Clear Explanation + 3. Problems It Solves */}
      <section id="overview" className="section-padding bg-ivory text-midnight">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                Service Overview
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight">
                What This Service Delivers
              </h2>
              <p className="text-base sm:text-lg text-slate leading-relaxed">{service.overview}</p>
            </div>

            <div className="lg:col-span-6 rounded-3xl bg-white border border-border p-6 sm:p-8 shadow-soft">
              <div className="flex items-center gap-2.5 mb-5">
                <AlertCircle className="w-5 h-5 text-copper" />
                <h3 className="font-display text-xl font-bold text-midnight">
                  Problems It Solves
                </h3>
              </div>
              <ul className="space-y-4">
                {service.problemsSolved.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-sm sm:text-base text-slate">
                    <span className="w-2 h-2 rounded-full bg-copper mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Key Features & Capabilities */}
      <section className="section-padding bg-light text-midnight">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mt-2">
              Key Features &amp; Engineering Focus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl bg-white border border-border p-6 sm:p-7 shadow-soft hover:border-copper/60 transition-colors"
              >
                <h3 className="font-display text-xl font-bold text-midnight mb-2.5">
                  {feat.title}
                </h3>
                <p className="text-sm sm:text-base text-slate leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Development Approach + 6. Relevant Technologies */}
      <section className="section-padding bg-midnight text-ivory relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />
        <div className="container relative z-10 space-y-16">
          <div>
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                Execution
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory mt-2">
                Our Development Approach
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.approach.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl bg-dark/80 border border-white/10 p-6"
                >
                  <span className="font-mono text-sm font-bold text-copper">{step.step}</span>
                  <h3 className="font-display text-lg font-bold text-ivory mt-2 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-ivory/75 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-dark/70 border border-white/15 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-copper mb-2">
                <Layers className="w-4 h-4" />
                <span>Relevant Technologies</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ivory">
                Tools Selected for This Discipline
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full bg-slate/50 border border-copper/35 text-sm font-medium text-sand"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Realistic Use Cases */}
      <section className="section-padding bg-ivory text-midnight">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-copper mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Practical Applications</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight">
              Realistic Use Cases
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.useCases.map((uc) => (
              <div
                key={uc.title}
                className="rounded-2xl bg-white border border-border p-6 sm:p-7 shadow-soft"
              >
                <h3 className="font-display text-xl font-bold text-midnight mb-3">{uc.title}</h3>
                <p className="text-sm sm:text-base text-slate leading-relaxed">{uc.scenario}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Service-Specific FAQs */}
      <section className="section-padding bg-light text-midnight">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight text-center mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border bg-white ${
                      isOpen ? 'border-copper shadow-soft' : 'border-border'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-midnight">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-copper flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-3 border-t border-border/50 text-sm sm:text-base text-slate leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Contact CTA + Next Service Navigation */}
      <section className="section-padding bg-dark text-ivory border-t border-white/10">
        <div className="container">
          <div className="rounded-3xl bg-gradient-to-br from-midnight via-dark to-slate/55 border border-copper/40 p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-dark-card">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory mb-4">
              Ready to Discuss {service.title}?
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto mb-8">
              Share your goals and we will map out a practical, maintainable technical plan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 shadow-copper transition-all"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/services/${nextService.slug}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate/45 text-sand border border-white/15 hover:border-copper/60 text-sm font-semibold transition-all"
              >
                <span>Next: {nextService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
