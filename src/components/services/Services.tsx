'use client'

import { useState, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Globe,
  Smartphone,
  Code2,
  Brain,
  MessageSquare,
  Workflow,
  Cloud,
  Activity,
  ArrowUpRight,
} from 'lucide-react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const services = [
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'High-performance websites combining refined architectural design, responsive engineering, and search-ready structure.',
    icon: Globe,
    tag: 'Web Platforms',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Intuitive iOS, Android, and cross-platform mobile applications engineered for reliability and smooth daily use.',
    icon: Smartphone,
    tag: 'iOS & Android',
  },
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    description:
      'Tailored business systems, portals, and APIs built around your exact operational workflows and security standards.',
    icon: Code2,
    tag: 'Bespoke Systems',
  },
  {
    id: 'ai-development',
    title: 'AI Development and Integration',
    description:
      'Practical AI capabilities, intelligent search, and decision-support models integrated directly into your product stack.',
    icon: Brain,
    tag: 'Applied AI',
  },
  {
    id: 'chatbot-development',
    title: 'Chatbot Development',
    description:
      'Context-aware conversational assistants that streamline customer support, onboarding, and internal knowledge access.',
    icon: MessageSquare,
    tag: 'Conversational UI',
  },
  {
    id: 'business-process-automation',
    title: 'Business Process Automation',
    description:
      'Connected workflows that eliminate repetitive manual handoffs, reduce human error, and accelerate operations.',
    icon: Workflow,
    tag: 'Orchestration',
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud and Infrastructure Management',
    description:
      'Resilient cloud architectures, automated CI/CD pipelines, and secure deployments built for dependable growth.',
    icon: Cloud,
    tag: 'Cloud Ops',
  },
  {
    id: 'server-monitoring',
    title: 'Server Monitoring and Technical Support',
    description:
      'Continuous uptime visibility, proactive diagnostics, and responsive engineering support to keep systems healthy.',
    icon: Activity,
    tag: 'Reliability',
  },
]

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 })
  const reducedMotion = useReducedMotion()

  return (
    <section id="services" className="section-padding bg-light text-midnight relative overflow-hidden">
      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sand/70 border border-border mb-5">
            <Code2 className="w-4 h-4 text-copper" />
            <span className="text-slate font-semibold text-xs uppercase tracking-wider">
              Our Expertise
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-midnight mb-5">
            Our expertise. Your possibilities.
          </h2>

          <p className="text-base sm:text-lg text-slate leading-relaxed">
            End-to-end engineering capabilities spanning modern web and mobile platforms, custom
            software, applied AI, automation, and managed cloud operations.
          </p>
        </motion.div>

        {/* Services 8-Card Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              inView={inView}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  index,
  inView,
  reducedMotion,
}: {
  service: (typeof services)[number]
  index: number
  inView: boolean
  reducedMotion: boolean
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const Icon = service.icon

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      rotateX: Number((-y * 7).toFixed(2)),
      rotateY: Number((x * 7).toFixed(2)),
    })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: reducedMotion ? 0 : 0.5,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: 'easeOut',
      }}
      style={{ perspective: '1000px' }}
      className="h-full"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="group relative h-full flex flex-col justify-between rounded-2xl p-6 bg-white border border-border/90 hover:border-copper/60 hover:bg-midnight hover:text-ivory transition-all duration-300 shadow-soft hover:shadow-dark-card"
      >
        {/* Top Accent Line */}
        <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-copper/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div>
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="w-12 h-12 rounded-xl bg-midnight text-copper group-hover:bg-copper group-hover:text-white flex items-center justify-center transition-colors duration-300 shadow-soft">
              <Icon className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-ivory text-slate border border-border group-hover:bg-slate/60 group-hover:text-sand group-hover:border-white/10 transition-colors">
              {service.tag}
            </span>
          </div>

          <h3 className="font-display text-lg font-bold text-midnight group-hover:text-ivory mb-3 transition-colors">
            {service.title}
          </h3>

          <p className="text-sm text-slate group-hover:text-ivory/75 leading-relaxed transition-colors">
            {service.description}
          </p>
        </div>

        <div className="pt-5 mt-6 border-t border-border/60 group-hover:border-white/10 flex items-center justify-between">
          <a
            href="#start-project"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-copper group-hover:text-sand transition-colors"
          >
            <span>Discuss Scope</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.div>
  )
}
