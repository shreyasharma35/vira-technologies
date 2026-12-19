'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const faqs = [
  {
    question: 'What types of software solutions do you develop?',
    answer:
      'We develop business websites, custom web applications, mobile apps, AI integrations, conversational chatbots, business process automations, and cloud infrastructure setups.',
  },
  {
    question: 'Can you build a custom solution for my business?',
    answer:
      'Yes. Every engagement starts with understanding your specific workflows, user roles, and goals so the resulting software fits your organization rather than forcing a generic template.',
  },
  {
    question: 'Do you provide both web and mobile development?',
    answer:
      'Yes. We build responsive web platforms using modern frameworks such as Next.js, React, and Flutter Web, as well as Android, iOS, and cross-platform mobile applications.',
  },
  {
    question: 'Can you integrate AI into an existing application?',
    answer:
      'Yes. We can integrate LLM APIs, intelligent search, conversational assistants, or automated data processing directly into your existing web or backend systems.',
  },
  {
    question: 'Do you provide post-launch support?',
    answer:
      'Yes. We offer server monitoring, performance tracking, routine maintenance, and technical troubleshooting to keep live systems reliable after launch.',
  },
  {
    question: 'How can I start a project with Vira Technologies?',
    answer:
      'Use the Start Your Project button below or visit the Contact section on our homepage to share your idea, goals, and preferred timeline.',
  },
]

export default function ServicesFAQ() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="section-padding bg-light text-midnight relative overflow-hidden">
      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <HelpCircle className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-4">
            Common Questions Answered
          </h2>

          <p className="text-base sm:text-lg text-slate">
            Clear answers on how we plan, build, integrate, and support digital solutions.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-white border-copper shadow-soft'
                    : 'bg-white border-border hover:border-copper/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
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
                      <div className="px-6 pb-5 text-sm sm:text-base text-slate leading-relaxed border-t border-border/50 pt-4">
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
    </section>
  )
}
