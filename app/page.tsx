'use client'

import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import ParticleBackground from '@/components/ParticleBackground'
import PageLoader from '@/components/PageLoader'
import SmoothScroll from '@/components/SmoothScroll'

// Lazy load below-fold components for better initial load performance
const About = dynamic(() => import('@/components/About'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})
const Skills = dynamic(() => import('@/components/Skills'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})
const Projects = dynamic(() => import('@/components/Projects'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})
const Experience = dynamic(() => import('@/components/Experience'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})
const Contact = dynamic(() => import('@/components/Contact'), {
  loading: () => <div className="min-h-screen" />,
  ssr: true,
})
const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: true,
})

export default function Home() {
  return (
    <>
      <PageLoader />
      <SmoothScroll />
      <main className="relative">
        <ParticleBackground />
        <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
