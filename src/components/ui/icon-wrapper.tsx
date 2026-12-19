'use client'

import { LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'

export function IconWrapper({ 
  icon: Icon, 
  title, 
  description,
  onClick 
}: { 
  icon: LucideIcon
  title: string
  description: string
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="w-full p-4 rounded-xl bg-white border border-border hover:border-copper/30 transition-all duration-200 shadow-soft hover:shadow-bold text-left"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-copper/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-copper" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-midnight">{title}</h4>
          <p className="text-xs text-slate mt-1">{description}</p>
        </div>
      </div>
    </button>
  )
}
