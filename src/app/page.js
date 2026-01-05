'use client'

import { motion } from 'framer-motion'
import About from '../components/About'
import Contact from '../components/Contact'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import Reviews from '../components/Reviews'
import ScrollToTop from '../components/ScrollToTop'
import Services from '../components/Services'
import Team from '../components/Team'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-base-100"
    >
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Reviews />
        <Team />
        <Contact />
        <FAQ />
      </main>
      <Footer />
      <ScrollToTop />
    </motion.div>
  )
}