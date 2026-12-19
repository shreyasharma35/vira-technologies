'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  MessageSquare,
  FileText,
  Workflow,
  BarChart3,
  Lightbulb,
  Cpu,
  ArrowRight,
  Layers,
} from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const businessAreas = [
  {
    title: 'Customer Support',
    description: 'Intelligent assistants and conversational interfaces.',
    icon: MessageSquare,
  },
  {
    title: 'Content & Communication',
    description: 'Support for structured writing and business communication.',
    icon: FileText,
  },
  {
    title: 'Business Automation',
    description: 'Reduce repetitive manual workflows through intelligent systems.',
    icon: Workflow,
  },
  {
    title: 'Data & Insights',
    description: 'Support information processing and analysis.',
    icon: BarChart3,
  },
  {
    title: 'Product Innovation',
    description: 'Explore new AI-powered digital products.',
    icon: Lightbulb,
  },
  {
    title: 'Workflow Intelligence',
    description: 'Build smarter digital business processes.',
    icon: Cpu,
  },
]

const buildProcess = [
  { number: '01', title: 'Understand', description: 'Understand the business problem and requirements.' },
  { number: '02', title: 'Design', description: 'Plan the user experience and AI workflow.' },
  { number: '03', title: 'Develop', description: 'Build the application and integrate appropriate AI services.' },
  { number: '04', title: 'Connect', description: 'Connect the AI capabilities with APIs, databases and business systems where required.' },
  { number: '05', title: 'Improve', description: 'Test, refine and improve the experience.' },
]

const aiTechnologies = [
  'AI models and LLM integrations',
  'OpenAI API integration',
  'Python',
  'FastAPI',
  'REST APIs',
  'React / Next.js',
  'Databases',
  'Automation and integrations',
]

export default function AIBusinessSections() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      {/* SECTION 6 — HOW AI CAN HELP BUSINESSES */}
      <section className="section-padding bg-light text-midnight">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Business Applications
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mt-2">
              Intelligence That Creates Possibilities.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessAreas.map((area, idx) => {
              const Icon = area.icon
              return (
                <motion.div
                  key={area.title}
                  initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : idx * 0.06 }}
                  className="rounded-2xl bg-white border border-border hover:border-copper/60 p-7 shadow-soft transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-midnight text-copper flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-midnight mb-2">{area.title}</h3>
                  <p className="text-sm sm:text-base text-slate leading-relaxed">{area.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7 — HOW VIRA TECHNOLOGIES BUILDS AI SOLUTIONS */}
      <section className="section-padding bg-ivory text-midnight">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Development Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mt-2">
              From Intelligent Ideas to Practical Applications.
            </h2>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-8 left-10 right-10 h-0.5 bg-border"
              aria-hidden="true"
            />
            <div
              className="lg:hidden absolute top-6 bottom-6 left-7 w-0.5 bg-border"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
              {buildProcess.map((step) => (
                <div
                  key={step.number}
                  className="relative pl-20 lg:pl-0 flex flex-col lg:items-center"
                >
                  <div className="absolute left-0 top-2 lg:static w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-midnight border-2 border-copper flex items-center justify-center shadow-copper lg:mb-5">
                    <span className="font-display text-lg font-bold text-copper">{step.number}</span>
                  </div>
                  <div className="w-full rounded-2xl bg-white border border-border p-6 shadow-soft lg:text-center flex-1">
                    <h3 className="font-display text-lg font-bold text-midnight mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — AI TECHNOLOGY SHOWCASE */}
      <section className="section-padding bg-midnight text-ivory">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dark border border-copper/40 mb-4">
              <Layers className="w-4 h-4 text-copper" />
              <span className="text-xs font-semibold uppercase tracking-wider text-sand">
                Supported Capabilities
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-4">
              The Technology Behind Intelligent Experiences.
            </h2>
            <p className="text-base text-ivory/75">
              Technologies Vira Technologies can work with when building and connecting custom AI
              applications.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiTechnologies.map((tech) => (
              <div
                key={tech}
                className="rounded-2xl bg-dark/80 border border-white/10 hover:border-copper/60 px-5 py-4 text-center transition-colors"
              >
                <p className="font-display text-sm sm:text-base font-bold text-sand">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — AI PROJECT CTA */}
      <section className="section-padding bg-dark text-ivory border-t border-white/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center rounded-3xl bg-gradient-to-br from-midnight via-dark to-slate/55 border border-copper/40 p-8 sm:p-12 shadow-dark-card">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
              Have an AI Idea in Mind?
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto mb-8 leading-relaxed">
              From intelligent assistants to AI-powered applications and business automation,
              let&apos;s explore what we can build together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 shadow-copper transition-colors"
              >
                <span>Start an AI Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate/45 text-sand border border-white/15 hover:border-copper/60 font-semibold text-base transition-colors"
              >
                <span>Contact Vira Technologies</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
