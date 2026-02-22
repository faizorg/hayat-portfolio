'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa'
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-28 md:pt-20"
    >
      {/* Animated Background Elements */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-5 md:left-10 w-48 h-48 md:w-72 md:h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-20"
            style={{ willChange: 'transform' }}
            animate={!isMobile ? {
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0],
            } : {
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: isMobile ? 6 : 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute top-40 right-5 md:right-10 w-48 h-48 md:w-72 md:h-72 bg-secondary rounded-full mix-blend-multiply filter blur-xl opacity-20"
            style={{ willChange: 'transform' }}
            animate={!isMobile ? {
              scale: [1, 1.3, 1],
              x: [0, -50, 0],
              y: [0, 50, 0],
            } : {
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: isMobile ? 7 : 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute -bottom-20 left-1/2 w-48 h-48 md:w-72 md:h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-20"
            style={{ willChange: 'transform' }}
            animate={!isMobile ? {
              scale: [1, 1.4, 1],
              rotate: [0, 180, 360],
            } : {
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: isMobile ? 8 : 12,
              repeat: Infinity,
              ease: isMobile ? 'easeInOut' : 'linear',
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
          className="max-w-5xl mx-auto text-center"
        >
          {/* Profile Image */}
          <motion.div
            variants={itemVariants}
            className="mb-6 sm:mb-8 md:mb-12 flex justify-center"
          >
            <motion.div
              className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full group"
              whileHover={!isMobile && !prefersReducedMotion ? { scale: 1.05 } : {}}
              whileTap={isMobile ? { scale: 0.98 } : {}}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {/* Static Gradient Border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-primary p-1">
                <div className="w-full h-full rounded-full bg-dark overflow-hidden relative">
                  {!imageError ? (
                    <>
                      <Image
                        src="/images/profile.jpeg"
                        alt="Tarique Hayat"
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 640px) 160px, (max-width: 768px) 192px, 256px"
                        onError={() => setImageError(true)}
                      />
                      {/* Overlay on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6"
                      >
                        <p className="text-white font-bold text-xl">Tarique Hayat</p>
                      </motion.div>
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-7xl font-bold gradient-text">
                      TH
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4"
          >
            Tarique <span className="gradient-text neon-glow">Hayat</span>
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-4xl text-gray-300 mb-6 md:mb-8 min-h-[4rem] md:min-h-[5rem] flex items-center justify-center"
          >
            <TypeAnimation
              sequence={[
                'Backend Developer',
                2000,
                'Microservices Architect',
                2000,
                'Cloud Engineer',
                2000,
                'DevOps Enthusiast',
                2000,
                'Problem Solver',
                2000,
                'Tech Innovator',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="gradient-text font-semibold"
            />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4"
          >
            Crafting scalable enterprise applications with{' '}
            <span className="text-primary font-semibold">3+ years</span> of
            experience in Java, Spring Boot, Microservices, AWS, Docker, and
            Kubernetes. Passionate about building robust backend systems that
            drive business growth.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-12 md:mb-16 px-4"
          >
            <motion.a
              href="#contact"
              className="group relative px-8 py-4 md:px-10 md:py-5 bg-gradient-to-r from-primary to-secondary rounded-full font-semibold text-base md:text-lg overflow-hidden premium-button min-h-[48px] flex items-center justify-center"
              whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(14, 165, 233, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Get In Touch</span>
            </motion.a>

            <motion.a
              href="/resume/Tarique_Hayat_Java_Engineer_Resume.pdf"
              download="Tarique_Hayat_Resume.pdf"
              className="group px-8 py-4 md:px-10 md:py-5 glass rounded-full font-semibold text-base md:text-lg flex items-center gap-2 md:gap-3 hover:glow min-h-[48px]"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaDownload className="group-hover:animate-bounce text-sm md:text-base" />
              <span>Request Resume</span>
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4 md:gap-6"
          >
            {[
              { icon: <FaGithub />, href: 'https://github.com/hayattarique', label: 'GitHub' },
              {
                icon: <FaLinkedin />,
                href: 'https://linkedin.com/in/hayattarique',
                label: 'LinkedIn',
              },
              {
                icon: <FaEnvelope />,
                href: 'mailto:hayattarique3@gmail.com',
                label: 'Email',
              },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 glass rounded-full flex items-center justify-center text-xl md:text-2xl hover:text-primary hover:glow transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-dark"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
