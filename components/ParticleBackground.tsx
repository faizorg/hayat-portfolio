'use client'

import { useEffect, useState } from 'react'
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
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })

    const generateParticles = () => {
      // Reduce particle count on mobile for better performance
      const particleCount = isMobile ? 15 : 50
      const newParticles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
      }))
      setParticles(newParticles)
    }

    generateParticles()

    return () => window.removeEventListener('resize', checkMobile)
  }, [isMobile])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {!prefersReducedMotion && particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            willChange: 'transform, opacity',
          }}
          animate={{
            y: [0, isMobile ? -15 : -30, 0],
            x: [0, Math.random() * (isMobile ? 10 : 20) - (isMobile ? 5 : 10), 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, isMobile ? 1.2 : 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Gradient Orbs - Simplified on mobile */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl"
            style={{ willChange: 'transform, opacity' }}
            animate={!isMobile ? {
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            } : {
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl"
            style={{ willChange: 'transform, opacity' }}
            animate={!isMobile ? {
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.5, 0.3],
            } : {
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
