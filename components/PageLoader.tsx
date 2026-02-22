'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import Logo2 from './Logo2'

const PageLoader = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()

    // Faster loading on mobile for better UX
    const incrementValue = isMobile ? 20 : 10
    const intervalTime = isMobile ? 80 : 100
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsLoading(false), prefersReducedMotion ? 100 : 500)
          return 100
        }
        return prev + incrementValue
      })
    }, intervalTime)

    return () => clearInterval(interval)
  }, [isMobile, prefersReducedMotion])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.8 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-darker"
        >
          {/* Animated Background Gradient Orbs - Simplified on mobile */}
          {!prefersReducedMotion && (
            <>
              <motion.div
                className="absolute w-96 h-96 bg-primary/5 rounded-full blur-3xl"
                animate={!isMobile ? {
                  scale: [1, 1.2, 1],
                  x: [0, 50, 0],
                  y: [0, -30, 0],
                } : {
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: isMobile ? 4 : 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.div
                className="absolute w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
                animate={!isMobile ? {
                  scale: [1.2, 1, 1.2],
                  x: [0, -50, 0],
                  y: [0, 30, 0],
                } : {
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: isMobile ? 5 : 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: isMobile ? 0.5 : 1,
                }}
              />
            </>
          )}

          <div className="relative z-10 text-center">
            {/* Logo with elegant entrance */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="mb-12 flex justify-center"
            >
              <div className="relative">
                {/* Glow effect behind logo */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl rounded-full"
                  animate={{
                    opacity: [0.2, 0.4, 0.2],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <Logo2 variant="full" size="lg" animated={true} />
              </div>
            </motion.div>

            {/* Progress Bar Container with glass effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="w-80 h-2 bg-gray-800/80 backdrop-blur-sm rounded-full overflow-hidden mx-auto border border-gray-600/50 shadow-lg">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] relative"
                  initial={{ width: 0 }}
                  animate={{ 
                    width: `${progress}%`,
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                  }}
                  transition={{ 
                    width: { duration: 0.3 },
                    backgroundPosition: { duration: 2, repeat: Infinity, ease: 'linear' }
                  }}
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                </motion.div>
              </div>

              {/* Progress Percentage */}
              <motion.p
                className="text-primary font-semibold text-sm mt-3"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {progress}%
              </motion.p>
            </motion.div>

            {/* Loading Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8"
            >
              <motion.p
                className="text-gray-300 text-lg font-light tracking-wider"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                Preparing Your Experience
              </motion.p>
              
              {/* Animated dots */}
              <div className="flex justify-center gap-2 mt-4">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-primary rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default PageLoader
