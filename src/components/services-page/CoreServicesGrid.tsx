'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Layers } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { getServiceIcon, ServiceMotif } from './ServiceVisuals'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function CoreServicesGrid() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const reducedMotion = useReducedMotion()

  return (
    <section id="core-services" className="section-padding bg-light text-midnight relative overflow-hidden">
      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Layers className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Our Core Services
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Seven Specialized Engineering Capabilities
          </h2>

          <p className="text-base sm:text-lg text-slate">
            Select any service below to explore the problems it solves, our engineering approach,
            and realistic use cases.
          </p>
        </motion.div>

        {/* 7 Distinct Service Cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, index) => {
            const Icon = getServiceIcon(service.iconName)
            const isSeventh = index === SERVICES.length - 1
            return (
              <motion.article
                key={service.slug}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : index * 0.06,
                  ease: 'easeOut',
                }}
                className={`group rounded-3xl overflow-hidden bg-white border border-border hover:border-copper/60 shadow-soft hover:shadow-bold transition-all duration-300 flex flex-col justify-between ${
                  isSeventh ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div>
                  {/* Dark Architectural Motif Header */}
                  <div className="bg-gradient-to-br from-dark via-midnight to-slate px-6 pt-5 pb-3 border-b border-white/10">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-copper/20 border border-copper/45 flex items-center justify-center text-copper">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-sand">
                          SERVICE {service.number}
                        </span>
                      </div>
                    </div>
                    <ServiceMotif iconName={service.iconName} />
                  </div>

                  {/* Card Body */}
                  <div className={`p-6 sm:p-7 ${isSeventh ? 'lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center' : ''}`}>
                    <div className={isSeventh ? 'lg:col-span-5' : ''}>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-midnight mb-3 group-hover:text-copper transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate leading-relaxed mb-5 lg:mb-0">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className={isSeventh ? 'lg:col-span-7 mt-4 lg:mt-0' : 'mt-5 pt-5 border-t border-border/70'}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-copper mb-3">
                        Key Capabilities
                      </p>
                      <ul className={`space-y-2 ${isSeventh ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2 space-y-0' : ''}`}>
                        {service.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2 text-sm text-midnight/90">
                            <Check className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="px-6 sm:px-7 py-4 bg-ivory/65 border-t border-border/70 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate">
                    Detailed specifications &amp; FAQs
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper hover:text-midnight transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
