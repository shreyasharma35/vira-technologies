'use client'

import { motion } from 'framer-motion'
import { Monitor, Server, Database, ArrowRight, ArrowDown, Info } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const generalFlow = [
  'Open Application',
  'Authentication (Login / Register)',
  'User Role Identification',
  'Role-Protected Dashboard',
  'Available Application Modules',
  'User Interaction',
  'REST API Request (`/api/v1/*`)',
  'Backend Processing & Database',
  'Response to User Interface',
]

const medicineFlow = [
  'Open Medicines Module',
  'Fetch Medicines via `HealthApiService`',
  'Select Medicine Bottle',
  'Mark Dose Taken or Request Refill',
  'POST Dose Log to Backend',
  'Reload Adherence History',
]

export default function ArchitectureAndFlows() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      {/* SECTION F — TECHNICAL ARCHITECTURE */}
      <section id="architecture" className="section-padding bg-midnight text-ivory scroll-mt-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-architectural opacity-45 pointer-events-none" />

        <div className="container relative z-10">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section F • Technical Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory mt-2 mb-4">
              The Engineering Behind the Experience.
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              The Flutter client explicitly targets a REST API backend at{' '}
              <code className="font-mono text-copper text-sm">/api/v1</code> (commented as FastAPI
              in <code className="font-mono text-sand text-sm">auth_api_service.dart</code>).
            </p>
          </div>

          <div className="rounded-3xl bg-dark/85 border border-white/15 p-6 sm:p-10 shadow-dark-card">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
              {/* Flutter Web */}
              <div className="rounded-2xl bg-midnight border border-copper/45 p-6 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper">
                  <Monitor className="w-5 h-5" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                  Frontend (Verified)
                </p>
                <h3 className="font-display text-xl font-bold text-ivory">Flutter Web</h3>
                <p className="text-xs text-ivory/75 leading-relaxed">
                  User-facing application, role guards, interactive modules, and HTTP client services.
                </p>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center justify-center text-copper gap-1">
                <ArrowRight className="hidden lg:block w-7 h-7" />
                <ArrowDown className="lg:hidden w-6 h-6" />
                <span className="text-[10px] font-mono text-sand text-center">
                  HTTP / JSON
                  <br />
                  Bearer Auth
                </span>
              </div>

              {/* FastAPI */}
              <div className="rounded-2xl bg-slate/45 border border-white/15 p-6 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-sand/15 border border-sand/30 flex items-center justify-center text-sand">
                  <Server className="w-5 h-5" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sand">
                  Backend API*
                </p>
                <h3 className="font-display text-xl font-bold text-ivory">Python / FastAPI</h3>
                <p className="text-xs text-ivory/75 leading-relaxed">
                  REST API layer handling authentication, healthcare records, medicine logs, and SOS events.
                </p>
              </div>

              {/* Arrow */}
              <div className="flex flex-col items-center justify-center text-copper gap-1">
                <ArrowRight className="hidden lg:block w-7 h-7" />
                <ArrowDown className="lg:hidden w-6 h-6" />
                <span className="text-[10px] font-mono text-sand text-center">
                  Structured
                  <br />
                  Queries
                </span>
              </div>

              {/* PostgreSQL */}
              <div className="rounded-2xl bg-midnight border border-white/15 p-6 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/40 flex items-center justify-center text-copper">
                  <Database className="w-5 h-5" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-copper">
                  Database*
                </p>
                <h3 className="font-display text-xl font-bold text-ivory">PostgreSQL</h3>
                <p className="text-xs text-ivory/75 leading-relaxed">
                  Relational persistence layer for user profiles, schedules, adherence logs, and care records.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-start gap-2.5 text-xs text-ivory/70">
              <Info className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
              <span>
                *Verification note: Only the Flutter frontend repository (`Elder-App`) was supplied
                for inspection. FastAPI endpoints are referenced in `auth_api_service.dart` and
                `api_service.dart`, while the backend server and PostgreSQL schema reside outside
                this repository.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION G — VERIFIED USER WORKFLOW FLOWCHARTS */}
      <section id="workflows" className="section-padding bg-ivory text-midnight scroll-mt-32">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section G • User Workflow Flowcharts
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mt-2 mb-4">
              How Data &amp; Actions Move Through the App.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Flowchart 1: General Workflow */}
            <div className="rounded-3xl bg-white border border-border p-6 sm:p-8 shadow-soft">
              <h3 className="font-display text-xl font-bold text-midnight mb-2">
                Flowchart 1: General Application Workflow
              </h3>
              <p className="text-xs text-slate mb-6">
                Based on route guards in <code className="font-mono text-copper">lib/main.dart</code> and REST helpers in <code className="font-mono text-copper">api_service.dart</code>.
              </p>

              <div className="space-y-2.5">
                {generalFlow.map((step, idx) => (
                  <motion.div
                    key={step}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : idx * 0.04 }}
                  >
                    <div className="rounded-xl bg-ivory border border-border px-4 py-3 flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-copper">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium text-midnight">{step}</span>
                    </div>
                    {idx < generalFlow.length - 1 && (
                      <div className="flex justify-center py-0.5 text-copper/70">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Flowchart 2: Medicine Module Workflow */}
            <div className="rounded-3xl bg-midnight text-ivory border border-slate/60 p-6 sm:p-8 shadow-bold">
              <h3 className="font-display text-xl font-bold text-ivory mb-2">
                Flowchart 2: Medicine Reminder &amp; Adherence Flow
              </h3>
              <p className="text-xs text-sand/80 mb-6">
                Based directly on <code className="font-mono text-copper">medicines_screen.dart</code> and <code className="font-mono text-copper">HealthApiService</code>.
              </p>

              <div className="space-y-2.5">
                {medicineFlow.map((step, idx) => (
                  <motion.div
                    key={step}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : idx * 0.05 }}
                  >
                    <div className="rounded-xl bg-dark/85 border border-white/10 px-4 py-3.5 flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-copper">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-medium text-ivory">{step}</span>
                    </div>
                    {idx < medicineFlow.length - 1 && (
                      <div className="flex justify-center py-1 text-copper">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
