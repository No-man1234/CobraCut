'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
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
      className={`fixed top-0 w-full z-50 backdrop-blur-[20px] border-b-[0.5px] border-on-surface/10 transition-all duration-300 ease-in-out ${
        scrolled || mobileMenuOpen ? 'shadow-md bg-surface text-on-surface' : 'bg-surface/60 text-on-surface'
      }`}
    >
      <div className="flex justify-between items-center max-w-max-width mx-auto px-6 md:px-12 h-24">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center py-2"
        >
          <Image
            src="/Logo-01-dark.png"
            alt="CobraCut Logo"
            width={300}
            height={250}
            className="h-16 md:h-20 w-auto object-contain"
            priority
          />
        </Link>

        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors duration-200 font-label-bold text-label-bold ${
                  isActive
                    ? 'text-primary font-bold'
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
          className="hidden md:inline-flex items-center justify-center bg-primary text-white px-6 py-3 rounded-lg font-label-bold text-label-bold hover:scale-[1.02] transition-transform duration-200 ease-in-out shadow-md"
        >
          Start a Project
        </Link>

        {/* Mobile Menu Button with Reliable SVG */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-on-surface p-2 focus:outline-none active:scale-95 transition-transform"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-7 h-7 text-on-surface" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7 text-on-surface" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full bg-surface border-t border-on-surface/10 px-6 py-8 flex flex-col gap-4 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-black tracking-tight text-on-surface hover:text-primary py-3 border-b border-on-surface/10 transition-colors block"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center bg-primary text-white px-6 py-4 rounded-xl font-label-bold text-sm uppercase tracking-wider text-center mt-4 shadow-lg hover:bg-primary/90 transition-all"
          >
            Start a Project
          </Link>
        </div>
      )}
    </nav>
  )
}
