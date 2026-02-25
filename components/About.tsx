'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaCode, FaServer, FaCloud, FaRocket } from 'react-icons/fa'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const stats = [
    { icon: <FaCode />, value: '3+', label: 'Years Experience' },
    { icon: <FaServer />, value: '15+', label: 'Projects Delivered' },
    { icon: <FaCloud />, value: '10+', label: 'Technologies' },
    { icon: <FaRocket />, value: '100%', label: 'Client Satisfaction' },
  ]

  return (
    <section id="about" className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute inset-0 particle-bg opacity-40" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>
      
      <motion.div
        className="absolute top-20 left-10 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Premium Section Header */}
          <motion.div variants={itemVariants} className="section-header">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ duration: 0.6, delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="text-6xl sm:text-7xl md:text-8xl gradient-text-premium animate-float">👨‍💻</div>
            </motion.div>
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
              About <span className="gradient-text-premium neon-glow">Me</span>
            </h2>
            
            <motion.div
              className="accent-line"
              initial={{ width: 0 }}
              animate={inView ? { width: 120 } : { width: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            
            <p className="subtitle mt-6">
              Passionate backend architect crafting enterprise-grade solutions
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-center mb-16 md:mb-20">
            {/* Left Side - Enhanced Description */}
            <motion.div variants={itemVariants} className="space-y-6 sm:space-y-8">
              <motion.div
                className="glass-ultra p-8 rounded-3xl border border-white/10"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <motion.h3
                  className="text-3xl sm:text-4xl md:text-4xl font-bold gradient-text-premium mb-6"
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Backend Developer & Cloud Enthusiast
                </motion.h3>

                {[
                  <>
                    I'm a <span className="text-shine font-bold">passionate Backend Developer</span> with{' '}
                    <span className="text-primary font-bold text-2xl">3+</span> years of
                    professional experience specializing in building{' '}
                    <span className="gradient-text-premium font-semibold">scalable enterprise applications</span>{' '}
                    using Java, Spring Boot, and Microservices architecture.
                  </>,
                  <>
                    My expertise spans across the entire backend ecosystem,
                    including <span className="text-secondary font-semibold">cloud infrastructure</span> (AWS),{' '}
                    <span className="text-primary font-semibold">containerization</span> (Docker),
                    CI/CD pipelines (Jenkins), and{' '}
                    <span className="gradient-text-premium font-semibold">distributed systems</span> (Kafka). I'm
                    currently mastering Kubernetes and Angular to expand my
                    full-stack capabilities.
                  </>,
                  <>
                    I thrive in challenging environments where I can solve{' '}
                    <span className="text-shine font-semibold">complex problems</span>,
                    optimize system performance, and deliver{' '}
                    <span className="text-primary font-semibold">high-quality solutions</span> that
                    drive business value.
                  </>
                ].map((text, index) => (
                  <motion.p
                    key={index}
                    className="text-gray-300 text-lg sm:text-xl leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  >
                    {text}
                  </motion.p>
                ))}
              </motion.div>

              {/* Premium Quick Facts Card */}
              <motion.div
                className="glass-card p-6 sm:p-8 rounded-3xl glow-border group"
                whileHover={{ scale: 1.02, x: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="space-y-4">
                  {[
                    { icon: '📍', text: 'Location: Hyderabad | Kolkata | Delhi', color: 'text-green-400' },
                    { icon: '💼', text: 'Open to: Full-time positions', color: 'text-blue-400' },
                    { icon: '🎯', text: 'Goal: Build enterprise-grade SaaS solutions', color: 'text-purple-400' },
                    { icon: '📧', text: 'hayattarique3@gmail.com', color: 'text-primary' },
                  ].map((fact, index) => (
                    <motion.div
                      key={index}
                      className="feature-card !p-4 flex items-center gap-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                      whileHover={{ x: 10 }}
                    >
                      <span className="text-2xl sm:text-3xl">{fact.icon}</span>
                      <span className={`text-gray-300 text-sm sm:text-base font-medium ${fact.color}`}>{fact.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Premium Stats Grid */}
            <motion.div variants={itemVariants}>
              <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="stat-card group card-3d-premium"
                    initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                    animate={inView ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.5, rotateY: -90 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.6 + index * 0.15,
                      type: 'spring',
                      stiffness: 150,
                    }}
                    whileHover={{
                      scale: 1.08,
                      y: -12,
                      rotateZ: index % 2 === 0 ? 2 : -2,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Animated Background Gradient */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent-pink/20 opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.4 }}
                    />

                    <div className="relative z-10">
                      <motion.div
                        className="text-4xl sm:text-5xl md:text-6xl text-primary mb-4 flex justify-center"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.3,
                        }}
                      >
                        {stat.icon}
                      </motion.div>
                      
                      <motion.h4
                        className="stat-value"
                        whileHover={{ scale: 1.2 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        {stat.value}
                      </motion.h4>
                      
                      <p className="stat-label">{stat.label}</p>
                    </div>

                    {/* Premium Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 rounded-2xl"
                      style={{ pointerEvents: 'none' }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Premium Skills Preview */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.p
              className="text-xl sm:text-2xl md:text-3xl text-gray-400 mb-10 md:mb-12 px-4 font-display"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Specialized in building{' '}
              <span className="gradient-text-premium font-bold">scalable backend systems</span>{' '}
              with
            </motion.p>
            
            <div className="flex flex-wrap justify-center gap-4 md:gap-5 px-4 max-w-5xl mx-auto">
              {[
                { name: 'Java', gradient: 'from-red-500 to-orange-500' },
                { name: 'Spring Boot', gradient: 'from-green-500 to-emerald-500' },
                { name: 'Microservices', gradient: 'from-blue-500 to-cyan-500' },
                { name: 'AWS', gradient: 'from-orange-500 to-amber-500' },
                { name: 'Docker', gradient: 'from-blue-400 to-blue-600' },
                { name: 'Kubernetes', gradient: 'from-indigo-500 to-purple-500' },
                { name: 'Kafka', gradient: 'from-purple-500 to-pink-500' },
                { name: 'Jenkins', gradient: 'from-red-600 to-rose-600' },
              ].map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="relative group"
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0, rotate: -180 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.9 + index * 0.08,
                    type: 'spring',
                    stiffness: 260,
                    damping: 20
                  }}
                  whileHover={{
                    scale: 1.12,
                    y: -8,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="relative glass-ultra px-6 py-3.5 sm:px-7 sm:py-4 md:px-8 md:py-5 rounded-2xl font-bold text-sm sm:text-base md:text-lg overflow-hidden border border-white/10 cursor-pointer">
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${tech.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                    
                    {/* Text */}
                    <span className="relative z-10 text-white group-hover:text-white transition-colors">
                      {tech.name}
                    </span>
                    
                    {/* Glow Effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${tech.gradient} blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10`} />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
