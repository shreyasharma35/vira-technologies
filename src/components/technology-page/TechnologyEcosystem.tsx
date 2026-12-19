'use client'

import { motion } from 'framer-motion'
import { Layout, Server, Smartphone, Database, Brain, Cloud, Layers } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const ecosystemCategories = [
  {
    code: 'A',
    title: 'Frontend Development',
    description:
      'We build responsive, accessible, and interactive user interfaces designed for clarity across desktop, tablet, and mobile browsers.',
    icon: Layout,
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    code: 'B',
    title: 'Backend Development',
    description:
      'Backend systems handle application logic, authentication, data validation, APIs, and core business operations reliably.',
    icon: Server,
    items: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    code: 'C',
    title: 'Mobile Development',
    description:
      'Mobile applications connect users directly with your digital services through intuitive screens and structured API integration.',
    icon: Smartphone,
    items: ['Flutter', 'Cross-platform application development', 'Mobile API integration'],
  },
  {
    code: 'D',
    title: 'Database Technologies',
    description:
      'Structured database systems organize, validate, index, and retrieve application data cleanly as workloads evolve.',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    code: 'E',
    title: 'Artificial Intelligence',
    description:
      'Practical AI capabilities enhance products and operational workflows with natural-language interfaces and smart processing.',
    icon: Brain,
    items: [
      'LLM integration',
      'AI-powered applications',
      'Intelligent assistants',
      'Chatbot integration',
      'Automated information processing',
    ],
  },
  {
    code: 'F',
    title: 'Cloud & DevOps',
    description:
      'Modern deployment and monitoring practices keep applications organized, maintainable, and observable in production.',
    icon: Cloud,
    items: [
      'Cloud infrastructure',
      'Docker and containerization',
      'CI/CD workflows',
      'Application deployment',
      'Server monitoring',
      'Infrastructure management',
    ],
  },
]

export default function TechnologyEcosystem() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="technology-ecosystem"
      className="section-padding bg-ivory text-midnight relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-light pointer-events-none" />

      <div ref={ref} className="container relative z-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Layers className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Technology Ecosystem
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Every Layer. Connected with Purpose.
          </h2>

          <p className="text-base sm:text-lg text-slate leading-relaxed">
            A complete digital product brings together interface engineering, backend APIs, data
            storage, applied AI, and dependable cloud operations—each selected to fit the job.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {ecosystemCategories.map((cat, index) => {
            const Icon = cat.icon
            return (
              <motion.article
                key={cat.code}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : index * 0.07,
                }}
                className="rounded-3xl bg-white border border-border hover:border-copper/60 shadow-soft hover:shadow-bold transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-midnight text-copper flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-ivory border border-border text-slate">
                      Layer {cat.code}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-midnight mb-3">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-slate leading-relaxed mb-6">{cat.description}</p>
                </div>

                <div className="px-6 sm:px-7 py-5 bg-ivory/65 border-t border-border/70">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-copper mb-3">
                    Supported Technologies &amp; Capabilities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-3 py-1 rounded-full bg-white border border-border text-midnight font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
