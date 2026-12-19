'use client'

import Link from 'next/link'

const navSections = {
  Company: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Our Work', href: '/our-work' },
    { label: 'Process', href: '/#process' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'All Services', href: '/services' },
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'Mobile App Development', href: '/services/mobile-app-development' },
    { label: 'AI & Chatbots', href: '/services/ai-development' },
    { label: 'AI Playground', href: '/ai-playground' },
    { label: 'Cloud & Monitoring', href: '/services/cloud-infrastructure' },
  ],
  Solutions: [
    { label: 'Healthcare', href: '/solutions#healthcare' },
    { label: 'Education', href: '/solutions#education' },
    { label: 'Retail & E-commerce', href: '/solutions#retail' },
    { label: 'Finance & Operations', href: '/solutions#finance' },
    { label: 'Startups & Growth', href: '/solutions#startups' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-dark text-ivory border-t border-white/10">
      <div className="container py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-copper flex items-center justify-center shadow-copper">
                <span className="font-display text-lg font-bold text-white">VT</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-xl font-bold text-ivory">VIRA</span>
                <span className="font-display text-xs font-semibold text-copper tracking-[0.18em] uppercase">
                  Technologies
                </span>
              </div>
            </Link>

            <p className="text-sm text-ivory/70 max-w-sm leading-relaxed">
              Engineering a smarter digital future through custom software development, intelligent
              automation, AI integration, and resilient cloud infrastructure.
            </p>

            <p className="text-xs text-muted">
              <a href="mailto:viratechnologies2026@gmail.com" className="hover:text-sand transition-colors">
                viratechnologies2026@gmail.com
              </a>{' '}
              •{' '}
              <a href="tel:+918851003818" className="hover:text-sand transition-colors">
                +91 88510 03818
              </a>{' '}
              •{' '}
              <a href="tel:+919899460001" className="hover:text-sand transition-colors">
                +91 9899460001
              </a>
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(navSections).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-copper mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-ivory/75 hover:text-sand transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} Vira Technologies. All rights reserved.</p>
          <p>Midnight &amp; Copper Architecture • Built with Next.js &amp; Three.js</p>
        </div>
      </div>
    </footer>
  )
}
