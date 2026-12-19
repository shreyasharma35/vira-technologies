'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Technology', href: '/technology' },
  { name: 'AI Playground', href: '/ai-playground' },
  { name: 'Our Work', href: '/our-work' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark/90 backdrop-blur-xl border-b border-white/10 shadow-dark-card'
          : 'bg-dark/50 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="container flex items-center justify-between h-16 sm:h-20">
        {/* Brand Wordmark */}
        <Link href="/" className="flex items-center gap-3 group min-w-0">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-copper to-copper/80 flex items-center justify-center shadow-copper flex-shrink-0 group-hover:scale-105 transition-transform duration-200 border border-sand/30">
            <span className="font-display text-base sm:text-lg font-bold text-white tracking-tight">
              VT
            </span>
          </div>
          <div className="flex items-baseline gap-1.5 truncate">
            <span className="font-display text-lg sm:text-xl font-bold text-ivory tracking-tight">
              VIRA
            </span>
            <span className="font-display text-xs sm:text-sm font-semibold text-copper tracking-[0.18em] uppercase">
              Technologies
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-ivory/80 hover:text-sand transition-colors duration-200 relative py-1 group whitespace-nowrap"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-copper transition-all duration-200 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/#start-project"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-copper text-white hover:bg-copper/90 border border-sand/20 shadow-copper transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="lg:hidden p-2.5 rounded-xl bg-midnight/80 border border-white/10 text-ivory hover:border-copper/50 transition-colors"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-midnight/95 backdrop-blur-xl border-b border-white/10"
          >
            <nav aria-label="Mobile navigation" className="container py-5 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-ivory/85 hover:text-sand hover:bg-white/5 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10">
                <Link
                  href="/#start-project"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-copper text-white hover:bg-copper/90 transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
