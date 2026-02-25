'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBriefcase, FaGraduationCap, FaAward } from 'react-icons/fa'

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const timeline = [
    {
      type: 'work',
      icon: <FaBriefcase />,
      title: 'Senior Backend Developer',
      organization: 'Tech Enterprise',
      period: '2025 - Present',
      description:
        'Leading backend development for enterprise-scale applications, architecting microservices, and mentoring junior developers.',
      achievements: [
        'Designed and implemented microservices architecture serving 100K+ users',
        'Reduced API response time by 40% through optimization',
        'Implemented CI/CD pipeline reducing deployment time by 60%',
        'Led migration from monolithic to microservices architecture',
      ],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      type: 'work',
      icon: <FaBriefcase />,
      title: 'Backend Developer',
      organization: 'Software Solutions Inc.',
      period: '2022 - 2025',
      description:
        'Developed scalable backend services using Spring Boot, integrated cloud services, and implemented DevOps best practices.',
      achievements: [
        'Built RESTful APIs handling 10M+ requests daily',
        'Implemented Kafka-based event streaming for real-time processing',
        'Integrated AWS services (EC2, S3, RDS) for cloud deployment',
        'Reduced infrastructure costs by 30% through optimization',
      ],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      type: 'education',
      icon: <FaGraduationCap />,
      title: 'Bachelor of Computer Application',
      organization: 'BCA - Computer Application',
        period: '2019 - 2022',
      description:
        'Focused on software development, programming fundamentals, database management, and web technologies.',
      achievements: [
        'Graduated with distinction',
        'Specialized in Java and backend technologies',
        'Led college tech club and organized hackathons',
        'Winner of multiple coding competitions',
      ],
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      type: 'certification',
      icon: <FaAward />,
      title: 'Professional Certifications',
      organization: 'Various Platforms',
      period: '2020 - 2026',
      description:
        'Continuous learning through professional certifications and courses.',
      achievements: [
        'AWS Certified Solutions Architect (In Progress)',
        'Spring Professional Certification',
        'Docker & Kubernetes Masterclass',
        'Microservices Architecture Patterns',
      ],
      gradient: 'from-orange-500 to-red-500',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 particle-bg opacity-20" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Premium Section Header */}
          <motion.div variants={itemVariants} className="section-header">
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: 180 }}
              transition={{ duration: 0.7, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="text-6xl sm:text-7xl animate-float">💼</div>
            </motion.div>
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
              Experience & <span className="gradient-text-premium neon-glow">Education</span>
            </h2>
            
            <motion.div
              className="accent-line"
              initial={{ width: 0 }}
              animate={inView ? { width: 120 } : { width: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            
            <p className="subtitle mt-6">
              My professional journey and continuous learning path
            </p>
          </motion.div>

          {/* Premium Timeline */}
          <div className="relative max-w-6xl mx-auto">
            {/* Premium Vertical Line with Gradient */}
            <motion.div
              className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-secondary to-primary rounded-full"
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              style={{ transformOrigin: 'top' }}
            />

            {/* Timeline Items - Premium Design */}
            <div className="space-y-12 md:space-y-20">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`timeline-item group flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content Card - Premium */}
                  <div className={`flex-1 w-full ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <motion.div
                      className="glass-ultra p-7 sm:p-8 md:p-10 rounded-3xl hover:glow transition-all duration-500 border border-white/10 card-3d-premium"
                      whileHover={{ scale: 1.03, y: -8 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      {/* Gradient Background Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`} />
                      
                      <div className="relative z-10">
                        {/* Header with Icon */}
                        <div className="flex items-start gap-4 mb-5">
                          <motion.div
                            className={`text-3xl sm:text-4xl bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                            animate={{
                              rotate: [0, 10, -10, 0],
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            whileHover={{ scale: 1.3, rotate: 360 }}
                          >
                            {item.icon}
                          </motion.div>
                          
                          <div className="flex-1">
                            <h3 className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent mb-2`}>
                              {item.title}
                            </h3>
                            <p className="text-gray-400 text-base sm:text-lg font-medium">{item.organization}</p>
                          </div>
                        </div>

                        {/* Period Badge */}
                        <div className={`inline-flex items-center gap-2 px-5 py-2.5 glass-card rounded-2xl bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent font-bold text-sm sm:text-base mb-5`}>
                          <span>📅</span>
                          {item.period}
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 text-base sm:text-lg mb-6 leading-relaxed">
                          {item.description}
                        </p>

                        {/* Premium Achievements List */}
                        <ul className="space-y-3">
                          {item.achievements.map((achievement, i) => (
                            <motion.li
                              key={i}
                              className="flex items-start gap-3 group/item"
                              initial={{ opacity: 0, x: -20 }}
                              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 + i * 0.1 }}
                              whileHover={{ x: 5 }}
                            >
                              <span className={`text-xl mt-0.5 bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent group-hover/item:scale-125 transition-transform`}>
                                ▸
                              </span>
                              <span className="text-gray-400 text-sm sm:text-base group-hover/item:text-gray-300 transition-colors flex-1">
                                {achievement}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 pointer-events-none rounded-3xl" />
                    </motion.div>
                  </div>

                  {/* Premium Center Circle with enhanced effects */}
                  <div className="hidden md:block relative flex-shrink-0 z-20">
                    <motion.div
                      className={`relative w-20 h-20 rounded-full bg-gradient-to-br ${item.gradient} flex items-center justify-center text-3xl text-white shadow-premium-lg`}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                      transition={{ duration: 0.6, delay: index * 0.2, type: 'spring', stiffness: 200 }}
                      whileHover={{ scale: 1.3, rotate: 360 }}
                    >
                      <span className="relative z-10">{item.icon}</span>
                      
                      {/* Rotating border */}
                      <motion.div
                        className={`absolute inset-[-4px] rounded-full bg-gradient-to-r ${item.gradient} opacity-50 blur-md`}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                      />
                    </motion.div>
                    
                    {/* Pulsing Glow */}
                    <motion.div
                      className={`absolute inset-[-10px] rounded-full bg-gradient-to-r ${item.gradient} blur-2xl opacity-0 group-hover:opacity-60`}
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
