'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isMobile, setIsMobile] = useState(true) // Default to true for SSR
  const rafId = useRef<number | null>(null)
  const mousePos = useRef({ x: 0, y: 0 })

  // Detect non-touch devices only
  useEffect(() => {
    const checkDevice = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth < 1024
      setIsMobile(hasTouch || isSmallScreen)
    }
    
    checkDevice()
    window.addEventListener('resize', checkDevice, { passive: true })
    return () => window.removeEventListener('resize', checkDevice)
  }, [])

  // Optimized mouse tracking with RAF
  const updateCursor = useCallback(() => {
    setMousePosition({ x: mousePos.current.x, y: mousePos.current.y })
    rafId.current = null
  }, [])

  useEffect(() => {
    if (isMobile) return // Don't attach listeners on mobile

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      
      if (!rafId.current) {
        rafId.current = requestAnimationFrame(updateCursor)
      }
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = Boolean(
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      )
      
      if (isInteractive !== isHovering) {
        setIsHovering(isInteractive)
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handleMouseOver, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
    }
  }, [isMobile, isHovering, updateCursor])

  // Don't render anything on mobile
  if (isMobile) return null

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full border-2 border-primary pointer-events-none z-[9999]"
        style={{ willChange: 'transform' }}
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      />
      
      {/* Cursor Trail */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary/50 pointer-events-none z-[9998]"
        style={{ willChange: 'transform' }}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 15,
          mass: 0.3,
        }}
      />
    </>
  )
}

export default CustomCursor
