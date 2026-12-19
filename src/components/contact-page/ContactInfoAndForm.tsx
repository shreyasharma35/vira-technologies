'use client'

import { useState, type FormEvent } from 'react'
import { Mail, Phone, Send, AlertCircle, Info } from 'lucide-react'

const SERVICE_OPTIONS = [
  'Website Development',
  'Mobile App Development',
  'Custom Software Development',
  'AI Development & Integration',
  'Chatbot Development',
  'Business Automation',
  'Cloud Infrastructure',
  'Server Monitoring',
  'Other',
]

const BUDGET_OPTIONS = [
  'Not decided yet',
  'Under ₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  '₹1,00,000–₹5,00,000',
  'Above ₹5,00,000',
]

interface FormErrors {
  fullName?: string
  workEmail?: string
  description?: string
  agreed?: string
}

export default function ContactInfoAndForm() {
  const [fullName, setFullName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [service, setService] = useState(SERVICE_OPTIONS[0])
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0])
  const [description, setDescription] = useState('')
  const [agreed, setAgreed] = useState(false)

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedNotice, setSubmittedNotice] = useState(false)

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    const emailTrimmed = workEmail.trim()
    if (!emailTrimmed) {
      nextErrors.workEmail = 'Please enter your work email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.workEmail = 'Please enter a valid email address.'
    }
    if (!description.trim() || description.trim().length < 15) {
      nextErrors.description = 'Please describe your project requirements (at least 15 characters).'
    }
    if (!agreed) {
      nextErrors.agreed = 'Please confirm that you agree to be contacted regarding your enquiry.'
    }
    return nextErrors
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    setSubmittedNotice(true)
    setTimeout(() => {
      setIsSubmitting(false)
    }, 400)
  }

  return (
    <section className="section-padding bg-ivory text-midnight">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Official Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                Official Contact Information
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight mt-2 mb-3">
                Reach Vira Technologies Directly
              </h2>
              <p className="text-sm sm:text-base text-slate leading-relaxed">
                Prefer email or a phone call? Connect with us using our official contact details
                below.
              </p>
            </div>

            <div className="rounded-3xl bg-midnight text-ivory p-6 sm:p-7 border border-slate/60 shadow-bold space-y-5">
              <a
                href="mailto:viratechnologies2026@gmail.com"
                className="group flex items-start gap-4 p-4 rounded-2xl bg-dark/80 border border-white/10 hover:border-copper transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-copper/20 border border-copper/45 flex items-center justify-center text-copper flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-copper">
                    Official Email
                  </p>
                  <p className="text-sm sm:text-base font-bold text-ivory group-hover:text-sand break-all mt-0.5">
                    viratechnologies2026@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+918851003818"
                className="group flex items-start gap-4 p-4 rounded-2xl bg-dark/80 border border-white/10 hover:border-copper transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-slate/70 border border-white/10 flex items-center justify-center text-copper flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-copper">
                    Phone Number 1
                  </p>
                  <p className="text-base font-bold text-ivory group-hover:text-sand mt-0.5">
                    +91 88510 03818
                  </p>
                </div>
              </a>

              <a
                href="tel:+919899460001"
                className="group flex items-start gap-4 p-4 rounded-2xl bg-dark/80 border border-white/10 hover:border-copper transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-slate/70 border border-white/10 flex items-center justify-center text-copper flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-copper">
                    Phone Number 2
                  </p>
                  <p className="text-base font-bold text-ivory group-hover:text-sand mt-0.5">
                    +91 9899460001
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Project Enquiry Form */}
          <div
            id="enquiry-form"
            className="lg:col-span-7 rounded-3xl bg-white border border-border p-6 sm:p-8 lg:p-10 shadow-bold scroll-mt-28"
          >
            <div className="mb-7">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-midnight mb-2">
                Tell Us About Your Project.
              </h2>
              <p className="text-sm sm:text-base text-slate">
                Share a few details about your requirements. We&apos;ll use them to understand your
                goals and explore the right solution.
              </p>
            </div>

            {submittedNotice && (
              <div
                role="status"
                className="mb-6 rounded-2xl bg-ivory border border-copper/50 p-5 space-y-2"
              >
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-copper flex-shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-bold text-midnight">
                      Validation Passed — Backend Email Configuration Required
                    </h3>
                    <p className="text-sm text-slate leading-relaxed">
                      Your form entries were validated, but automated server-side email delivery to{' '}
                      <strong className="text-midnight">viratechnologies2026@gmail.com</strong> is
                      not yet configured on the backend. Nothing has been transmitted automatically.
                    </p>
                    <p className="text-sm text-slate">
                      To send your enquiry right now, click{' '}
                      <a
                        href={`mailto:viratechnologies2026@gmail.com?subject=${encodeURIComponent(
                          `Project Enquiry: ${service} (${fullName})`
                        )}&body=${encodeURIComponent(
                          `Name: ${fullName}\nEmail: ${workEmail}\nPhone: ${phone || 'Not provided'}\nCompany: ${company || 'Not provided'}\nService: ${service}\nBudget: ${budget}\n\nProject Details:\n${description}`
                        )}`}
                        className="font-semibold text-copper underline hover:text-midnight"
                      >
                        open in your email app
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-midnight mb-1.5">
                    Full Name <span className="text-copper" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-4 py-3 rounded-xl bg-light border border-border text-sm text-midnight placeholder:text-muted focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="workEmail" className="block text-xs font-semibold text-midnight mb-1.5">
                    Work Email <span className="text-copper" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="workEmail"
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.workEmail)}
                    className="w-full px-4 py-3 rounded-xl bg-light border border-border text-sm text-midnight placeholder:text-muted focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  />
                  {errors.workEmail && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.workEmail}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-midnight mb-1.5">
                    Phone Number <span className="text-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-light border border-border text-sm text-midnight placeholder:text-muted focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-semibold text-midnight mb-1.5">
                    Company / Organization <span className="text-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization name"
                    className="w-full px-4 py-3 rounded-xl bg-light border border-border text-sm text-midnight placeholder:text-muted focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-midnight mb-1.5">
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-light border border-border text-sm text-midnight focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-semibold text-midnight mb-1.5">
                    Project Budget <span className="text-muted font-normal">(optional)</span>
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-light border border-border text-sm text-midnight focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-xs font-semibold text-midnight mb-1.5">
                  Project Description <span className="text-copper" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your project goals, features, or challenges..."
                  aria-invalid={Boolean(errors.description)}
                  className="w-full px-4 py-3 rounded-xl bg-light border border-border text-sm text-midnight placeholder:text-muted focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20 resize-y"
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.description}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#B47752] rounded"
                  />
                  <span className="text-sm text-slate">
                    I agree to be contacted regarding my enquiry.{' '}
                    <span className="text-copper" aria-hidden="true">*</span>
                  </span>
                </label>
                {errors.agreed && (
                  <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.agreed}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-copper text-white font-semibold text-base hover:bg-copper/90 disabled:opacity-60 disabled:cursor-not-allowed shadow-copper transition-all"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Validating...' : 'Send Project Enquiry'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
