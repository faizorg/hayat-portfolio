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
    <section id="experience" className="py-16 md:py-20 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Experience & <span className="gradient-text">Education</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-4" />
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              My professional journey and continuous learning path
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-secondary to-primary" />

            {/* Timeline Items */}
            <div className="space-y-8 md:space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`flex flex-col md:flex-row items-center gap-6 md:gap-8 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1 w-full">
                    <motion.div
                      className="glass p-5 sm:p-6 rounded-2xl hover:glow transition-all duration-300"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      {/* Header */}
                      <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                        <motion.div
                          className={`text-2xl sm:text-3xl bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                          animate={{
                            rotate: [0, 10, -10, 0],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        >
                          {item.icon}
                        </motion.div>
                        <div>
                          <h3 className={`text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                            {item.title}
                          </h3>
                          <p className="text-gray-400 text-sm sm:text-base">{item.organization}</p>
                        </div>
                      </div>

                      {/* Period */}
                      <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-dark rounded-full text-primary font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
                        {item.period}
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 text-sm sm:text-base mb-3 sm:mb-4">{item.description}</p>

                      {/* Achievements */}
                      <ul className="space-y-1.5 sm:space-y-2">
                        {item.achievements.map((achievement, i) => (
                          <motion.li
                            key={i}
                            className="text-gray-400 text-xs sm:text-sm flex items-start"
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
                          >
                            <span className="text-primary mr-2">▸</span>
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Center Circle */}
                  <div className="hidden md:block relative flex-shrink-0">
                    <motion.div
                      className={`w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-r ${item.gradient} flex items-center justify-center text-xl md:text-2xl text-white shadow-lg`}
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      {item.icon}
                    </motion.div>
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.gradient} blur-xl opacity-50`}
                      animate={{
                        scale: [1, 1.3, 1],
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

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="text-center mt-12 md:mt-16">
            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-4 sm:mb-6 px-4">
              Interested in my detailed work history?
            </p>
            <motion.a
              href="mailto:hayattarique3@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-primary to-secondary rounded-full font-semibold text-sm sm:text-base hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Request Full Resume
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
