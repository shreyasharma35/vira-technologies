'use client'

import { Globe, Smartphone, Brain, MessageSquare, Workflow, Cloud, Activity } from 'lucide-react'
import type { ServiceDefinition } from '../../data/services'

export function getServiceIcon(iconName: ServiceDefinition['iconName']) {
  switch (iconName) {
    case 'globe':
      return Globe
    case 'smartphone':
      return Smartphone
    case 'brain':
      return Brain
    case 'message':
      return MessageSquare
    case 'workflow':
      return Workflow
    case 'cloud':
      return Cloud
    case 'activity':
      return Activity
  }
}

export function ServiceMotif({ iconName }: { iconName: ServiceDefinition['iconName'] }) {
  return (
    <svg
      viewBox="0 0 280 76"
      className="w-full h-20 opacity-85"
      fill="none"
      aria-hidden="true"
    >
      {iconName === 'globe' && (
        <>
          <rect x="14" y="12" width="120" height="52" rx="8" stroke="#E5D5C3" strokeOpacity="0.4" strokeWidth="1.5" />
          <rect x="150" y="12" width="116" height="22" rx="6" stroke="#B47752" strokeOpacity="0.7" strokeWidth="1.5" />
          <rect x="150" y="42" width="116" height="22" rx="6" stroke="#E5D5C3" strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx="30" cy="24" r="3" fill="#B47752" />
          <circle cx="42" cy="24" r="3" fill="#E5D5C3" fillOpacity="0.6" />
        </>
      )}
      {iconName === 'smartphone' && (
        <>
          <rect x="64" y="8" width="44" height="60" rx="8" stroke="#B47752" strokeWidth="1.5" />
          <rect x="122" y="14" width="40" height="50" rx="7" stroke="#E5D5C3" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="176" y="18" width="40" height="42" rx="7" stroke="#B47752" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1="78" y1="58" x2="94" y2="58" stroke="#E5D5C3" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {iconName === 'brain' && (
        <>
          <circle cx="68" cy="38" r="14" stroke="#E5D5C3" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="140" cy="38" r="18" stroke="#B47752" strokeWidth="1.8" />
          <circle cx="212" cy="38" r="14" stroke="#E5D5C3" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="82" y1="38" x2="122" y2="38" stroke="#B47752" strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="158" y1="38" x2="198" y2="38" stroke="#B47752" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="140" cy="38" r="5" fill="#B47752" />
        </>
      )}
      {iconName === 'message' && (
        <>
          <rect x="24" y="12" width="128" height="24" rx="10" stroke="#E5D5C3" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="118" y="42" width="138" height="24" rx="10" stroke="#B47752" strokeWidth="1.5" />
          <circle cx="44" cy="24" r="3" fill="#B47752" />
          <circle cx="56" cy="24" r="3" fill="#E5D5C3" fillOpacity="0.6" />
          <circle cx="68" cy="24" r="3" fill="#B47752" fillOpacity="0.5" />
        </>
      )}
      {iconName === 'workflow' && (
        <>
          <rect x="20" y="24" width="44" height="28" rx="6" stroke="#E5D5C3" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="118" y="18" width="44" height="40" rx="6" stroke="#B47752" strokeWidth="1.6" />
          <rect x="216" y="24" width="44" height="28" rx="6" stroke="#E5D5C3" strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M64 38 H118 M162 38 H216" stroke="#B47752" strokeWidth="1.5" strokeDasharray="4 4" />
        </>
      )}
      {iconName === 'cloud' && (
        <>
          <polygon points="140,10 218,30 140,50 62,30" stroke="#B47752" strokeWidth="1.5" />
          <polygon points="140,26 218,46 140,66 62,46" stroke="#E5D5C3" strokeOpacity="0.4" strokeWidth="1.5" />
          <circle cx="140" cy="30" r="4" fill="#B47752" />
        </>
      )}
      {iconName === 'activity' && (
        <>
          <path
            d="M16 44 H76 L96 18 L118 58 L142 26 L162 44 H264"
            stroke="#B47752"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="142" cy="26" r="4.5" fill="#E5D5C3" />
        </>
      )}
    </svg>
  )
}
