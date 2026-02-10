'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_ITEMS, LINKS } from '@/lib/constants'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const dropdownRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isMobileMenuOpen])

  const handleDropdownEnter = (label: string) => {
    if (dropdownRef.current) clearTimeout(dropdownRef.current)
    setActiveDropdown(label)
  }

  const handleDropdownLeave = () => {
    dropdownRef.current = setTimeout(() => setActiveDropdown(null), 150)
  }

  return (
    <>
      {/* Full-width header container */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-2' : 'py-4'}`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between">
            {/* Logo - Left side */}
            <Link href="/" className="flex items-center gap-2.5 group" aria-label="Home">
              <div className="relative w-10 h-10 transition-transform duration-300 group-hover:scale-110">
                <Image 
                  src="/images/logo.png" 
                  alt="UTD FinTech" 
                  fill 
                  className="object-contain" 
                  priority 
                />
              </div>
              <span className="font-semibold text-white hidden sm:block text-lg tracking-tight">FinTech UTD</span>
            </Link>

            {/* Nav Pill - Center */}
            <nav
              className={`hidden lg:flex relative px-2 py-2 rounded-full backdrop-blur-xl border transition-all duration-300 whitespace-nowrap ${
                isScrolled
                  ? 'bg-fintech-600/95 border-fintech-500/50 shadow-lg shadow-fintech-900/20'
                  : 'bg-white/70 border-slate-200/50'
              }`}
            >
              <div className="relative flex items-center">
                {NAV_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.dropdown && handleDropdownEnter(item.label)}
                    onMouseLeave={() => item.dropdown && handleDropdownLeave()}
                  >
                    <Link
                      href={item.href}
                      className={`relative px-3 py-1.5 text-[13px] transition-colors duration-200 flex items-center gap-1 font-medium ${
                        isScrolled 
                          ? 'text-white/90 hover:text-white' 
                          : 'text-slate-600 hover:text-fintech-600'
                      }`}
                    >
                      {item.label}
                      {item.dropdown && (
                        <svg
                          className={`w-3 h-3 transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      )}
                    </Link>

                    <AnimatePresence>
                      {item.dropdown && activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 py-2 min-w-[180px] rounded-xl bg-white border border-slate-200 shadow-xl"
                          onMouseEnter={() => handleDropdownEnter(item.label)}
                          onMouseLeave={handleDropdownLeave}
                        >
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="block px-4 py-2.5 text-sm text-slate-600 hover:text-fintech-600 hover:bg-fintech-50 transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </nav>

            {/* CTA + Mobile menu - Right side */}
            <div className="flex items-center gap-3">
              <Link
                href="/join"
                className="hidden lg:inline-flex px-5 py-2 text-sm font-medium text-fintech-600 bg-white rounded-full transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              >
                Join FinTech
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden relative w-10 h-10 flex items-center justify-center"
                aria-label="Toggle menu"
              >
                <motion.span animate={isMobileMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} className="absolute w-5 h-[2px] bg-white rounded-full" />
                <motion.span animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }} className="absolute w-5 h-[2px] bg-white rounded-full" />
                <motion.span animate={isMobileMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} className="absolute w-5 h-[2px] bg-white rounded-full" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="fixed top-20 left-4 right-4 z-50 rounded-2xl bg-white border border-slate-200 shadow-2xl"
            >
              <div className="p-6 space-y-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div key={item.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <Link href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block py-3 text-slate-700 hover:text-fintech-600 text-lg font-medium border-b border-slate-100">
                      {item.label}
                    </Link>
                    {item.dropdown && (
                      <div className="pl-4">
                        {item.dropdown.map((sub) => (
                          <Link key={sub.href} href={sub.href} onClick={() => setIsMobileMenuOpen(false)} className="block py-2 text-slate-500 hover:text-fintech-600 text-base">
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="pt-4">
                  <Link href="/join" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex px-6 py-3 font-medium text-white rounded-full" style={{ background: 'linear-gradient(135deg, #2F8F8B, #1F6F73)' }}>
                    Join FinTech
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
