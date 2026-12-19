'use client'

import Link from 'next/link'
import { ArrowDown, ArrowRight, HeartHandshake } from 'lucide-react'

const indexItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'solution', label: 'Ecosystem' },
  { id: 'features', label: 'Features' },
  { id: 'gallery', label: 'Assets' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'stack', label: 'Tech Stack' },
]

export default function FeaturedShowcase() {
  return (
    <>
      <section id="featured-project" className="section-padding bg-ivory text-midnight scroll-mt-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sand/70 border border-border">
                <HeartHandshake className="w-4 h-4 text-copper" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate">
                  Healthcare Technology | Elderly Care Platform
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight">
                Elderly Seva
              </h2>

              <p className="text-base sm:text-lg text-slate leading-relaxed">
                Elderly Seva is a digital elderly-care platform designed to connect senior citizens
                with their families, caregivers and healthcare-related services. The project focuses
                on making care-related experiences more accessible through thoughtfully designed
                digital technology.
              </p>

              <p className="text-xs text-slate/80 bg-light border border-border rounded-xl px-4 py-3 leading-relaxed">
                Presented accurately as a software development project showcased by Vira
                Technologies, inspected from the <code className="font-mono text-copper">Elder-App</code> Flutter repository. No unverified user counts, revenue, or deployment claims are included.
              </p>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-copper mb-3">
                  Identified Architecture Stack
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {['Flutter Web', 'Dart', 'REST APIs', 'FastAPI*', 'PostgreSQL*'].map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-border text-sm font-medium text-midnight"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-slate/75 mt-2">
                  *Backend API endpoints for FastAPI are referenced directly in the Flutter client code; backend source files live outside the inspected repository.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-copper text-white font-semibold text-sm hover:bg-copper/90 shadow-copper transition-colors"
                >
                  <span>Explore Case Study</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-border text-midnight font-semibold text-sm hover:border-copper transition-colors"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-border bg-white shadow-bold">
                <img
                  src="/images/elderly-seva/family_illustration.png"
                  alt="Elderly Seva family connection artwork from the Elder-App repository"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Case Study Section Index */}
      <nav
        aria-label="Case study sections"
        className="sticky top-16 sm:top-20 z-30 bg-midnight/95 backdrop-blur-md border-y border-white/10"
      >
        <div className="container py-3 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-copper whitespace-nowrap mr-2">
            Case Study:
          </span>
          {indexItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-dark/80 text-sand border border-white/10 hover:border-copper hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  )
}
