'use client'

import { useState, useEffect } from 'react'

/**
 * Custom hook to detect mobile devices
 * @param breakpoint - Width in pixels to consider as mobile (default: 768)
 * @returns boolean - true if viewport width is less than breakpoint
 */
export const useMobile = (breakpoint: number = 768): boolean => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < breakpoint)
    }

    // Initial check
    checkMobile()

    // Listen for resize events
    window.addEventListener('resize', checkMobile, { passive: true })

    return () => window.removeEventListener('resize', checkMobile)
  }, [breakpoint])

  return isMobile
}
