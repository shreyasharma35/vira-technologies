'use client'

import { motion } from 'framer-motion'
import {
  Stethoscope,
  GraduationCap,
  ShoppingCart,
  Building2,
  BarChart3,
  Briefcase,
  Compass,
} from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const industries = [
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Patient portals, care coordination platforms, and privacy-conscious health workflows built for reliability and accessibility.',
    icon: Stethoscope,
    capabilities: ['Care Coordination', 'Accessible Portals'],
    pattern: 'pulse',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Interactive learning platforms, student administration portals, and digital tools that support educators and learners.',
    icon: GraduationCap,
    capabilities: ['Learning Systems', 'Student Portals'],
    pattern: 'grid',
  },
  {
    id: 'retail',
    title: 'Retail & E-commerce',
    description:
      'Modern digital storefronts, inventory automation, and customer experience platforms built for conversion and clarity.',
    icon: ShoppingCart,
    capabilities: ['Storefronts', 'Order Automation'],
    pattern: 'layers',
  },
  {
    id: 'realestate',
    title: 'Real Estate',
    description:
      'Property portals, client management systems, and streamlined inquiry workflows tailored for real estate teams.',
    icon: Building2,
    capabilities: ['Property Systems', 'Client Pipelines'],
    pattern: 'blocks',
  },
  {
    id: 'finance',
    title: 'Finance',
    description:
      'Structured financial dashboards, reporting tools, and secure back-office software designed around data accuracy.',
    icon: BarChart3,
    capabilities: ['Data Accuracy', 'Audit Readiness'],
    pattern: 'chart',
  },
  {
    id: 'startups',
    title: 'Startups & Professional Services',
    description:
      'Focused MVP engineering, internal automation, and scalable digital platforms designed to grow alongside your business.',
    icon: Briefcase,
    capabilities: ['MVP Engineering', 'Scalable Core'],
    pattern: 'orbit',
  },
]

function IndustryVisual({ pattern }: { pattern: string }) {
  return (
    <svg
      viewBox="0 0 320 96"
      className="w-full h-24 opacity-80"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${pattern}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B47752" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#E5D5C3" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      {pattern === 'pulse' && (
        <>
          <path
            d="M12 56 H86 L108 24 L132 74 L156 38 L178 56 H308"
            stroke={`url(#grad-${pattern})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="156" cy="38" r="5" fill="#B47752" />
        </>
      )}
      {pattern === 'grid' && (
        <>
          <rect x="28" y="18" width="68" height="60" rx="10" stroke="#B47752" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="116" y="18" width="88" height="60" rx="10" stroke="#E5D5C3" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="224" y="18" width="68" height="60" rx="10" stroke="#B47752" strokeOpacity="0.65" strokeWidth="1.5" />
          <circle cx="160" cy="48" r="10" fill="#B47752" fillOpacity="0.45" />
        </>
      )}
      {pattern === 'layers' && (
        <>
          <polygon points="160,14 250,42 160,70 70,42" stroke="#E5D5C3" strokeOpacity="0.5" strokeWidth="1.5" />
          <polygon points="160,30 250,58 160,86 70,58" stroke="#B47752" strokeOpacity="0.8" strokeWidth="1.5" />
        </>
      )}
      {pattern === 'blocks' && (
        <>
          <rect x="44" y="34" width="44" height="46" rx="4" fill="#354B4A" stroke="#E5D5C3" strokeOpacity="0.4" />
          <rect x="104" y="18" width="54" height="62" rx="4" fill="#202729" stroke="#B47752" strokeWidth="1.5" />
          <rect x="174" y="28" width="48" height="52" rx="4" fill="#354B4A" stroke="#E5D5C3" strokeOpacity="0.4" />
          <rect x="236" y="42" width="40" height="38" rx="4" fill="#171D1E" stroke="#B47752" strokeOpacity="0.6" />
        </>
      )}
      {pattern === 'chart' && (
        <>
          <path d="M24 74 Q95 68 145 46 T292 20" stroke="#B47752" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="24" y1="78" x2="296" y2="78" stroke="#E5D5C3" strokeOpacity="0.25" />
          <circle cx="145" cy="46" r="5" fill="#E5D5C3" />
          <circle cx="292" cy="20" r="5" fill="#B47752" />
        </>
      )}
      {pattern === 'orbit' && (
        <>
          <ellipse cx="160" cy="48" rx="108" ry="26" stroke="#B47752" strokeOpacity="0.55" strokeWidth="1.5" />
          <ellipse cx="160" cy="48" rx="64" ry="18" stroke="#E5D5C3" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="160" cy="48" r="8" fill="#B47752" />
          <circle cx="268" cy="48" r="4" fill="#E5D5C3" />
        </>
      )}
    </svg>
  )
}

export default function Solutions() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const reducedMotion = useReducedMotion()

  return (
    <section id="solutions" className="section-padding bg-ivory text-midnight relative overflow-hidden">
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Compass className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Industry Solutions
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Technology for every ambition.
          </h2>

          <p className="text-base sm:text-lg text-slate leading-relaxed">
            Purpose-built digital architectures adapted to the operational realities, compliance
            needs, and customer expectations of diverse industries.
          </p>
        </motion.div>

        {/* Industries Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <motion.article
                key={industry.id}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : index * 0.08,
                  ease: 'easeOut',
                }}
                className="group rounded-2xl overflow-hidden bg-slate text-ivory border border-slate/70 shadow-bold hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Rich Dark Architectural Motif Header */}
                <div className="relative bg-gradient-to-br from-dark via-midnight to-slate px-6 pt-5 pb-3 border-b border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] uppercase tracking-widest text-sand/75 font-medium">
                      Domain Solution
                    </span>
                  </div>
                  <IndustryVisual pattern={industry.pattern} />
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-gradient-to-b from-slate to-midnight">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ivory mb-3">
                      {industry.title}
                    </h3>
                    <p className="text-sm text-ivory/80 leading-relaxed mb-5">
                      {industry.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {industry.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="text-xs px-3 py-1 rounded-full bg-dark/60 border border-copper/35 text-sand font-medium"
                      >
                        {cap}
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
