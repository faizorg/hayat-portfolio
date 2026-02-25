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
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 holographic opacity-10" />
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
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
              initial={{ scale: 0, rotate: -180 }}
              animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ duration: 0.7, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="text-6xl sm:text-7xl animate-float">🚀</div>
            </motion.div>
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
              Featured <span className="gradient-text-premium neon-glow">Projects</span>
            </h2>
            
            <motion.div
              className="accent-line"
              initial={{ width: 0 }}
              animate={inView ? { width: 120 } : { width: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            
            <p className="subtitle mt-6">
              Real-world enterprise applications showcasing my expertise
            </p>
          </motion.div>

          {/* Premium Projects Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                className="glass-ultra p-6 sm:p-7 rounded-3xl hover:glow transition-all duration-500 group relative overflow-hidden border border-white/10 card-3d-premium"
                whileHover={{ y: -12, scale: 1.02 }}
              >
                {/* Gradient Background Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Project Icons with Animation */}
                  <div className="flex gap-3 mb-5">
                    {project.icons.map((icon, i) => (
                      <motion.div
                        key={i}
                        className="relative"
                        animate={{
                          rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.3,
                        }}
                        whileHover={{ scale: 1.3, rotate: 360 }}
                      >
                        <div className={`text-3xl sm:text-4xl bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                          {icon}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Project Title */}
                  <h3 className={`text-xl sm:text-2xl font-bold mb-3 bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent group-hover:scale-105 transition-transform`}>
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm sm:text-base mb-5 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Premium Features List */}
                  <ul className="space-y-2.5 mb-5">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <motion.li
                        key={i}
                        className="text-xs sm:text-sm text-gray-400 flex items-start group/item"
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                      >
                        <span className="text-primary mr-2 flex-shrink-0 text-base group-hover/item:scale-125 transition-transform">✓</span>
                        <span className="line-clamp-2 group-hover/item:text-gray-300 transition-colors">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Premium Technology Badges */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <motion.span
                        key={tech}
                        className="badge badge-primary text-xs font-semibold"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="badge badge-secondary text-xs">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Premium Action Links */}
                  <div className="flex gap-4 pt-5 border-t border-white/10">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary hover:text-white transition-colors font-semibold group/link"
                      whileHover={{ scale: 1.08, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaGithub className="text-lg group-hover/link:rotate-12 transition-transform" />
                      <span className="text-sm">Code</span>
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-secondary hover:text-white transition-colors font-semibold group/link"
                      whileHover={{ scale: 1.08, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt className="text-base group-hover/link:rotate-12 transition-transform" />
                      <span className="text-sm">Details</span>
                    </motion.a>
                  </div>
                </div>
                
                {/* Shimmer Effect */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {/* Premium View More Section */}
          <motion.div variants={itemVariants} className="text-center mt-16 md:mt-20">
            <motion.a
              href="https://github.com/hayattarique"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium inline-flex items-center gap-3 px-8 py-5 md:px-10 md:py-6 text-base md:text-lg font-bold shadow-premium-lg"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub className="text-xl sm:text-2xl" />
              <span>View All Projects on GitHub</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
