'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'full'
  animated?: boolean
  variant?: 'icon' | 'full'
}

const Logo = ({ size = 'md', animated = true, variant = 'icon' }: LogoProps) => {
  const sizes = {
    sm: { 
      container: 'w-16 h-12',
      svg: { width: 64, height: 48 },
      nameText: 'text-base',
      titleText: 'text-[9px]',
      spacing: 'gap-1'
    },
    md: { 
      container: 'w-20 h-16',
      svg: { width: 80, height: 64 },
      nameText: 'text-lg',
      titleText: 'text-[10px]',
      spacing: 'gap-1.5'
    },
    lg: { 
      container: 'w-28 h-20',
      svg: { width: 112, height: 80 },
      nameText: 'text-2xl',
      titleText: 'text-xs',
      spacing: 'gap-1.5'
    },
    full: {
      container: 'w-36 h-24',
      svg: { width: 144, height: 96 },
      nameText: 'text-4xl',
      titleText: 'text-sm',
      spacing: 'gap-2'
    }
  }

  const sizeConfig = sizes[size]

  // Icon Only Logo
  if (variant === 'icon') {
    return (
      <Link href="/" className="relative group">
        <motion.div
          className={`${sizeConfig.container} relative flex items-center justify-center cursor-pointer`}
          whileHover={animated ? { scale: 1.05 } : {}}
          whileTap={animated ? { scale: 0.95 } : {}}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <svg
            width={sizeConfig.svg.width}
            height={sizeConfig.svg.height}
            viewBox="0 0 120 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-2xl"
          >
            <defs>
              {/* Golden Gradient for Letters */}
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F4D03F" />
                <stop offset="30%" stopColor="#FFA726" />
                <stop offset="60%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8B6914" />
              </linearGradient>
              
              {/* Metallic Shine */}
              <linearGradient id="shineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.6)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>

              {/* Bronze for circuits */}
              <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#CD7F32" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#B8860B" />
              </linearGradient>

              {/* 3D Shadow Filter */}
              <filter id="shadow3d" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                <feOffset dx="2" dy="3" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.5"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Letter T */}
            <g filter="url(#shadow3d)">
              {/* T - Horizontal Top */}
              <path
                d="M 10 8 L 50 8 L 50 18 L 35 18 L 35 50 L 25 50 L 25 18 L 10 18 Z"
                fill="url(#goldGradient)"
                stroke="#8B6914"
                strokeWidth="0.5"
              />
              
              {/* T - Inner Highlight */}
              <rect x="12" y="10" width="36" height="3" fill="rgba(255,255,255,0.3)" />
              
              {/* T - Vertical Shadow */}
              <rect x="27" y="20" width="6" height="28" fill="rgba(0,0,0,0.2)" />
            </g>

            {/* Letter H */}
            <g filter="url(#shadow3d)">
              {/* H - Left Pillar */}
              <path
                d="M 55 8 L 65 8 L 65 50 L 55 50 Z"
                fill="url(#goldGradient)"
                stroke="#8B6914"
                strokeWidth="0.5"
              />
              
              {/* H - Right Pillar */}
              <path
                d="M 80 8 L 90 8 L 90 50 L 80 50 Z"
                fill="url(#goldGradient)"
                stroke="#8B6914"
                strokeWidth="0.5"
              />
              
              {/* H - Middle Bar */}
              <path
                d="M 65 25 L 80 25 L 80 33 L 65 33 Z"
                fill="url(#goldGradient)"
                stroke="#8B6914"
                strokeWidth="0.5"
              />
              
              {/* Highlights */}
              <rect x="57" y="10" width="6" height="3" fill="rgba(255,255,255,0.3)" />
              <rect x="82" y="10" width="6" height="3" fill="rgba(255,255,255,0.3)" />
            </g>

            {/* Circuit Board Traces */}
            <g stroke="url(#circuitGradient)" strokeWidth="2.5" fill="none" strokeLinecap="round">
              {/* Left Circuit Line */}
              <motion.path
                d="M 18 52 L 18 65 L 12 70"
                animate={animated ? { 
                  pathLength: [0, 1],
                  opacity: [0.5, 1, 0.5]
                } : {}}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Middle Circuit Line */}
              <motion.path
                d="M 30 52 L 30 72"
                animate={animated ? { 
                  pathLength: [0, 1],
                  opacity: [0.5, 1, 0.5]
                } : {}}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3
                }}
              />
              
              {/* Right Circuit Line */}
              <motion.path
                d="M 42 52 L 42 65 L 48 70"
                animate={animated ? { 
                  pathLength: [0, 1],
                  opacity: [0.5, 1, 0.5]
                } : {}}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6
                }}
              />
            </g>

            {/* Circuit End Points (dots) */}
            <g fill="url(#circuitGradient)">
              <circle cx="12" cy="70" r="2.5" />
              <circle cx="30" cy="72" r="2.5" />
              <circle cx="48" cy="70" r="2.5" />
            </g>

            {/* Animated Shine Effect */}
            <motion.rect
              x="-30"
              y="0"
              width="20"
              height="60"
              fill="url(#shineGradient)"
              opacity="0.4"
              animate={animated ? { x: ["-30", "120"] } : {}}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut"
              }}
            />
          </svg>
        </motion.div>
      </Link>
    )
  }

  // Full Logo with Name and Title
  return (
    <Link href="/" className="relative group">
      <motion.div
        className={`flex items-center ${sizeConfig.spacing} cursor-pointer`}
        whileHover={animated ? { scale: 1.02 } : {}}
        whileTap={animated ? { scale: 0.98 } : {}}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo Icon */}
        <motion.div
          className={`${sizeConfig.container} relative flex items-center justify-center`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <svg
            width={sizeConfig.svg.width}
            height={sizeConfig.svg.height}
            viewBox="0 0 120 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-2xl"
          >
            <defs>
              <linearGradient id="fullGoldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F4D03F" />
                <stop offset="30%" stopColor="#FFA726" />
                <stop offset="60%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8B6914" />
              </linearGradient>
              
              <linearGradient id="fullShineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.6)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>

              <linearGradient id="fullCircuitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#CD7F32" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#B8860B" />
              </linearGradient>

              <filter id="fullShadow3d" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                <feOffset dx="2" dy="3" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.5"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Letter T */}
            <g filter="url(#fullShadow3d)">
              <path d="M 10 8 L 50 8 L 50 18 L 35 18 L 35 50 L 25 50 L 25 18 L 10 18 Z" fill="url(#fullGoldGradient)" stroke="#8B6914" strokeWidth="0.5" />
              <rect x="12" y="10" width="36" height="3" fill="rgba(255,255,255,0.3)" />
              <rect x="27" y="20" width="6" height="28" fill="rgba(0,0,0,0.2)" />
            </g>

            {/* Letter H */}
            <g filter="url(#fullShadow3d)">
              <path d="M 55 8 L 65 8 L 65 50 L 55 50 Z" fill="url(#fullGoldGradient)" stroke="#8B6914" strokeWidth="0.5" />
              <path d="M 80 8 L 90 8 L 90 50 L 80 50 Z" fill="url(#fullGoldGradient)" stroke="#8B6914" strokeWidth="0.5" />
              <path d="M 65 25 L 80 25 L 80 33 L 65 33 Z" fill="url(#fullGoldGradient)" stroke="#8B6914" strokeWidth="0.5" />
              <rect x="57" y="10" width="6" height="3" fill="rgba(255,255,255,0.3)" />
              <rect x="82" y="10" width="6" height="3" fill="rgba(255,255,255,0.3)" />
            </g>

            {/* Circuit Board Traces */}
            <g stroke="url(#fullCircuitGradient)" strokeWidth="2.5" fill="none" strokeLinecap="round">
              <motion.path d="M 18 52 L 18 65 L 12 70" animate={animated ? { pathLength: [0, 1], opacity: [0.5, 1, 0.5] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
              <motion.path d="M 30 52 L 30 72" animate={animated ? { pathLength: [0, 1], opacity: [0.5, 1, 0.5] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }} />
              <motion.path d="M 42 52 L 42 65 L 48 70" animate={animated ? { pathLength: [0, 1], opacity: [0.5, 1, 0.5] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }} />
            </g>

            {/* Circuit End Points */}
            <g fill="url(#fullCircuitGradient)">
              <circle cx="12" cy="70" r="2.5" />
              <circle cx="30" cy="72" r="2.5" />
              <circle cx="48" cy="70" r="2.5" />
            </g>

            {/* Animated Shine Effect */}
            <motion.rect x="-30" y="0" width="20" height="60" fill="url(#fullShineGradient)" opacity="0.4" animate={animated ? { x: ["-30", "120"] } : {}} transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }} />
          </svg>
        </motion.div>

        {/* Text Content */}
        <div className="flex flex-col justify-center">
          <motion.h1
            className={`${sizeConfig.nameText} font-bold leading-none tracking-wide`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="text-[#4A3728]">
              TARIQUE HAYAT
            </span>
          </motion.h1>
          
          <motion.p
            className={`${sizeConfig.titleText} font-semibold text-gray-500 uppercase tracking-widest mt-0.5`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            SOFTWARE ENGINEER
          </motion.p>
        </div>
      </motion.div>
    </Link>
  )
}

export default Logo
