'use client'

import Link from 'next/link'
import { ArrowRight, Layers, Check } from 'lucide-react'

const techStack = [
  { name: 'Flutter & Dart', role: 'Cross-platform UI framework and core client codebase (`pubspec.yaml`).' },
  { name: 'http & shared_preferences', role: 'Authenticated REST API communication and session persistence.' },
  { name: 'camera & local_auth', role: 'Camera-assisted face biometric authentication screens.' },
  { name: 'speech_to_text & flutter_tts', role: 'Voice recognition and spoken output for the AI assistant module.' },
  { name: 'geolocator & sensors_plus', role: 'Location coordinates for Emergency SOS and fall-detection sensors.' },
  { name: 'FastAPI & PostgreSQL*', role: 'Referenced backend REST API and relational database layer.' },
]

const devStages = [
  { num: '01', title: 'Requirement Understanding', note: 'Defining roles for seniors, families, caregivers, doctors, and admins.' },
  { num: '02', title: 'Application Planning', note: 'Structuring protected routes and backend API contracts (`backend_contract.dart`).' },
  { num: '03', title: 'Interface Development', note: 'Building reusable widgets, tabs, themes, and accessibility-focused layouts.' },
  { num: '04', title: 'API Service Integration', note: 'Wiring `AuthApiService`, `ApiService`, and `HealthApiService` to REST endpoints.' },
  { num: '05', title: 'Feature Integration', note: 'Adding SOS, medicine bottles, voice helpers, and camera/location integrations.' },
  { num: '06', title: 'Automated Widget & Unit Tests', note: 'Includes 15 Dart test files covering auth, dashboards, medicines, and SOS flows.' },
]

const engineeringHighlights = [
  'Modular `lib/core`, `lib/data`, and `lib/features` directory architecture.',
  'Reusable widgets: `CircularSosButton`, `CustomButton`, `CustomTextField`, `RoleBadge`.',
  'Centralized `AuthRouteGuard` protecting role-specific dashboards.',
  'Platform-conditional helpers for web and mobile (`camera_web.dart` / `camera_mobile.dart`).',
  'Explicit backend contract definitions separating UI from HTTP transport.',
  'Automated test suite present inside `test/` covering core application modules.',
]

export default function StackProcessReflection() {
  return (
    <>
      {/* SECTION H — TECHNOLOGY STACK */}
      <section id="stack" className="section-padding bg-light text-midnight scroll-mt-32">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section H • Technology Stack
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mt-2 mb-4">
              The Technologies Powering Elderly Seva.
            </h2>
            <p className="text-base text-slate">
              Verified directly from <code className="font-mono text-copper text-sm">pubspec.yaml</code> and client API service files.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-white border border-border p-6 shadow-soft"
              >
                <div className="w-10 h-10 rounded-xl bg-midnight text-copper flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-midnight mb-2">{item.name}</h3>
                <p className="text-sm text-slate leading-relaxed">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I — DEVELOPMENT PROCESS & SECTION J — ENGINEERING HIGHLIGHTS */}
      <section className="section-padding bg-dark text-ivory">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section I • Development Stages
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory mt-2 mb-8">
              From Requirements to Implementation.
            </h2>

            <div className="space-y-4">
              {devStages.map((st) => (
                <div
                  key={st.num}
                  className="rounded-2xl bg-midnight/90 border border-white/10 p-5 flex items-start gap-4"
                >
                  <span className="font-mono text-sm font-bold text-copper pt-0.5">{st.num}</span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ivory">{st.title}</h3>
                    <p className="text-sm text-ivory/75 mt-1">{st.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section J • Engineering Highlights
            </span>
            <h2 className="font-display text-3xl font-bold text-ivory mt-2 mb-6">
              More Than Just an Interface.
            </h2>

            <div className="rounded-3xl bg-slate/35 border border-copper/35 p-6 sm:p-7 space-y-4">
              {engineeringHighlights.map((hl) => (
                <div key={hl} className="flex items-start gap-3 text-sm text-ivory/85">
                  <Check className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION K — PROJECT REFLECTION */}
      <section className="section-padding bg-ivory text-midnight">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section K • Project Reflection
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight">
              Technology With a Human Purpose.
            </h2>
            <p className="text-base sm:text-lg text-slate leading-relaxed">
              Elderly Seva illustrates how role-separated interfaces, structured API contracts,
              voice assistance, and thoughtful visual design can come together to address an
              everyday human coordination challenge. Rather than focusing on flashy effects, the
              engineering centers on clarity, accessibility, and modular maintainability.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-padding bg-midnight text-ivory border-t border-white/10">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center rounded-3xl bg-gradient-to-br from-dark via-midnight to-slate/55 border border-copper/40 p-8 sm:p-12 shadow-dark-card">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory mb-5">
              Have an Idea Worth Building?
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 max-w-xl mx-auto mb-8">
              Whether you are planning a digital platform, a custom application or an intelligent
              software solution, let&apos;s turn your vision into something meaningful.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 shadow-copper transition-colors"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate/45 text-sand border border-white/15 hover:border-copper/60 font-semibold text-base transition-colors"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
