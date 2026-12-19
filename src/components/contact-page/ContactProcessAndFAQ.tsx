'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, ChevronDown, Target, Layers, Code2, Users, HelpCircle } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const whyWorkPillars = [
  {
    title: 'Purpose-Driven Development',
    description: 'Understand the problem before building.',
    icon: Target,
  },
  {
    title: 'Tailored Digital Solutions',
    description: 'Solutions based on individual project requirements.',
    icon: Layers,
  },
  {
    title: 'Thoughtful Engineering',
    description: 'Practical technologies and user-focused design.',
    icon: Code2,
  },
  {
    title: 'Collaborative Approach',
    description: 'Clear communication throughout the project.',
    icon: Users,
  },
]

const nextSteps = [
  { number: '01', title: 'You Reach Out', description: 'Share your idea or business requirements.' },
  { number: '02', title: 'We Understand', description: 'We review your needs and discuss your goals.' },
  { number: '03', title: 'We Plan', description: 'We explore the right technical approach and project scope.' },
  { number: '04', title: 'We Move Forward', description: 'We discuss the next steps and potential collaboration.' },
]

const faqs = [
  {
    question: 'What types of projects does Vira Technologies work on?',
    answer:
      'We work on business websites, custom web applications, mobile apps, AI integrations, chatbots, business process automation, and cloud infrastructure setups.',
  },
  {
    question: 'Can I discuss an idea before deciding on a project?',
    answer:
      'Yes. You are welcome to share an early concept or challenge so we can explore potential technical options before committing to a full build.',
  },
  {
    question: 'Does Vira Technologies work with startups?',
    answer:
      'Yes. We work with startups, growing businesses, and organizations looking to build MVPs, internal portals, or customer-facing applications.',
  },
  {
    question: 'Can you develop custom software?',
    answer:
      'Yes. We design and engineer custom web and mobile software structured around your specific operational workflows and data requirements.',
  },
  {
    question: 'Do you provide AI integration services?',
    answer:
      'Yes. We build practical AI integrations, including LLM-powered features, knowledge-based chatbots, and automated information processing.',
  },
  {
    question: 'How can I request a project estimate?',
    answer:
      'Fill out the project enquiry form above or email us directly at viratechnologies2026@gmail.com with a brief overview of what you would like to build.',
  },
]

export default function ContactProcessAndFAQ() {
  const reducedMotion = useReducedMotion()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      {/* SECTION 6 — WHY START A CONVERSATION WITH US? */}
      <section className="section-padding bg-midnight text-ivory">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Our Principles
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mt-2">
              Why Start a Conversation With Us?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyWorkPillars.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-dark/80 border border-white/10 hover:border-copper/60 p-6 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ivory mb-2">{item.title}</h3>
                  <p className="text-sm text-ivory/75 leading-relaxed">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7 — WHAT HAPPENS NEXT? */}
      <section className="section-padding bg-light text-midnight">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Next Steps
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mt-2">
              What Happens Next?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {nextSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-white border border-border p-6 shadow-soft"
              >
                <span className="font-display text-2xl font-bold text-copper block mb-3">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-bold text-midnight mb-2">{step.title}</h3>
                <p className="text-sm text-slate leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — FAQ ACCORDION */}
      <section className="section-padding bg-ivory text-midnight">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-4">
              <HelpCircle className="w-4 h-4 text-copper" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate">
                Frequently Asked Questions
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight">
              Questions Before Reaching Out
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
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
      </section>

      {/* SECTION 9 — FINAL CTA */}
      <section className="section-padding bg-dark text-ivory border-t border-white/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center rounded-3xl bg-gradient-to-br from-midnight via-dark to-slate/55 border border-copper/40 p-8 sm:p-12 shadow-dark-card">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
              Your Next Digital Idea Starts Here.
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto mb-8 leading-relaxed">
              Let&apos;s turn a challenge into an opportunity and an idea into a purposeful digital
              experience.
            </p>
            <a
              href="#enquiry-form"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 shadow-copper transition-colors"
            >
              <span>Start a Conversation</span>
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
