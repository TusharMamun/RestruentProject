'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, threshold: 0.3 })
  
  const [counts, setCounts] = useState({
    experience: 0,
    dishes: 0,
    reviews: 0,
    customers: 0
  })

  const finalCounts = {
    experience: 8,
    dishes: 150,
    reviews: 1200,
    customers: 5000
  }

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const stepDuration = duration / steps

      Object.keys(finalCounts).forEach(key => {
        let current = 0
        const increment = finalCounts[key] / steps
        
        const timer = setInterval(() => {
          current += increment
          if (current >= finalCounts[key]) {
            current = finalCounts[key]
            clearInterval(timer)
          }
          setCounts(prev => ({ ...prev, [key]: Math.floor(current) }))
        }, stepDuration)
      })
    }
  }, [isInView])

  const stats = [
    {
      icon: '👨‍🍳',
      count: counts.experience,
      label: 'Years of Experience',
      suffix: '+'
    },
    {
      icon: '🍽️',
      count: counts.dishes,
      label: 'Dishes in Our Menu',
      suffix: '+'
    },
    {
      icon: '⭐',
      count: counts.reviews,
      label: 'Customer Reviews',
      suffix: '+'
    },
    {
      icon: '😊',
      count: counts.customers,
      label: 'Happy Customers',
      suffix: '+'
    }
  ]

  return (
    <section id="about" className="py-16 md:py-24 bg-base-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            About Us
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto mb-8"
          >
            Our achievement story stands as a powerful testament to teamwork and perseverance. 
            United, we have faced challenges, celebrated victories, and woven a narrative of growth and success.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <button className="btn btn-primary btn-lg group">
              Read More
              <motion.svg
                className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </button>
          </motion.div>
        </div>

        {/* Video/Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative mb-16"
        >
          <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-6xl mb-4">🏪</div>
                <p className="text-2xl font-semibold">Our Restaurant</p>
                <p className="text-lg opacity-90">A place where memories are made</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 bg-white rounded-2xl p-8 shadow-lg"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.count}{stat.suffix}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About