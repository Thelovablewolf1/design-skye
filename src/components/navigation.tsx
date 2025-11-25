'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Inspiration', href: '/inspiration' },
  { name: 'Journal', href: '/journal' },
  { name: 'Contact', href: '/contact' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-beige-100/95 backdrop-blur-md py-4 shadow-sm border-b border-beige-300' 
          : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-3 group"
            aria-label="Skye Hundermark Design Home"
          >
            <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
              <span className="text-black font-bold text-sm">SH</span>
            </div>
            <span className="font-serif text-xl font-semibold text-black">
              Skye Hundermark
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative text-sm font-medium transition-colors duration-300 ${
                  pathname === item.href 
                    ? 'text-gold-600' 
                    : 'text-black hover:text-gold-500'
                }`}
              >
                {item.name}
                {pathname === item.href && (
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gold-500"
                    layoutId="active-nav"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <motion.div
                className="h-0.5 bg-black"
                animate={{ rotate: isMobileOpen ? 45 : 0, y: isMobileOpen ? 6 : 0 }}
              />
              <motion.div
                className="h-0.5 bg-black"
                animate={{ opacity: isMobileOpen ? 0 : 1 }}
              />
              <motion.div
                className="h-0.5 bg-black"
                animate={{ rotate: isMobileOpen ? -45 : 0, y: isMobileOpen ? -6 : 0 }}
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              className="lg:hidden absolute top-full left-0 right-0 bg-beige-100 border-b border-beige-300"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col gap-2">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`py-3 px-4 text-lg font-medium rounded-lg transition-colors ${
                        pathname === item.href 
                          ? 'bg-gold-500 text-black' 
                          : 'text-black hover:bg-beige-200'
                      }`}
                      onClick={() => setIsMobileOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}