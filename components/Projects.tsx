'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt, FaDocker, FaAws } from 'react-icons/fa'
import { SiSpringboot } from 'react-icons/si'
import { SiReact } from 'react-icons/si'
import { SiAngular } from 'react-icons/si'
import { SiApachekafka as SiKafka } from 'react-icons/si'

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'Real Estate ERP System',
      description:
        'Full-stack enterprise resource planning system for real estate management with microservices architecture, featuring property management, client tracking, and automated reporting.',
      technologies: ['Spring Boot', 'Spring Cloud', 'React', 'PostgreSQL', 'Docker', 'AWS'],
      icons: [<SiSpringboot />, <SiReact />, <FaDocker />, <FaAws />],
      features: [
        'Microservices architecture with API Gateway',
        'Real-time property tracking and analytics',
        'Role-based access control (RBAC)',
        'Automated email notifications',
      ],
      gradient: 'from-blue-500 to-cyan-500',
      github: 'https://github.com/hayattarique',
    },
    {
      title: 'Dynamic Mailing System',
      description:
        'Scalable email service using FreeMarker templates for dynamic content generation, supporting bulk emails, scheduling, and delivery tracking with high throughput.',
      technologies: ['Spring Boot', 'FreeMarker', 'SMTP', 'Docker', 'Redis'],
      icons: [<SiSpringboot />, <FaDocker />],
      features: [
        'Template-based email generation',
        'Scheduled and bulk email support',
        'Delivery status tracking',
        'Redis caching for performance',
      ],
      gradient: 'from-purple-500 to-pink-500',
      github: 'https://github.com/hayattarique',
    },
    {
      title: 'Kafka Microservices',
      description:
        'Event-driven microservices architecture implementing producer-consumer patterns with Apache Kafka for real-time data streaming and asynchronous communication.',
      technologies: ['Spring Boot', 'Kafka', 'Docker', 'Zookeeper', 'Avro'],
      icons: [<SiSpringboot />, <SiKafka />, <FaDocker />],
      features: [
        'Event-driven architecture',
        'Real-time data streaming',
        'Fault-tolerant message processing',
        'Multiple consumer groups',
      ],
      gradient: 'from-green-500 to-emerald-500',
      github: 'https://github.com/hayattarique',
    },
    {
      title: 'AWS Cloud Deployer',
      description:
        'Comprehensive CI/CD pipeline setup for automated deployment to AWS cloud infrastructure using Jenkins, Docker containers, and infrastructure as code.',
      technologies: ['Jenkins', 'Docker', 'AWS EC2', 'S3', 'RDS', 'GitHub Actions'],
      icons: [<FaDocker />, <FaAws />],
      features: [
        'Automated CI/CD pipeline',
        'Blue-green deployment strategy',
        'Infrastructure as Code (IaC)',
        'Automated testing and quality gates',
      ],
      gradient: 'from-orange-500 to-red-500',
      github: 'https://github.com/hayattarique',
    },
    {
      title: 'Spring Cloud Config Service',
      description:
        'Centralized configuration management system for microservices using Spring Cloud Config Server, enabling dynamic configuration updates without restarts.',
      technologies: ['Spring Cloud', 'Git', 'Docker', 'Kubernetes', 'Vault'],
      icons: [<SiSpringboot />, <FaDocker />],
      features: [
        'Centralized configuration management',
        'Environment-specific configs',
        'Dynamic config refresh',
        'Encrypted sensitive data',
      ],
      gradient: 'from-indigo-500 to-purple-500',
      github: 'https://github.com/hayattarique/spring-cloud',
    },
    {
      title: 'Microservices API Gateway',
      description:
        'Custom API Gateway implementation with rate limiting, authentication, request routing, and load balancing for microservices ecosystem.',
      technologies: ['Spring Cloud Gateway', 'Redis', 'JWT', 'Docker', 'Kubernetes'],
      icons: [<SiSpringboot />, <FaDocker />],
      features: [
        'Intelligent request routing',
        'Rate limiting and throttling',
        'JWT-based authentication',
        'Circuit breaker pattern',
      ],
      gradient: 'from-pink-500 to-rose-500',
      github: 'https://github.com/hayattarique',
    },
  ]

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
        duration: 0.6,
      },
    },
  }

  return (
    <section id="projects" className="py-16 md:py-20 relative">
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
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-4" />
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Real-world enterprise applications showcasing my expertise
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                className="glass p-5 sm:p-6 rounded-2xl hover:glow transition-all duration-300 group"
                whileHover={{ y: -10 }}
              >
                {/* Project Icons */}
                <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4">
                  {project.icons.map((icon, i) => (
                    <motion.div
                      key={i}
                      className={`text-2xl sm:text-3xl bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}
                      animate={{
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.2,
                      }}
                    >
                      {icon}
                    </motion.div>
                  ))}
                </div>

                {/* Project Title */}
                <h3 className={`text-xl sm:text-2xl font-bold mb-2 sm:mb-3 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm sm:text-base mb-3 sm:mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Features */}
                <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
                  {project.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="text-xs sm:text-sm text-gray-400 flex items-start">
                      <span className="text-primary mr-2 flex-shrink-0">✓</span>
                      <span className="line-clamp-2">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 sm:px-3 py-1 bg-dark rounded-full text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4 border-t border-gray-700">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaGithub />
                    <span className="text-sm">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:text-secondary transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaExternalLinkAlt />
                    <span className="text-sm">Details</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More */}
          <motion.div variants={itemVariants} className="text-center mt-10 md:mt-12">
            <motion.a
              href="https://github.com/hayattarique"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 glass rounded-full font-semibold text-sm sm:text-base hover:glow transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub className="text-lg sm:text-xl" />
              <span className="hidden sm:inline">View All Projects on GitHub</span>
              <span className="sm:hidden">View All on GitHub</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
