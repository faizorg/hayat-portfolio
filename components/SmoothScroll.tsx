'use client'

import { useEffect, useState, useCallback, useRef } from 'react'

const SmoothScroll = () => {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const rafId = useRef<number | null>(null)
  const ticking = useRef(false)

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const updateScrollProgress = useCallback(() => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight
    const currentProgress = (window.scrollY / totalScroll) * 100
    setScrollProgress(currentProgress)
    ticking.current = false
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        ticking.current = true
        rafId.current = requestAnimationFrame(updateScrollProgress)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
    }
  }, [updateScrollProgress])

  return (
    <div className={`fixed top-0 left-0 right-0 bg-transparent z-[101] pointer-events-none ${
      isMobile ? 'h-0.5' : 'h-1'
    }`}>
      <div
        className="h-full bg-gradient-to-r from-primary via-secondary to-primary"
        style={{ 
          width: `${scrollProgress}%`,
          transition: 'width 0.1s linear',
          willChange: 'width',
          boxShadow: isMobile 
            ? '0 0 5px rgba(14, 165, 233, 0.3)' 
            : '0 0 10px rgba(14, 165, 233, 0.5)'
        }}
      />
    </div>
  )
}

export default SmoothScroll
