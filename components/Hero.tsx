'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import Image from 'next/image'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [imageError, setImageError] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile, { passive: true })
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : (isMobile ? 0.1 : 0.2),
        delayChildren: prefersReducedMotion ? 0 : 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : (isMobile ? 0.5 : 0.8),
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-28 md:pt-20 particle-bg"
    >
      {/* Premium Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Radial Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-radial from-secondary/5 via-transparent to-transparent" style={{ backgroundPosition: '100% 100%' }} />

      {/* Animated Background Elements - Desktop only for performance */}
      {!prefersReducedMotion && !isMobile && (
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            style={{ willChange: 'opacity' }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.3, 0.15],
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute top-40 right-10 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            style={{ willChange: 'opacity' }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.15, 0.3, 0.15],
              x: [0, -50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute bottom-20 left-1/2 w-96 h-96 bg-accent-pink rounded-full mix-blend-multiply filter blur-3xl opacity-15"
            style={{ willChange: 'opacity' }}
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.1, 0.25, 0.1],
              x: [0, -30, 0],
              y: [0, 40, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto text-center"
        >
          {/* Profile Image with Premium Effects */}
          <motion.div
            variants={itemVariants}
            className="mb-8 sm:mb-10 md:mb-14 flex justify-center"
          >
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-72 md:h-72">
              {/* Animated Glow Border */}
              <div className="absolute inset-0 rounded-full">
                <div className="absolute inset-0 rounded-full" style={{
                  background: 'linear-gradient(45deg, #0ea5e9, #8b5cf6, #ec4899, #8b5cf6, #0ea5e9)',
                  backgroundSize: '400% 400%',
                  animation: 'gradient-xy 8s ease infinite',
                  padding: '3px'
                }}>
                  <div className="absolute inset-[3px] rounded-full bg-dark-900" />
                </div>
              </div>
              
              {/* Profile Image Container */}
              <div className="relative w-full h-full rounded-full overflow-hidden z-10">
                {!imageError ? (
                  <>
                    <Image
                      src="/images/profile.jpeg"
                      alt="Tarique Hayat"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 640px) 176px, (max-width: 768px) 208px, 288px"
                      onError={() => setImageError(true)}
                      quality={90}
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-7xl md:text-8xl font-bold gradient-text-premium bg-gradient-to-br from-dark-800 to-darker">
                    TH
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Premium Name Display */}
          <motion.div variants={itemVariants} className="mb-8">
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span className="text-white">Tarique </span>
              <span className="gradient-text-premium neon-glow">Hayat</span>
            </motion.h1>
            
            <motion.div
              className="flex items-center justify-center gap-3 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent via-primary to-primary"></div>
              <span className="badge badge-primary text-xs md:text-sm">Backend Specialist</span>
              <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent via-secondary to-secondary"></div>
            </motion.div>
          </motion.div>

          {/* Animated Role with Premium Typography */}
          <motion.div
            variants={itemVariants}
            className="mb-8 md:mb-10"
          >
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-300 min-h-[3rem] md:min-h-[4rem] flex items-center justify-center font-display">
              <TypeAnimation
                sequence={[
                  'Backend Developer',
                  2000,
                  'Cloud Architect',
                  2000,
                  'Microservices Expert',
                  2000,
                  'DevOps Enthusiast',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="gradient-text-premium font-bold"
              />
            </div>
          </motion.div>

          {/* Premium CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-5 md:gap-7 mb-14 md:mb-20 px-4"
          >
            <motion.a
              href="#contact"
              className="btn-premium group relative px-10 py-5 md:px-12 md:py-6 text-base md:text-lg font-bold text-white rounded-2xl overflow-hidden min-h-[56px] flex items-center justify-center gap-3 shadow-premium-lg hover:shadow-premium-xl"
              whileHover={!isMobile ? { scale: 1.05, y: -2 } : undefined}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Get In Touch</span>
              <motion.span
                className="relative z-10"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>

          {/* Premium Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex items-center gap-2">
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-gray-600 to-gray-600"></div>
              <span className="text-sm text-gray-500 font-semibold tracking-wider uppercase">Connect</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent via-gray-600 to-gray-600"></div>
            </div>
            
            <div className="flex items-center justify-center gap-5 md:gap-6">
              {[
                { icon: <FaGithub />, href: 'https://github.com/hayattarique', label: 'GitHub', color: 'hover:text-white' },
                {
                  icon: <FaLinkedin />,
                  href: 'https://linkedin.com/in/hayattarique',
                  label: 'LinkedIn',
                  color: 'hover:text-blue-500'
                },
                {
                  icon: <FaEnvelope />,
                  href: 'mailto:hayattarique3@gmail.com',
                  label: 'Email',
                  color: 'hover:text-primary'
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-link w-14 h-14 md:w-16 md:h-16 text-xl md:text-2xl text-gray-400 ${social.color} focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-darker`}
                  whileHover={!isMobile ? { scale: 1.15, rotate: 5 } : undefined}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
