'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ParticleBackground = () => {
  const [particles, setParticles] = useState<Array<{
    id: number
    x: number
    y: number
    size: number
    duration: number
    delay: number
  }>>([])
  const [isMobile, setIsMobile] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    // Detect mobile devices
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })

    const generateParticles = () => {
      // Aggressively reduce particle count for better performance
      const particleCount = isMobile ? 8 : 30
      const newParticles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * (isMobile ? 3 : 4) + 1,
        duration: Math.random() * (isMobile ? 15 : 20) + 10,
        delay: Math.random() * 3,
      }))
      setParticles(newParticles)
    }

    generateParticles()

    return () => window.removeEventListener('resize', checkMobile)
  }, [isMobile])

  // Memoize particle animations to prevent recreations
  const particleElements = useMemo(() => {
    if (prefersReducedMotion) return null

    return particles.map((particle) => (
      <motion.div
        key={particle.id}
        className="absolute rounded-full bg-primary/20"
        style={{
          left: `${particle.x}%`,
          top: `${particle.y}%`,
          width: particle.size,
          height: particle.size,
          willChange: isMobile ? 'opacity' : 'transform, opacity',
        }}
        animate={
          isMobile
            ? {
                // Mobile: opacity-only animation (much cheaper)
                opacity: [0.1, 0.3, 0.1],
              }
            : {
                // Desktop: full animations
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.5, 1],
              }
        }
        transition={{
          duration: particle.duration,
          repeat: Infinity,
          delay: particle.delay,
          ease: 'easeInOut',
        }}
      />
    ))
  }, [particles, prefersReducedMotion, isMobile])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particleElements}
      
      {/* Gradient Orbs - Disabled on mobile, simplified on desktop */}
      {!prefersReducedMotion && !isMobile && (
        <>
          <motion.div
            className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/10 blur-3xl"
            style={{ willChange: 'opacity' }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-3xl"
            style={{ willChange: 'opacity' }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />
        </>
      )}
    </div>
  )
}

export default ParticleBackground
