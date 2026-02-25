'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaJava, FaAws, FaDocker, FaGitAlt } from 'react-icons/fa'
import { SiSpring } from 'react-icons/si'
import { SiSpringboot } from 'react-icons/si'
import { SiKubernetes } from 'react-icons/si'
import { SiJenkins } from 'react-icons/si'
import { SiApachekafka } from 'react-icons/si'
import { SiPostgresql } from 'react-icons/si'
import { SiMongodb } from 'react-icons/si'
import { SiRedis } from 'react-icons/si'
import { SiPostman } from 'react-icons/si'
import { SiSwagger } from 'react-icons/si'
import { SiAngular } from 'react-icons/si'
import { SiTypescript } from 'react-icons/si'

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Backend Development',
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'Java', icon: <FaJava />, level: 95 },
        { name: 'Spring Boot', icon: <SiSpringboot />, level: 90 },
        { name: 'Spring Cloud', icon: <SiSpring />, level: 85 },
        { name: 'Microservices', icon: <SiSpring />, level: 88 },
      ],
    },
    {
      title: 'Cloud & DevOps',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Docker', icon: <FaDocker />, level: 90 },
        { name: 'Kubernetes', icon: <SiKubernetes />, level: 75 },
        { name: 'AWS', icon: <FaAws />, level: 85 },
        { name: 'Jenkins', icon: <SiJenkins />, level: 88 },
      ],
    },
    {
      title: 'Databases & Messaging',
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'PostgreSQL', icon: <SiPostgresql />, level: 85 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 80 },
        { name: 'Redis', icon: <SiRedis />, level: 75 },
        { name: 'Kafka', icon: <SiApachekafka />, level: 82 },
      ],
    },
    {
      title: 'Tools & Frontend',
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Git', icon: <FaGitAlt />, level: 90 },
        { name: 'Postman', icon: <SiPostman />, level: 92 },
        { name: 'Angular', icon: <SiAngular />, level: 70 },
        { name: 'TypeScript', icon: <SiTypescript />, level: 75 },
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 particle-bg opacity-30" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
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
              <div className="text-6xl sm:text-7xl animate-float">⚡</div>
            </motion.div>
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
              Tech <span className="gradient-text-premium neon-glow">Arsenal</span>
            </h2>
            
            <motion.div
              className="accent-line"
              initial={{ width: 0 }}
              animate={inView ? { width: 120 } : { width: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            
            <p className="subtitle mt-6">
              Comprehensive expertise across the full backend development stack
            </p>
          </motion.div>

          {/* Premium Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="feature-card glass-ultra p-8 md:p-10 rounded-3xl hover:glow transition-all duration-500 group border border-white/10"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-2 h-16 rounded-full bg-gradient-to-b ${category.color}`} />
                  <h3 className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                    {category.title}
                  </h3>
                </div>
                
                {/* Skills List */}
                <div className="space-y-8">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name} className="group/skill">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-4">
                          <motion.span
                            className={`text-3xl sm:text-4xl bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            transition={{ duration: 0.5 }}
                          >
                            {skill.icon}
                          </motion.span>
                          <span className="text-white font-bold text-base sm:text-lg group-hover/skill:text-primary transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        <motion.span
                          className={`text-primary font-bold text-lg sm:text-xl bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}
                          initial={{ scale: 0 }}
                          animate={inView ? { scale: 1 } : { scale: 0 }}
                          transition={{ delay: categoryIndex * 0.2 + skillIndex * 0.15, type: 'spring' }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      
                      {/* Premium Progress Bar */}
                      <div className="relative w-full h-3 bg-dark-800 rounded-full overflow-hidden">
                        <motion.div
                          className={`skill-bar-fill bg-gradient-to-r ${category.color}`}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1.2,
                            delay: categoryIndex * 0.2 + skillIndex * 0.15,
                            ease: [0.4, 0, 0.2, 1],
                          }}
                        >
                          {/* Glow effect on bar */}
                          <div className={`absolute inset-0 bg-gradient-to-r ${category.color} blur-sm opacity-50`} />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Premium Additional Skills Tags */}
          <motion.div variants={itemVariants} className="mt-16 md:mt-20">
            <div className="glass-ultra p-8 md:p-12 rounded-3xl border border-white/10">
              <motion.h3
                className="text-2xl sm:text-3xl font-bold text-center mb-8 gradient-text-premium"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.8 }}
              >
                Also Experienced With
              </motion.h3>
              
              <div className="flex flex-wrap justify-center gap-4 md:gap-5 px-4">
                {[
                  { name: 'Hibernate', icon: '🔗' },
                  { name: 'JPA', icon: '📊' },
                  { name: 'REST APIs', icon: '🌐' },
                  { name: 'GraphQL', icon: '📈' },
                  { name: 'Maven', icon: '📦' },
                  { name: 'Gradle', icon: '🔧' },
                  { name: 'JUnit5', icon: '✅' },
                  { name: 'Mockito', icon: '🧪' },
                  { name: 'SonarQube', icon: '🔍' },
                  { name: 'Swagger', icon: '📝' },
                  { name: 'FreeMarker', icon: '📄' },
                  { name: 'GitHub Actions', icon: '⚙️' },
                  { name: 'Linux', icon: '🐧' },
                  { name: 'Nginx', icon: '🚀' },
                ].map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    className="badge badge-primary glass-card px-5 py-3 md:px-6 md:py-3.5 text-sm sm:text-base font-semibold hover:scale-110 hover:glow transition-all duration-300 cursor-pointer"
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0, rotate: -180 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.9 + index * 0.05,
                      type: 'spring',
                      stiffness: 200
                    }}
                    whileHover={{ scale: 1.15, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mr-2">{tech.icon}</span>
                    {tech.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
