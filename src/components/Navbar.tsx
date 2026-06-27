'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Work', href: '/work' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 w-full z-50 backdrop-blur-[20px] border-b-[0.5px] border-on-surface/10 transition-all duration-500 ease-in-out ${
        scrolled ? 'shadow-sm bg-surface/80' : 'bg-surface/40'
      }`}
    >
      <div className="flex justify-between items-center max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop h-20">
        <Link
          href="/"
          className="font-display-xl-mobile text-[24px] font-black text-primary uppercase tracking-tighter"
        >
          CobraCut
        </Link>

        <div className="hidden md:flex space-x-gutter">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors duration-200 font-label-bold text-label-bold ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface/80 hover:text-primary'
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </div>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center justify-center bg-primary-container text-white px-6 py-3 rounded-lg font-label-bold text-label-bold hover:scale-[1.02] transition-transform duration-200 ease-in-out"
        >
          Start a Project
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-on-surface p-2"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-on-surface/10 px-margin-mobile py-6 flex flex-col gap-4 shadow-lg animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-label-bold text-on-surface hover:text-primary py-2"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center justify-center bg-primary-container text-white px-6 py-3 rounded-lg font-label-bold text-label-bold text-center mt-2"
          >
            Start a Project
          </Link>
        </div>
      )}
    </nav>
  )
}
