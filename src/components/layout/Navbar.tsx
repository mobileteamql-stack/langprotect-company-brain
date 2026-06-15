'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Shield } from 'lucide-react'
import clsx from 'clsx'

const NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Stats', href: '#stats' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={clsx(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#040B14]/90 backdrop-blur-md border-b border-[#2DD4BF18]'
          : 'bg-transparent'
      )}
    >
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <Shield
              size={28}
              className="text-teal group-hover:drop-shadow-[0_0_8px_#2DD4BF] transition-all duration-300"
              strokeWidth={1.5}
            />
            <span className="absolute inset-0 rounded-full bg-teal/10 group-hover:bg-teal/20 transition-colors duration-300" />
          </div>
          <span className="font-display font-semibold text-lg tracking-tight">
            Lang<span className="text-teal">Protect</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-mist hover:text-snow transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="text-sm text-mist hover:text-snow transition-colors duration-200 font-medium"
          >
            Sign in
          </a>
          <a
            href="#contact"
            className="text-sm font-semibold px-5 py-2 rounded-lg bg-teal text-[#040B14] hover:bg-cyan transition-colors duration-200"
          >
            Get a Demo
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-mist hover:text-teal transition-colors"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#071A2B] border-t border-[#2DD4BF18] px-6 pb-6 pt-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-mist hover:text-teal transition-colors font-medium py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 text-sm font-semibold px-5 py-2.5 rounded-lg bg-teal text-[#040B14] text-center hover:bg-cyan transition-colors"
          >
            Get a Demo
          </a>
        </div>
      )}
    </header>
  )
}
