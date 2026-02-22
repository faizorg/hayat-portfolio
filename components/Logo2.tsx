'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

interface Logo2Props {
  size?: 'sm' | 'md' | 'lg' | 'full'
  animated?: boolean
  variant?: 'icon' | 'full'
}

const Logo2 = ({ size = 'md', animated = true, variant = 'icon' }: Logo2Props) => {
  const sizes = {
    sm: { 
      container: 'w-16 h-16',
      svg: { width: 64, height: 64 },
      nameText: 'text-base',
      titleText: 'text-[9px]',
      spacing: 'gap-2'
    },
    md: { 
      container: 'w-20 h-20',
      svg: { width: 80, height: 80 },
      nameText: 'text-lg',
      titleText: 'text-[10px]',
      spacing: 'gap-2'
    },
    lg: { 
      container: 'w-28 h-28',
      svg: { width: 112, height: 112 },
      nameText: 'text-2xl',
      titleText: 'text-xs',
      spacing: 'gap-2.5'
    },
    full: {
      container: 'w-32 h-32',
      svg: { width: 128, height: 128 },
      nameText: 'text-4xl',
      titleText: 'text-sm',
      spacing: 'gap-3'
    }
  }

  const sizeConfig = sizes[size]

  // Icon Only Logo
  if (variant === 'icon') {
    return (
      <Link href="/" className="relative group">
        <motion.div
          className={`${sizeConfig.container} relative flex items-center justify-center cursor-pointer`}
          whileHover={animated ? { scale: 1.08 } : {}}
          whileTap={animated ? { scale: 0.92 } : {}}
          initial={{ opacity: 0, rotate: -180 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <svg
            width={sizeConfig.svg.width}
            height={sizeConfig.svg.height}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-2xl"
          >
            <defs>
              {/* Cyan to Blue Gradient */}
              <linearGradient id="techGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              
              {/* Purple Accent */}
              <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>

              {/* Glow Effect */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              {/* Inner Shadow */}
              <filter id="innerShadow">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                <feOffset dx="0" dy="2" result="offsetblur"/>
                <feFlood floodColor="#000000" floodOpacity="0.3"/>
                <feComposite in2="offsetblur" operator="in"/>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Outer Hexagon */}
            <motion.path
              d="M 50 5 L 85 27.5 L 85 72.5 L 50 95 L 15 72.5 L 15 27.5 Z"
              stroke="url(#techGradient)"
              strokeWidth="2"
              fill="none"
              filter="url(#glow)"
              initial={{ pathLength: 0 }}
              animate={animated ? { 
                pathLength: 1,
                opacity: [0.6, 1, 0.6]
              } : { pathLength: 1 }}
              transition={{ 
                pathLength: { duration: 1.5, ease: "easeInOut" },
                opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            />

            {/* Inner Hexagon */}
            <motion.path
              d="M 50 15 L 75 30 L 75 70 L 50 85 L 25 70 L 25 30 Z"
              stroke="url(#accentGradient)"
              strokeWidth="1.5"
              fill="rgba(139, 92, 246, 0.1)"
              filter="url(#glow)"
              initial={{ pathLength: 0 }}
              animate={animated ? { 
                pathLength: 1,
                opacity: [0.5, 0.9, 0.5]
              } : { pathLength: 1 }}
              transition={{ 
                pathLength: { duration: 1.5, ease: "easeInOut", delay: 0.2 },
                opacity: { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
              }}
            />

            {/* Letter T */}
            <g filter="url(#innerShadow)">
              {/* T - Horizontal Top */}
              <path
                d="M 35 35 L 65 35 L 65 40 L 52.5 40 L 52.5 65 L 47.5 65 L 47.5 40 L 35 40 Z"
                fill="url(#techGradient)"
              />
              
              {/* Highlight on T */}
              <motion.rect 
                x="37" 
                y="36" 
                width="26" 
                height="1.5" 
                fill="rgba(255,255,255,0.6)"
                animate={animated ? { opacity: [0.4, 0.8, 0.4] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </g>

            {/* Letter H */}
            <g filter="url(#innerShadow)">
              {/* H - Left Pillar */}
              <rect
                x="35"
                y="35"
                width="5"
                height="30"
                fill="url(#accentGradient)"
              />
              
              {/* H - Right Pillar */}
              <rect
                x="60"
                y="35"
                width="5"
                height="30"
                fill="url(#accentGradient)"
              />
              
              {/* H - Middle Bar */}
              <rect
                x="40"
                y="47.5"
                width="20"
                height="5"
                fill="url(#accentGradient)"
              />
              
              {/* Highlights on H */}
              <motion.rect 
                x="36" 
                y="36" 
                width="3" 
                height="2" 
                fill="rgba(255,255,255,0.6)"
                animate={animated ? { opacity: [0.4, 0.8, 0.4] } : {}}
                transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
              />
              <motion.rect 
                x="61" 
                y="36" 
                width="3" 
                height="2" 
                fill="rgba(255,255,255,0.6)"
                animate={animated ? { opacity: [0.4, 0.8, 0.4] } : {}}
                transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
              />
            </g>

            {/* Corner Accents */}
            <g stroke="url(#techGradient)" strokeWidth="2" strokeLinecap="round">
              {/* Top Left */}
              <motion.line
                x1="15"
                y1="27.5"
                x2="22"
                y2="27.5"
                animate={animated ? { x2: [22, 15, 22] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* Top Right */}
              <motion.line
                x1="85"
                y1="27.5"
                x2="78"
                y2="27.5"
                animate={animated ? { x2: [78, 85, 78] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
              
              {/* Bottom Left */}
              <motion.line
                x1="15"
                y1="72.5"
                x2="22"
                y2="72.5"
                animate={animated ? { x2: [22, 15, 22] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
              
              {/* Bottom Right */}
              <motion.line
                x1="85"
                y1="72.5"
                x2="78"
                y2="72.5"
                animate={animated ? { x2: [78, 85, 78] } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              />
            </g>

            {/* Corner Dots */}
            <g fill="url(#accentGradient)">
              <motion.circle 
                cx="50" 
                cy="5" 
                r="2.5"
                animate={animated ? { 
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7]
                } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle 
                cx="50" 
                cy="95" 
                r="2.5"
                animate={animated ? { 
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7]
                } : {}}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
            </g>

            {/* Center Connecting Lines */}
            <motion.line
              x1="50"
              y1="15"
              x2="50"
              y2="30"
              stroke="url(#accentGradient)"
              strokeWidth="1"
              strokeDasharray="2,2"
              animate={animated ? { 
                strokeDashoffset: [0, -4],
                opacity: [0.3, 0.7, 0.3]
              } : {}}
              transition={{ 
                strokeDashoffset: { duration: 1, repeat: Infinity, ease: "linear" },
                opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            />
            
            <motion.line
              x1="50"
              y1="70"
              x2="50"
              y2="85"
              stroke="url(#accentGradient)"
              strokeWidth="1"
              strokeDasharray="2,2"
              animate={animated ? { 
                strokeDashoffset: [0, -4],
                opacity: [0.3, 0.7, 0.3]
              } : {}}
              transition={{ 
                strokeDashoffset: { duration: 1, repeat: Infinity, ease: "linear" },
                opacity: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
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
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, type: "spring" }}
      >
        {/* Logo Icon */}
        <motion.div
          className={`${sizeConfig.container} relative flex items-center justify-center`}
          initial={{ opacity: 0, rotate: -180 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <svg
            width={sizeConfig.svg.width}
            height={sizeConfig.svg.height}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-2xl"
          >
            <defs>
              <linearGradient id="fullTechGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              
              <linearGradient id="fullAccentGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>

              <filter id="fullGlow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              <filter id="fullInnerShadow">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                <feOffset dx="0" dy="2" result="offsetblur"/>
                <feFlood floodColor="#000000" floodOpacity="0.3"/>
                <feComposite in2="offsetblur" operator="in"/>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Outer Hexagon */}
            <motion.path
              d="M 50 5 L 85 27.5 L 85 72.5 L 50 95 L 15 72.5 L 15 27.5 Z"
              stroke="url(#fullTechGradient)"
              strokeWidth="2"
              fill="none"
              filter="url(#fullGlow)"
              animate={animated ? { opacity: [0.6, 1, 0.6] } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Inner Hexagon */}
            <motion.path
              d="M 50 15 L 75 30 L 75 70 L 50 85 L 25 70 L 25 30 Z"
              stroke="url(#fullAccentGradient)"
              strokeWidth="1.5"
              fill="rgba(139, 92, 246, 0.1)"
              filter="url(#fullGlow)"
              animate={animated ? { opacity: [0.5, 0.9, 0.5] } : {}}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            />

            {/* Letter T */}
            <g filter="url(#fullInnerShadow)">
              <path d="M 35 35 L 65 35 L 65 40 L 52.5 40 L 52.5 65 L 47.5 65 L 47.5 40 L 35 40 Z" fill="url(#fullTechGradient)" />
              <motion.rect x="37" y="36" width="26" height="1.5" fill="rgba(255,255,255,0.6)" animate={animated ? { opacity: [0.4, 0.8, 0.4] } : {}} transition={{ duration: 2, repeat: Infinity }} />
            </g>

            {/* Letter H */}
            <g filter="url(#fullInnerShadow)">
              <rect x="35" y="35" width="5" height="30" fill="url(#fullAccentGradient)" />
              <rect x="60" y="35" width="5" height="30" fill="url(#fullAccentGradient)" />
              <rect x="40" y="47.5" width="20" height="5" fill="url(#fullAccentGradient)" />
              <motion.rect x="36" y="36" width="3" height="2" fill="rgba(255,255,255,0.6)" animate={animated ? { opacity: [0.4, 0.8, 0.4] } : {}} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} />
              <motion.rect x="61" y="36" width="3" height="2" fill="rgba(255,255,255,0.6)" animate={animated ? { opacity: [0.4, 0.8, 0.4] } : {}} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} />
            </g>

            {/* Corner Accents */}
            <g stroke="url(#fullTechGradient)" strokeWidth="2" strokeLinecap="round">
              <motion.line x1="15" y1="27.5" x2="22" y2="27.5" animate={animated ? { x2: [22, 15, 22] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
              <motion.line x1="85" y1="27.5" x2="78" y2="27.5" animate={animated ? { x2: [78, 85, 78] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} />
              <motion.line x1="15" y1="72.5" x2="22" y2="72.5" animate={animated ? { x2: [22, 15, 22] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
              <motion.line x1="85" y1="72.5" x2="78" y2="72.5" animate={animated ? { x2: [78, 85, 78] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }} />
            </g>

            {/* Corner Dots */}
            <g fill="url(#fullAccentGradient)">
              <motion.circle cx="50" cy="5" r="2.5" animate={animated ? { scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
              <motion.circle cx="50" cy="95" r="2.5" animate={animated ? { scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] } : {}} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
            </g>

            {/* Center Connecting Lines */}
            <motion.line x1="50" y1="15" x2="50" y2="30" stroke="url(#fullAccentGradient)" strokeWidth="1" strokeDasharray="2,2" animate={animated ? { strokeDashoffset: [0, -4], opacity: [0.3, 0.7, 0.3] } : {}} transition={{ strokeDashoffset: { duration: 1, repeat: Infinity, ease: "linear" }, opacity: { duration: 2, repeat: Infinity, ease: "easeInOut" } }} />
            <motion.line x1="50" y1="70" x2="50" y2="85" stroke="url(#fullAccentGradient)" strokeWidth="1" strokeDasharray="2,2" animate={animated ? { strokeDashoffset: [0, -4], opacity: [0.3, 0.7, 0.3] } : {}} transition={{ strokeDashoffset: { duration: 1, repeat: Infinity, ease: "linear" }, opacity: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 } }} />
          </svg>
        </motion.div>

        {/* Text Content */}
        <div className="flex flex-col justify-center">
          <motion.h1
            className={`${sizeConfig.nameText} font-bold leading-none tracking-wide`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              TARIQUE HAYAT
            </span>
          </motion.h1>
          
          <motion.p
            className={`${sizeConfig.titleText} font-semibold uppercase tracking-widest mt-0.5`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              SOFTWARE ENGINEER
            </span>
          </motion.p>
        </div>
      </motion.div>
    </Link>
  )
}

export default Logo2
