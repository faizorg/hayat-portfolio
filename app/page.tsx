'use client'

import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ParticleBackground from '@/components/ParticleBackground'
import PageLoader from '@/components/PageLoader'
import SmoothScroll from '@/components/SmoothScroll'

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
