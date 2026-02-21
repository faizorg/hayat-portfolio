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
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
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
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : { scale: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-4"
            >
              <span className="text-4xl sm:text-5xl md:text-6xl">👨‍💻</span>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6">
              About <span className="gradient-text neon-glow">Me</span>
            </h2>
            <motion.div
              className="w-24 h-1.5 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full"
              initial={{ width: 0 }}
              animate={inView ? { width: 96 } : { width: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-12 md:mb-16">
            {/* Left Side - Description */}
            <motion.div variants={itemVariants} className="space-y-4 sm:space-y-6">
              <motion.h3
                className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text text-reveal"
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                Backend Developer & Cloud Enthusiast
              </motion.h3>

              {[
                <>
                  I'm a passionate Backend Developer with{' '}
                  <span className="text-primary font-semibold">3+ years</span> of
                  professional experience specializing in building scalable
                  enterprise applications using Java, Spring Boot, and
                  Microservices architecture.
                </>,
                <>
                  My expertise spans across the entire backend ecosystem,
                  including cloud infrastructure (AWS), containerization (Docker),
                  CI/CD pipelines (Jenkins), and distributed systems (Kafka). I'm
                  currently mastering Kubernetes and Angular to expand my
                  full-stack capabilities.
                </>,
                <>
                  I thrive in challenging environments where I can solve complex
                  problems, optimize system performance, and deliver high-quality
                  solutions that drive business value.
                </>
              ].map((text, index) => (
                <motion.p
                  key={index}
                  className="text-gray-300 text-base sm:text-lg leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                >
                  {text}
                </motion.p>
              ))}

              {/* Quick Facts */}
              <motion.div
                className="glass p-4 sm:p-6 rounded-2xl space-y-2 sm:space-y-3 hover:glow transition-all duration-300"
                whileHover={{ scale: 1.02, x: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {[
                  { icon: '📍', text: 'Location: Hyderabad | Kolkata | Delhi' },
                  { icon: '💼', text: 'Open to: Full-time positions' },
                  { icon: '🎯', text: 'Goal: Build enterprise-grade SaaS solutions' },
                  { icon: '📧', text: 'hayattarique3@gmail.com' },
                ].map((fact, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2 sm:gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  >
                    <span className="text-primary text-lg sm:text-xl">{fact.icon}</span>
                    <span className="text-gray-300 text-sm sm:text-base">{fact.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Side - Stats */}
            <motion.div variants={itemVariants}>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="glass p-4 sm:p-6 md:p-8 rounded-2xl text-center group hover:glow relative overflow-hidden premium-shadow"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.6 + index * 0.1,
                      type: 'spring',
                      stiffness: 200,
                    }}
                    whileHover={{
                      scale: 1.1,
                      y: -10,
                      rotateZ: index % 2 === 0 ? 2 : -2,
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Animated Background on Hover */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.3 }}
                    />

                    <div className="relative z-10">
                      <motion.div
                        className="text-3xl sm:text-4xl md:text-5xl text-primary mb-2 sm:mb-3 md:mb-4 flex justify-center"
                        animate={{
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: index * 0.2,
                        }}
                      >
                        {stat.icon}
                      </motion.div>
                      <motion.h4
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-2 sm:mb-3 break-words"
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        {stat.value}
                      </motion.h4>
                      <p className="text-gray-400 font-medium text-[10px] sm:text-xs md:text-sm lg:text-base">{stat.label}</p>
                    </div>

                    {/* Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"
                      style={{ pointerEvents: 'none' }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills Preview */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 md:mb-8 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Specialized in building scalable backend systems with
            </motion.p>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 px-4">
              {[
                'Java',
                'Spring Boot',
                'Microservices',
                'AWS',
                'Docker',
                'Kubernetes',
                'Kafka',
                'Jenkins',
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 glass rounded-full text-primary font-semibold text-sm sm:text-base hover:glow transition-all duration-300 premium-button relative overflow-hidden"
                  initial={{ opacity: 0, scale: 0, y: 20 }}
                  animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0, y: 20 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.9 + index * 0.05,
                    type: 'spring',
                    stiffness: 300,
                  }}
                  whileHover={{
                    scale: 1.15,
                    y: -5,
                    boxShadow: '0 10px 30px rgba(14, 165, 233, 0.4)',
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
