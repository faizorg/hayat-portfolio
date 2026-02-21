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
    <section id="skills" className="py-16 md:py-20 relative">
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
              Tech <span className="gradient-text">Arsenal</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-4" />
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Comprehensive expertise across the full backend development stack
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="glass p-6 md:p-8 rounded-2xl hover:glow transition-all duration-300"
              >
                <h3 className={`text-xl sm:text-2xl font-bold mb-4 sm:mb-6 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>
                <div className="space-y-4 sm:space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span className={`text-xl sm:text-2xl bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                            {skill.icon}
                          </span>
                          <span className="text-gray-300 font-semibold text-sm sm:text-base">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-primary font-bold text-sm sm:text-base">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-dark rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            duration: 1,
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                            ease: 'easeOut',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills Tags */}
          <motion.div variants={itemVariants} className="mt-10 md:mt-12">
            <h3 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6 gradient-text">
              Also Experienced With
            </h3>
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 px-4">
              {[
                'Hibernate',
                'JPA',
                'REST APIs',
                'GraphQL',
                'Maven',
                'Gradle',
                'JUnit5',
                'Mockito',
                'SonarQube',
                'Swagger',
                'FreeMarker',
                'GitHub Actions',
                'Linux',
                'Nginx',
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 md:px-5 glass rounded-full text-xs sm:text-sm text-gray-300 hover:text-primary hover:glow transition-all duration-300"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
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

export default Skills
