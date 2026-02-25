'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import Logo2 from './Logo2'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: <FaGithub />, link: 'https://github.com/hayattarique', label: 'GitHub' },
    { icon: <FaLinkedin />, link: 'https://linkedin.com/in/tarique-hayat', label: 'LinkedIn' },
    { icon: <FaEnvelope />, link: 'mailto:hayattarique3@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="relative py-12 md:py-16 overflow-hidden">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-darker via-dark-900 to-darker" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <Logo2 variant="full" size="md" />
            </div>
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              <span className="gradient-text-premium font-bold">Backend Developer</span> specializing in building{' '}
              <span className="text-primary font-semibold">scalable enterprise solutions</span> with Java, Spring Boot, and Cloud Technologies.
            </p>
            
            <div className="flex items-center gap-3">
              <div className="status-dot online"></div>
              <span className="text-green-400 font-semibold text-sm">Available for opportunities</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xl font-bold mb-5 gradient-text">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-base group flex items-center gap-2"
                    whileHover={{ x: 5 }}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                  >
                    <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">▸</span>
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold mb-5 gradient-text">Connect</h4>
            
            {/* Social Links */}
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.link}
                  target={social.link.startsWith('http') ? '_blank' : undefined}
                  rel={social.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="social-link w-12 h-12 text-xl"
                  whileHover={{ scale: 1.15, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Let's build something amazing together!
            </p>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="divider my-8">
          <span className="text-gray-500">✨</span>
        </div>

        {/* Footer Credit */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-gray-400 text-sm">
            Designed and developed by <span className="gradient-text-premium font-semibold">Tarique Hayat</span>
          </p>
        </motion.div>

        {/* Premium Scroll to Top Button */}
        <motion.a
          href="#home"
          className="fixed bottom-8 right-8 w-14 h-14 glass-ultra rounded-2xl flex items-center justify-center text-2xl hover:glow transition-all duration-300 z-50 border border-white/10 group"
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          aria-label="Scroll to top"
        >
          <motion.span
            className="gradient-text-premium font-bold"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ↑
          </motion.span>
          
          {/* Glow effect on hover */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-20 blur-xl transition-opacity" />
        </motion.a>
      </div>
    </footer>
  )
}

export default Footer
