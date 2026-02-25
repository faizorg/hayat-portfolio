'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import Logo2 from './Logo2'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isMobile, setIsMobile] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const rafId = useRef<number | null>(null)
  const ticking = useRef(false)

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  // Memoize nav items to prevent recreation on every render
  const navItems = useMemo(() => [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ], [])

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Throttled scroll handler with RAF
  const updateScrollState = useCallback(() => {
    setIsScrolled(window.scrollY > 50)
    ticking.current = false
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        ticking.current = true
        rafId.current = requestAnimationFrame(updateScrollState)
      }
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
    }
  }, [updateScrollState])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = `${scrollbarWidth}px`
    } else {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
    }
  }, [isMobileMenuOpen])

  // Keyboard support - Close menu with Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu()
      }
    }
    
    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [isMobileMenuOpen, closeMobileMenu])

  // Track active section with Intersection Observer - Optimized to prevent rapid changes
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    }

    let timeoutId: NodeJS.Timeout

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Debounce to prevent rapid section changes during scroll
          clearTimeout(timeoutId)
          timeoutId = setTimeout(() => {
            setActiveSection(entry.target.id)
          }, 100)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // Observe all sections
    navItems.forEach(item => {
      const sectionId = item.href.substring(1)
      const section = document.getElementById(sectionId)
      if (section) {
        observer.observe(section)
      }
    })

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [navItems])

  return (
    <>
      <motion.nav
        initial={prefersReducedMotion ? { y: 0 } : { y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled 
            ? 'glass-ultra py-3 shadow-premium backdrop-blur-xl' 
            : 'py-5 bg-gradient-to-b from-darker/80 via-darker/40 to-transparent'
        }`}
        style={{ 
          willChange: isScrolled ? 'auto' : 'transform',
          borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo with Premium Animation */}
          <motion.div 
            className="relative z-[110]"
            whileHover={!isMobile && !prefersReducedMotion ? { scale: 1.05 } : undefined}
            whileTap={{ scale: 0.95 }}
          >
            <Logo2 variant="icon" size="md" animated={!prefersReducedMotion} />
          </motion.div>

          {/* Desktop Menu - Premium Design */}
          <motion.div 
            className="hidden md:flex items-center gap-1 bg-dark-900/30 rounded-2xl px-3 py-2 border border-white/5"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href.substring(1)
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isActive 
                      ? 'text-white' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                  whileHover={!prefersReducedMotion ? { scale: 1.05 } : undefined}
                  whileTap={{ scale: 0.95 }}
                  aria-current={isActive ? 'page' : undefined}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                >
                  <span className="relative z-10">{item.name}</span>
                  
                  {/* Active indicator with premium glow */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 border border-primary/30"
                      layoutId="activeNavSection"
                      transition={{ 
                        type: 'spring', 
                        stiffness: 400, 
                        damping: 30,
                        duration: 0.4
                      }}
                      style={{ 
                        willChange: 'transform',
                        boxShadow: '0 0 20px rgba(14, 165, 233, 0.3), inset 0 0 10px rgba(14, 165, 233, 0.1)'
                      }}
                    />
                  )}
                  
                  {/* Hover effect */}
                  {!isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-xl bg-white/5 opacity-0 hover:opacity-100 transition-opacity"
                    />
                  )}
                </motion.a>
              )
            })}
          </motion.div>

          {/* Mobile Menu Button - Premium Style */}
          <motion.button
            className="md:hidden text-2xl z-[110] relative p-3 glass-ultra rounded-xl hover:glow transition-all duration-300"
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              initial={false}
              animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {isMobileMenuOpen ? (
                <HiX className="text-primary" />
              ) : (
                <HiMenu className="text-gray-300" />
              )}
            </motion.div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay & Sidebar - Premium Design */}
      <AnimatePresence mode="wait">
        {isMobileMenuOpen && (
          <>
            {/* Backdrop with Blur Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[90] md:hidden"
              onClick={closeMobileMenu}
              style={{ willChange: 'opacity' }}
              aria-hidden="true"
            />
            
            {/* Premium Mobile Menu Sidebar */}
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ 
                duration: 0.3, 
                ease: [0.4, 0, 0.2, 1],
                opacity: { duration: 0.2 }
              }}
              className="fixed top-0 right-0 h-full w-[300px] sm:w-[340px] glass-ultra z-[95] md:hidden flex flex-col shadow-premium-xl border-l border-white/10"
              style={{ 
                willChange: 'transform', 
                transform: 'translateZ(0)',
                background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(2, 6, 23, 0.95) 100%)'
              }}
            >
              {/* Premium Header */}
              <div className="p-6 sm:p-8 pt-20 border-b border-white/10">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-center"
                >
                  <div className="inline-block mb-3 p-3 glass-card rounded-2xl">
                    <span className="text-3xl">👨‍💻</span>
                  </div>
                  <h3 className="text-xl font-bold gradient-text-premium mb-1">Menu</h3>
                  <p className="text-xs text-gray-400">Navigate to sections</p>
                </motion.div>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                <nav className="flex flex-col space-y-2" role="navigation">
                  {navItems.map((item, index) => {
                    const isActive = activeSection === item.href.substring(1)
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        className={`group relative px-5 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 overflow-hidden ${
                          isActive 
                            ? 'glass-card border border-primary/30 text-white' 
                            : 'text-gray-400 hover:text-white hover:glass-card'
                        }`}
                        onClick={closeMobileMenu}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05, duration: 0.3 }}
                        whileTap={{ scale: 0.95 }}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <div className="relative z-10 flex items-center justify-between">
                          <span>{item.name}</span>
                          {isActive && (
                            <motion.span
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              className="text-primary text-sm"
                            >
                              ●
                            </motion.span>
                          )}
                        </div>
                        
                        {/* Active gradient background */}
                        {isActive && (
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10"
                            layoutId="activeMobileSection"
                            transition={{ duration: 0.3 }}
                          />
                        )}
                        
                        {/* Hover shimmer effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent shimmer" />
                        </div>
                      </motion.a>
                    )
                  })}
                </nav>
              </div>

              {/* Footer Section with Social Links */}
              <motion.div
                className="p-6 sm:p-8 border-t border-white/10 bg-dark-950/50"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider font-semibold">Connect</p>
                  <div className="flex justify-center gap-3">
                    {[
                      { icon: '💼', href: 'https://linkedin.com/in/hayattarique', label: 'LinkedIn' },
                      { icon: '📧', href: 'mailto:hayattarique3@gmail.com', label: 'Email' },
                      { icon: '💻', href: 'https://github.com/hayattarique', label: 'GitHub' },
                    ].map((link, idx) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-xl hover:glow transition-all duration-300"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        aria-label={link.label}
                      >
                        {link.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
