'use client'

import { Component, type ReactNode, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { Cpu, Cloud, Code2, Layers, Workflow, Database } from 'lucide-react'
import { ARCHITECTURE_MODULES } from './DigitalArchitectureScene'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const DigitalArchitectureScene = dynamic(
  () => import('./DigitalArchitectureScene'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-sand/70">
        <div className="w-10 h-10 rounded-full border-2 border-copper/40 border-t-copper animate-spin" />
        <span className="text-xs tracking-widest uppercase">Initializing 3D Architecture</span>
      </div>
    ),
  }
)

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

const MODULE_ICONS: Record<string, typeof Cpu> = {
  ai: Cpu,
  software: Code2,
  cloud: Cloud,
  apps: Layers,
  automation: Workflow,
  data: Database,
}

function CSS3DFallback({
  activeId,
  onSelect,
}: {
  activeId: string | null
  onSelect: (id: string | null) => void
}) {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center p-6"
      style={{ perspective: '1100px' }}
    >
      <div
        className="relative w-full max-w-md aspect-square flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(12deg) rotateY(-10deg)' }}
      >
        {/* Layered Architectural Backplate */}
        <div
          className="absolute inset-8 rounded-2xl border border-copper/30 bg-slate/25 backdrop-blur-md shadow-dark-card"
          style={{ transform: 'translateZ(-40px)' }}
        />
        <div
          className="absolute inset-16 rounded-2xl border border-sand/20 bg-midnight/70"
          style={{ transform: 'translateZ(0px)' }}
        />

        {/* Central Core */}
        <div
          className="relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br from-copper to-slate border border-sand/40 shadow-copper flex items-center justify-center"
          style={{ transform: 'translateZ(36px)' }}
        >
          <span className="font-display text-2xl font-bold text-white">VT</span>
        </div>

        {/* Positioned CSS 3D Nodes */}
        <div className="absolute inset-4 grid grid-cols-2 gap-3 pointer-events-auto content-between">
          {ARCHITECTURE_MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.id] || Cpu
            const selected = activeId === mod.id
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelect(selected ? null : mod.id)}
                className={`p-3 rounded-xl border text-left transition-all duration-200 backdrop-blur-md ${
                  selected
                    ? 'bg-slate/90 border-copper shadow-copper'
                    : 'bg-midnight/85 border-white/10 hover:border-copper/50'
                }`}
                style={{ transform: 'translateZ(24px)' }}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-copper flex-shrink-0" />
                  <span className="text-xs font-semibold text-ivory truncate">{mod.label}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function DigitalArchitecture() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      setWebglSupported(Boolean(gl))
    } catch {
      setWebglSupported(false)
    }
  }, [])

  const activeModule =
    ARCHITECTURE_MODULES.find((m) => m.id === activeId) || ARCHITECTURE_MODULES[0]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.8, ease: 'easeOut' }}
      className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-midnight via-dark to-slate/40 shadow-dark-card"
    >
      {/* Subtle Architectural Backdrop Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_45%,rgba(180,119,82,0.18),transparent_62%)]" />
      <div className="absolute inset-0 pointer-events-none bg-grid-architectural opacity-50" />

      {/* Top Status Strip */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark/75 border border-white/10 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
          <span className="text-[11px] font-medium tracking-wider uppercase text-sand">
            {webglSupported === false ? '3D Architecture View' : 'Live WebGL 3D'}
          </span>
        </div>
        <span className="hidden sm:inline-block text-[11px] text-muted bg-dark/70 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
          Drag to orbit • Click module
        </span>
      </div>

      {/* 3D Canvas or Fallback */}
      <div className="relative z-10 w-full h-full">
        {webglSupported === null ? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-2 border-copper/40 border-t-copper animate-spin" />
          </div>
        ) : webglSupported ? (
          <WebGLErrorBoundary
            fallback={<CSS3DFallback activeId={activeId} onSelect={setActiveId} />}
          >
            <DigitalArchitectureScene
              activeId={activeId}
              onSelectModule={setActiveId}
              reducedMotion={reducedMotion}
            />
          </WebGLErrorBoundary>
        ) : (
          <CSS3DFallback activeId={activeId} onSelect={setActiveId} />
        )}
      </div>

      {/* Bottom Interactive Module Selector & Readout */}
      <div className="absolute bottom-3 left-3 right-3 z-20 rounded-2xl bg-dark/85 border border-white/10 backdrop-blur-xl p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-copper">
                {activeId ? 'Selected Module' : 'Ecosystem Core'}
              </span>
              <span className="text-xs text-muted">•</span>
              <span className="text-sm font-display font-bold text-ivory truncate">
                {activeModule.label}
              </span>
            </div>
            <p className="text-xs text-ivory/70 truncate mt-0.5">{activeModule.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ARCHITECTURE_MODULES.map((mod) => {
              const selected = activeId === mod.id
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(selected ? null : mod.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                    selected
                      ? 'bg-copper text-white shadow-copper'
                      : 'bg-midnight/90 text-sand/80 border border-white/10 hover:border-copper/50 hover:text-white'
                  }`}
                >
                  {mod.label.split(' ')[0]}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
