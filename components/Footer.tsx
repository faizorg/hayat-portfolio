'use client'

import { motion } from 'framer-motion'
import { FaHeart, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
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
    <footer className="relative py-10 md:py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-6 md:mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="sm:col-span-2 md:col-span-1"
          >
            <div className="mb-4">
              <Logo2 variant="full" size="md" />
            </div>
            <p className="text-gray-400 text-sm sm:text-base">
              Backend Developer specializing in building scalable enterprise
              solutions with Java, Spring Boot, and Cloud Technologies.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors text-sm sm:text-base"
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-primary">Connect</h4>
            <div className="flex gap-3 sm:gap-4 mb-4 sm:mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.link}
                  target={social.link.startsWith('http') ? '_blank' : undefined}
                  rel={social.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 sm:w-12 sm:h-12 glass rounded-full flex items-center justify-center text-lg sm:text-xl hover:glow transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-darker"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <p className="text-gray-400 text-sm sm:text-base">
              Available for freelance opportunities and full-time positions
            </p>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-6 md:pt-8 border-t border-gray-800 flex justify-center items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-gray-400 text-center text-xs sm:text-sm md:text-base">
            © {currentYear} Tarique Hayat. All rights reserved.
          </p>
        </motion.div>

        {/* Scroll to Top */}
        <motion.a
          href="#home"
          className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-lg sm:text-xl hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 z-40"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Scroll to top"
        >
          ↑
        </motion.a>
      </div>
    </footer>
  )
}

export default Footer
