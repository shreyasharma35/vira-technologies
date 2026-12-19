'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, CheckCircle2 } from 'lucide-react'

const verifiedModules = [
  {
    title: 'Registration, Login & Role Guards',
    file: 'lib/features/auth/login_screen.dart',
    purpose: 'Authenticates users and directs them to role-protected routes across all five roles.',
    workflow: 'Welcome → Sign In / Register → Role Check → Protected Dashboard',
  },
  {
    title: 'Face Biometric Screen',
    file: 'lib/features/auth/face_biometric_screen.dart',
    purpose: 'Camera-assisted biometric authentication interface with web, mobile, and stub helpers.',
    workflow: 'Open Biometric Flow → Camera Helper → Verification State',
  },
  {
    title: 'Role-Based Dashboards',
    file: 'lib/features/{senior,family,caregiver,doctor,admin}/',
    purpose: 'Dedicated dashboard workspaces tailored to seniors, families, caregivers, doctors, and admins.',
    workflow: 'Login → Role Route Guard → Role-Specific Tabs & Actions',
  },
  {
    title: 'Medicine Reminders & Adherence',
    file: 'lib/features/senior/medicines/medicines_screen.dart',
    purpose: 'Displays medicine bottles, refill request dialogs, and adherence logging via `HealthApiService`.',
    workflow: 'Fetch Medicines → Select Bottle → Mark Taken / Refill → Reload History',
  },
  {
    title: 'Health Records',
    file: 'lib/features/senior/health_records/health_records_screen.dart',
    purpose: 'Organizes vitals and health record views accessible to seniors, families, and admins.',
    workflow: 'Open Records → Fetch via REST Endpoint → Display Typed Views',
  },
  {
    title: 'Caregiver Discovery & Booking',
    file: 'lib/features/senior/caregiver_booking/book_caregiver_screen.dart',
    purpose: 'Allows seniors or family members to review caregiver options and initiate bookings.',
    workflow: 'Browse Caregivers → Select Care Type & Date → Submit Request',
  },
  {
    title: 'Emergency SOS & Fall Detection',
    file: 'lib/features/emergency/emergency_sos_screen.dart',
    purpose: 'Quick-access SOS trigger with GPS location coordinates (`geolocator`) and sensor-based fall detection overlay.',
    workflow: 'Trigger SOS / Fall Alert → Capture Coordinates → POST Emergency Endpoint',
  },
  {
    title: 'Doctor Consultations & Nearby Hospitals',
    file: 'lib/features/senior/doctor/doctor_consultation_screen.dart',
    purpose: 'Consultation interface paired with a location-based nearby hospitals discovery screen.',
    workflow: 'Open Consultation / Hospitals → Location Discovery → External Action Helper',
  },
  {
    title: 'AI Voice Assistant',
    file: 'lib/features/senior/assistant/ai_assistant_screen.dart',
    purpose: 'Voice-assisted screen integrating `speech_to_text`, `flutter_tts`, and voice navigation helpers.',
    workflow: 'Voice Input → Speech Recognition → Response & Text-to-Speech Output',
  },
]

const repoAssets = [
  {
    src: '/images/elderly-seva/elderly_seva_welcome.png',
    title: 'Welcome Screen Artwork',
    caption: 'Official asset (`assets/images/elderly_seva_welcome.png`) from the Elder-App repository.',
  },
  {
    src: '/images/elderly-seva/family_illustration.png',
    title: 'Family Connectivity Visual',
    caption: 'Official asset (`assets/images/family_illustration.png`) supporting the family coordination module.',
  },
  {
    src: '/images/elderly-seva/medicine_illustration.png',
    title: 'Medicine Module Artwork',
    caption: 'Official asset (`assets/images/medicine_illustration.png`) used alongside medicine reminder flows.',
  },
  {
    src: '/images/elderly-seva/doctor_illustration.png',
    title: 'Doctor Consultation Artwork',
    caption: 'Official asset (`assets/images/doctor_illustration.png`) supporting doctor consultation views.',
  },
  {
    src: '/images/elderly-seva/dadaji_profile.png',
    title: 'Senior Profile Artwork',
    caption: 'Official asset (`assets/images/dadaji_profile.png`) representing senior citizen profile views.',
  },
]

