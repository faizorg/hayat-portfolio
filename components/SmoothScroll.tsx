'use client'

import { useEffect, useState, useCallback, useRef } from 'react'

const SmoothScroll = () => {
  const [scrollProgress, setScrollProgress] = useState(0)
  const rafId = useRef<number | null>(null)
  const ticking = useRef(false)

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
    <div className="fixed top-0 left-0 right-0 h-1 bg-dark z-[9999]">
      <div
        className="h-full bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}

export default SmoothScroll
