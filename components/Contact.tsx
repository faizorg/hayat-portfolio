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
    <section id="contact" className="py-16 md:py-20 relative">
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
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-4" />
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-4">
              Let's discuss how I can contribute to your team
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Information */}
            <motion.div variants={itemVariants} className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 gradient-text">
                  Let's Connect
                </h3>
                <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8">
                  I'm currently looking for new opportunities as a Backend
                  Developer. Whether you have a question or just want to say
                  hi, feel free to reach out!
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-3 sm:space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    variants={itemVariants}
                    className="glass p-4 sm:p-6 rounded-2xl hover:glow transition-all duration-300"
                    whileHover={{ scale: 1.02, x: 10 }}
                  >
                    {info.link ? (
                      <a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3 sm:gap-4"
                      >
                        <motion.div
                          className={`text-3xl sm:text-4xl bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent flex-shrink-0`}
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
                          {info.icon}
                        </motion.div>
                        <div className="min-w-0">
                          <h4 className="text-gray-400 text-xs sm:text-sm">{info.title}</h4>
                          <p className={`text-base sm:text-lg font-semibold bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent truncate`}>
                            {info.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 sm:gap-4">
                        <motion.div
                          className={`text-3xl sm:text-4xl bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent flex-shrink-0`}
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
                          {info.icon}
                        </motion.div>
                        <div className="min-w-0">
                          <h4 className="text-gray-400 text-xs sm:text-sm">{info.title}</h4>
                          <p className={`text-base sm:text-lg font-semibold bg-gradient-to-r ${info.gradient} bg-clip-text text-transparent`}>
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <motion.div variants={itemVariants}>
                <h4 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-gray-300">
                  Follow Me
                </h4>
                <div className="flex gap-3 sm:gap-4">
                  {[
                    { icon: <FaGithub />, link: 'https://github.com/hayattarique' },
                    { icon: <FaLinkedin />, link: 'https://linkedin.com/in/tarique-hayat' },
                    { icon: <FaTwitter />, link: 'https://twitter.com/hayattarique' },
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 sm:w-14 sm:h-14 glass rounded-full flex items-center justify-center text-xl sm:text-2xl hover:glow transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-dark"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={`Social link ${index + 1}`}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <form onSubmit={handleSubmit} className="glass p-6 sm:p-8 rounded-2xl space-y-4 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2 text-sm sm:text-base">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark border border-gray-700 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-sm sm:text-base"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2 text-sm sm:text-base">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark border border-gray-700 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-sm sm:text-base"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-300 mb-2 text-sm sm:text-base">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark border border-gray-700 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-sm sm:text-base"
                    placeholder="Job Opportunity"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2 text-sm sm:text-base">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-dark border border-gray-700 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all resize-none text-sm sm:text-base"
                    placeholder="Tell me about the opportunity..."
                  />
                </div>

                {formStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 sm:p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-400 text-center text-sm sm:text-base"
                  >
                    {formStatus}
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  className="w-full py-3 sm:py-4 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold text-sm sm:text-base hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-dark"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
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
