'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Users, Shield, Stethoscope, HeartHandshake, User } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const verifiedRoles = [
  {
    id: 'senior',
    label: 'Senior Citizen',
    route: '/senior-dashboard',
    icon: User,
    summary:
      'Primary user experience featuring medicines, health records, emergency SOS, doctor consultations, caregiver booking, nearby hospitals, and AI voice assistance.',
  },
  {
    id: 'family',
    label: 'Family Member',
    route: '/family-dashboard',
    icon: Users,
    summary:
      'Dedicated dashboard for monitoring linked senior health details, medicine adherence, reminders, and emergency notifications.',
  },
  {
    id: 'caregiver',
    label: 'Caregiver',
    route: '/caregiver-dashboard',
    icon: HeartHandshake,
    summary:
      'Role-specific workspace for viewing assigned care visits, visit details, and care task checklists.',
  },
  {
    id: 'doctor',
    label: 'Healthcare Professional',
    route: '/doctor-dashboard',
    icon: Stethoscope,
    summary:
      'Dedicated doctor dashboard route supporting consultation and healthcare workflow views.',
  },
  {
    id: 'admin',
    label: 'Administrator',
    route: '/admin-dashboard',
    icon: Shield,
    summary:
      'Administrative route guarded by role-based access (`UserRole.admin`) across the platform.',
  },
]

const challenges = [
  'Coordinating elderly care across seniors, families, and assigned caregivers.',
  'Connecting senior citizens with family members through clear, accessible interfaces.',
  'Supporting caregiver visit coordination and task tracking workflows.',
  'Organizing care-related information such as medicine schedules and health records.',
  'Making digital experiences easier to navigate for older adults.',
]

export default function CaseStudySections() {
  const reducedMotion = useReducedMotion()
  const [selectedRole, setSelectedRole] = useState(verifiedRoles[0].id)

  const currentRole = verifiedRoles.find((r) => r.id === selectedRole) || verifiedRoles[0]

  return (
    <>
      {/* SECTION A — PROJECT OVERVIEW */}
      <section id="overview" className="section-padding bg-light text-midnight scroll-mt-32">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                Section A • Project Overview
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight">
                A Digital Approach to Better Elderly Care.
              </h2>
              <p className="text-base sm:text-lg text-slate leading-relaxed">
                Elderly Seva brings multiple care participants into a single structured Flutter
                application. Rather than forcing seniors to navigate complex administrative menus,
                the application separates experiences by user role—delivering focused screens for
                senior citizens, family members, caregivers, doctors, and administrators.
              </p>
              <p className="text-base text-slate leading-relaxed">
                Accessibility and clarity drive the UI design: large touch targets, dedicated tab
                navigation, a circular Emergency SOS action, and structured medicine bottle visuals
                make day-to-day interactions approachable.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-border bg-white shadow-bold">
                <img
                  src="/images/elderly-seva/dadaji_profile.png"
                  alt="Senior profile artwork from the Elderly Seva repository"
                  className="w-full max-h-[380px] object-contain bg-ivory p-6"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B — THE CHALLENGE */}
      <section id="challenge" className="section-padding bg-midnight text-ivory scroll-mt-32">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section B • The Challenge
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory mt-2 mb-4">
              Understanding the Problem.
            </h2>
            <p className="text-base sm:text-lg text-ivory/75">
              These represent the core project objectives and design challenges addressed by the
              Elderly Seva application architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {challenges.map((item, idx) => (
              <motion.div
                key={item}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : idx * 0.06 }}
                className="rounded-2xl bg-dark/80 border border-white/10 p-6 flex flex-col justify-between"
              >
                <span className="font-mono text-sm font-bold text-copper mb-4 block">
                  0{idx + 1}
                </span>
                <p className="text-sm text-ivory/85 leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C — THE SOLUTION (VERIFIED 5-ROLE ECOSYSTEM) */}
      <section id="solution" className="section-padding bg-ivory text-midnight scroll-mt-32">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section C • The Solution
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mt-2 mb-4">
              Turning Requirements Into a Connected Platform.
            </h2>
            <p className="text-base sm:text-lg text-slate">
              Every role below is verified directly in <code className="font-mono text-copper text-sm">lib/main.dart</code> route guards inside the Elder-App repository.
            </p>
          </div>

          <div className="rounded-3xl bg-dark text-ivory p-6 sm:p-8 border border-slate/60 shadow-bold">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
              {verifiedRoles.map((role) => {
                const Icon = role.icon
                const active = selectedRole === role.id
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-4 rounded-2xl border text-left transition-all flex flex-col gap-2.5 ${
                      active
                        ? 'bg-copper text-white border-copper shadow-copper'
                        : 'bg-midnight/90 text-sand border-white/10 hover:border-copper/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <div>
                      <p className="font-display text-sm font-bold">{role.label}</p>
                      <p className={`text-[11px] font-mono mt-0.5 ${active ? 'text-white/85' : 'text-muted'}`}>
                        {role.route}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="rounded-2xl bg-midnight/90 border border-copper/35 p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-copper mb-2">
                <span>Role Route:</span>
                <span className="text-sand">{currentRole.route}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-ivory mb-2">
                {currentRole.label} Experience
              </h3>
              <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-3xl">
                {currentRole.summary}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
