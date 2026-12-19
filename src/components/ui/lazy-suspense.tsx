'use client'

import { Suspense, ReactNode } from 'react'
import { motion } from 'framer-motion'

export function LazySuspense({ children, fallback }: { 
  children: ReactNode
  fallback?: ReactNode
}) {
  return (
    <Suspense fallback={
      fallback || (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center min-h-[400px]"
        >
          <div className="w-12 h-12 border-2 border-copper border-t-transparent rounded-full animate-spin" />
        </motion.div>
      )
    }>
      {children}
    </Suspense>
  )
}
