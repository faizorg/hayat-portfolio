'use client'

import { useEffect, useState } from 'react'

const SmoothScroll = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentProgress = (window.scrollY / totalScroll) * 100
      setScrollProgress(currentProgress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-dark z-[9999]">
      <div
        className="h-full bg-gradient-to-r from-primary via-secondary to-primary transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}

export default SmoothScroll
