'use client'

import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function ContactCTA() {
  const [submitted, setSubmitted] = useState(false)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding bg-midnight text-ivory relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />
      <div className="absolute -bottom-24 right-0 w-[440px] h-[440px] rounded-full bg-copper/15 blur-[120px] pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          id="start-project"
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: 'easeOut' }}
          className="rounded-3xl bg-gradient-to-br from-dark via-midnight to-slate/60 border border-white/15 shadow-dark-card p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Heading & Placeholder Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-copper/20 border border-copper/40">
                <span className="w-2 h-2 rounded-full bg-copper" />
                <span className="text-xs font-semibold uppercase tracking-wider text-sand">
                  Start a Conversation
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-ivory leading-tight">
                Have an idea? Let&apos;s engineer it together.
              </h2>

              <p className="text-base text-ivory/75 leading-relaxed">
                Share what you are building and we will explore how modern software, AI, and
                reliable cloud architecture can bring it to life.
              </p>

              {/* Editable Placeholder Contact Details */}
              <div className="pt-4 border-t border-white/10 space-y-3 text-sm text-ivory/80">
                <p className="text-xs uppercase tracking-wider text-copper font-semibold">
                  Contact Details (Editable Placeholders)
                </p>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-copper flex-shrink-0" />
                  <span>[contact@your-domain.com]</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-copper flex-shrink-0" />
                  <span>[+00 000 000 0000]</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-copper flex-shrink-0" />
                  <span>[Office Location Placeholder]</span>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-dark/80 border border-white/10 p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-ivory">
                      Inquiry Preview Captured
                    </h3>
                    <p className="text-sm text-ivory/75 max-w-md mx-auto">
                      This form is currently in client-side preview mode. Connect your backend email
                      or CRM endpoint when deploying to production.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl bg-slate text-ivory text-sm font-medium hover:bg-slate/80 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-sand mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Full name"
                          className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-sand mb-1.5">
                          Work Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-scope" className="block text-xs font-medium text-sand mb-1.5">
                        Project Focus
                      </label>
                      <input
                        id="contact-scope"
                        type="text"
                        required
                        placeholder="e.g., Custom Web Platform, Mobile App, AI Integration"
                        className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-details" className="block text-xs font-medium text-sand mb-1.5">
                        Project Overview
                      </label>
                      <textarea
                        id="contact-details"
                        rows={4}
                        required
                        placeholder="Tell us about what you want to build..."
                        className="w-full px-4 py-3 rounded-xl bg-midnight border border-white/15 text-sm text-ivory placeholder:text-muted focus:outline-none focus:border-copper resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200"
                    >
                      <span>Start a Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
