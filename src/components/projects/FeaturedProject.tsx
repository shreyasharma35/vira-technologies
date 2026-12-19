'use client'

import { motion } from 'framer-motion'
import { HeartHandshake, ShieldCheck, Users, Database, Server, Monitor, ArrowRight } from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const stack = [
  {
    name: 'Flutter Web',
    role: 'Accessible cross-device web interface',
    icon: Monitor,
  },
  {
    name: 'FastAPI',
    role: 'High-speed structured Python backend APIs',
    icon: Server,
  },
  {
    name: 'PostgreSQL',
    role: 'Reliable relational data persistence',
    icon: Database,
  },
]

export default function FeaturedProject() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const reducedMotion = useReducedMotion()

  return (
    <section id="our-work" className="section-padding bg-light text-midnight relative overflow-hidden">
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <HeartHandshake className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              First Client Project
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Elderly Seva
          </h2>

          <p className="text-base sm:text-lg text-slate leading-relaxed">
            A dedicated digital platform engineered to connect senior citizens, families, and
            caregivers through clear, accessible technology.
          </p>
        </motion.div>

        {/* Project Showcase Card */}
        <motion.div
          ref={ref}
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.15 }}
          className="rounded-3xl bg-white border border-border shadow-bold overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Product Interface Mockup */}
            <div className="lg:col-span-6 bg-gradient-to-br from-dark via-midnight to-slate p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-ivory relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full bg-copper/20 border border-copper/40 text-sand text-xs font-semibold uppercase tracking-wider">
                    Client Solution Preview
                  </span>
                  <span className="text-xs font-mono text-muted">Web Architecture</span>
                </div>

                {/* Browser Frame Mockup */}
                <div className="rounded-2xl bg-dark/90 border border-white/15 shadow-dark-card overflow-hidden">
                  <div className="px-4 py-2.5 bg-midnight border-b border-white/10 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-copper/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-sand/50" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate" />
                    <span className="ml-2 text-[11px] font-mono text-muted truncate">
                      Elderly Seva — Care Connection Portal
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-copper font-semibold">
                          Connected Roles
                        </p>
                        <p className="text-base font-display font-bold text-ivory">
                          Senior • Family • Caregiver
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center">
                        <Users className="w-5 h-5 text-copper" />
                      </div>
                    </div>

                    {/* Three Connected Role Panels */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-midnight border border-white/10">
                        <p className="text-xs font-semibold text-sand">Senior Citizens</p>
                        <p className="text-[11px] text-ivory/70 mt-1">
                          Accessible interface designed for everyday clarity.
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate/50 border border-copper/35">
                        <p className="text-xs font-semibold text-sand">Families</p>
                        <p className="text-[11px] text-ivory/75 mt-1">
                          Clear visibility and coordinated communication.
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-midnight border border-white/10">
                        <p className="text-xs font-semibold text-sand">Caregivers</p>
                        <p className="text-[11px] text-ivory/70 mt-1">
                          Structured workflows for responsive support.
                        </p>
                      </div>
                    </div>

                    {/* Architecture Flow Bar */}
                    <div className="p-3 rounded-xl bg-slate/30 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-sand">
                      <span>Flutter Web UI</span>
                      <span className="text-copper">→</span>
                      <span>FastAPI Services</span>
                      <span className="text-copper">→</span>
                      <span>PostgreSQL</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-ivory/75">
                <ShieldCheck className="w-4 h-4 text-copper flex-shrink-0" />
                <span>Engineered with accessibility, clarity, and data reliability at the core.</span>
              </div>
            </div>

            {/* Right Project Details */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-midnight mb-4">
                  Project Overview
                </h3>

                <p className="text-slate leading-relaxed mb-5">
                  Elderly Seva is Vira Technologies&apos; first client project—built to bridge the
                  communication and coordination gap between senior citizens, their families, and
                  caregivers in one cohesive web experience.
                </p>

                <h4 className="text-sm font-bold uppercase tracking-wider text-copper mb-2">
                  The Engineering Solution
                </h4>
                <p className="text-sm sm:text-base text-slate leading-relaxed mb-7">
                  Instead of fragmented messaging or complex dashboards, we structured a unified web
                  application focused on clear navigation, structured role separation, and a
                  dependable backend API backed by relational storage.
                </p>

                <h4 className="text-sm font-bold uppercase tracking-wider text-midnight mb-3">
                  Technology Stack
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                  {stack.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.name}
                        className="p-4 rounded-2xl bg-ivory border border-border"
                      >
                        <Icon className="w-5 h-5 text-copper mb-2" />
                        <p className="text-sm font-bold text-midnight">{item.name}</p>
                        <p className="text-xs text-slate mt-1 leading-relaxed">{item.role}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                <a
                  href="#start-project"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-copper text-white font-semibold text-sm hover:bg-copper/90 transition-colors shadow-copper"
                >
                  <span>Build a Similar Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-border text-midnight font-semibold text-sm hover:bg-ivory transition-colors"
                >
                  Explore Capabilities
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