export default function ModulesAndGallery() {
  const [zoomAsset, setZoomAsset] = useState<(typeof repoAssets)[number] | null>(null)

  return (
    <>
      {/* SECTION D — VERIFIED FEATURES & MODULES */}
      <section id="features" className="section-padding bg-light text-midnight scroll-mt-32">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section D • Verified Application Modules
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mt-2 mb-4">
              Designed Around Real Care Needs.
            </h2>
            <p className="text-base sm:text-lg text-slate">
              Every module listed below corresponds to real source files verified inside the{' '}
              <code className="font-mono text-copper text-sm">Elder-App/lib/features/</code> directory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verifiedModules.map((mod) => (
              <div
                key={mod.title}
                className="rounded-2xl bg-white border border-border p-6 shadow-soft flex flex-col justify-between hover:border-copper/60 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-copper mb-3">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span className="text-[11px] font-mono truncate">{mod.file}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-midnight mb-2">{mod.title}</h3>
                  <p className="text-sm text-slate leading-relaxed mb-4">{mod.purpose}</p>
                </div>

                <div className="pt-3 border-t border-border/70">
                  <p className="text-[11px] uppercase tracking-wider text-copper font-semibold mb-1">
                    Verified Flow
                  </p>
                  <p className="text-xs text-midnight/85 font-medium">{mod.workflow}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION E — REPOSITORY ASSET GALLERY WITH LIGHTBOX */}
      <section id="gallery" className="section-padding bg-dark text-ivory scroll-mt-32">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
              Section E • Repository Asset Gallery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory mt-2 mb-4">
              Verified Visual Assets from Elder-App.
            </h2>
            <p className="text-base text-ivory/75 leading-relaxed">
              The inspected repository contains these official application image assets rather than
              live device screenshots. Click any visual below to inspect it at full size.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {repoAssets.map((asset, idx) => (
              <button
                key={asset.src}
                type="button"
                onClick={() => setZoomAsset(asset)}
                className={`group text-left rounded-2xl overflow-hidden bg-midnight border border-white/10 hover:border-copper/60 transition-all shadow-dark-card ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="relative bg-ivory/95 overflow-hidden">
                  <img
                    src={asset.src}
                    alt={asset.title}
                    className={`w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
                      idx === 0 ? 'h-72 sm:h-80' : 'h-60'
                    }`}
                  />
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-dark/80 border border-white/20 text-sand flex items-center justify-center opacity-85 group-hover:opacity-100">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-ivory">{asset.title}</h3>
                  <p className="text-xs text-ivory/70 mt-1">{asset.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {zoomAsset && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomAsset(null)}
              className="fixed inset-0 z-50 bg-dark/92 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
              role="dialog"
              aria-modal="true"
              aria-label={zoomAsset.title}
            >
              <motion.div
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full rounded-3xl bg-midnight border border-white/15 overflow-hidden shadow-dark-card"
              >
                <button
                  type="button"
                  onClick={() => setZoomAsset(null)}
                  aria-label="Close image preview"
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-dark/85 border border-white/20 text-ivory hover:border-copper flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="bg-ivory p-4 sm:p-6 flex items-center justify-center">
                  <img
                    src={zoomAsset.src}
                    alt={zoomAsset.title}
                    className="max-h-[70vh] w-auto object-contain"
                  />
                </div>
                <div className="p-5 border-t border-white/10">
                  <h3 className="font-display text-lg font-bold text-ivory">{zoomAsset.title}</h3>
                  <p className="text-xs sm:text-sm text-ivory/75 mt-1">{zoomAsset.caption}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  )
}
