'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { useState } from 'react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [formStatus, setFormStatus] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setFormStatus('Thank you! I will get back to you soon.')
    setTimeout(() => setFormStatus(''), 5000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email',
      value: 'hayattarique3@gmail.com',
      link: 'mailto:hayattarique3@gmail.com',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      value: 'Hyderabad | Kolkata | Delhi',
      link: null,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <FaGithub />,
      title: 'GitHub',
      value: '@hayattarique',
      link: 'https://github.com/hayattarique',
      gradient: 'from-green-500 to-emerald-500',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 cta-section" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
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
              <div className="text-6xl sm:text-7xl animate-float">📬</div>
            </motion.div>
            
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
              Get In <span className="gradient-text-premium neon-glow">Touch</span>
            </h2>
            
            <motion.div
              className="accent-line"
              initial={{ width: 0 }}
              animate={inView ? { width: 120 } : { width: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            
            <p className="subtitle mt-6">
              Let's discuss how I can contribute to your team
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 max-w-6xl mx-auto">
            {/* Premium Contact Information */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="glass-ultra p-8 rounded-3xl border border-white/10">
                <h3 className="text-3xl sm:text-4xl font-bold mb-5 gradient-text-premium">
                  Let's Connect
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  I'm currently <span className="text-shine font-bold">looking for new opportunities</span> as a{' '}
                  <span className="gradient-text-premium font-semibold">Backend Developer</span>. 
                  Whether you have a question or just want to say hi, feel free to reach out!
                </p>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="status-dot online"></div>
                  <span className="text-green-400 font-semibold">Available for opportunities</span>
                </div>
              </div>

              {/* Premium Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    variants={itemVariants}
                    className="feature-card glass-ultra p-6 rounded-2xl hover:glow transition-all duration-500 group border border-white/10"
                    whileHover={{ scale: 1.03, x: 10 }}
                  >
                    {info.link ? (
                      <a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-5"
                      >
                        <motion.div
                          className={`text-4xl bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent`}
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
                          whileHover={{ scale: 1.3, rotate: 360 }}
                        >
                          {info.icon}
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-gray-400 text-sm mb-1 uppercase tracking-wider">{info.title}</h4>
                          <p className={`text-xl font-bold bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent truncate group-hover:scale-105 transition-transform`}>
                            {info.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-5">
                        <motion.div
                          className={`text-4xl bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent`}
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
                          {info.icon}
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="text-gray-400 text-sm mb-1 uppercase tracking-wider">{info.title}</h4>
                          <p className={`text-xl font-bold bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent`}>
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )}
                    
                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl" />
                  </motion.div>
                ))}
              </div>

              {/* Premium Social Links Section */}
              <motion.div variants={itemVariants} className="glass-card p-6 rounded-3xl border border-white/10">
                <h4 className="text-xl font-bold mb-5 gradient-text">
                  Follow Me
                </h4>
                <div className="flex gap-4">
                  {[
                    { icon: <FaGithub />, link: 'https://github.com/hayattarique', label: 'GitHub', color: 'hover:text-white' },
                    { icon: <FaLinkedin />, link: 'https://linkedin.com/in/tarique-hayat', label: 'LinkedIn', color: 'hover:text-blue-500' },
                    { icon: <FaTwitter />, link: 'https://twitter.com/hayattarique', label: 'Twitter', color: 'hover:text-blue-400' },
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`social-link w-14 h-14 text-2xl text-gray-400 ${social.color}`}
                      whileHover={{ scale: 1.15, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Premium Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="glass-ultra p-8 sm:p-10 rounded-3xl space-y-6 border border-white/10">
                <h3 className="text-2xl font-bold gradient-text-premium mb-6">Send a Message</h3>
                
                <div className="floating-label">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer"
                  />
                  <label htmlFor="name">Your Name</label>
                </div>

                <div className="floating-label">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer"
                  />
                  <label htmlFor="email">Your Email</label>
                </div>

                <div className="floating-label">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder=" "
                    className="peer"
                  />
                  <label htmlFor="subject">Subject</label>
                </div>

                <div className="floating-label">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder=" "
                    className="peer"
                  />
                  <label htmlFor="message">Your Message</label>
                </div>

                {formStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 glass-card border border-green-500/30 rounded-2xl text-green-400 text-center font-semibold"
                  >
                    ✓ {formStatus}
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  className="btn-premium w-full py-5 text-lg font-bold shadow-premium-lg"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center justify-center gap-3">
                    Send Message
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      ✉️
                    </motion.span>
                  </span>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
