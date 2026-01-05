'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const FAQ = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const faqs = [
    {
      question: 'Do you offer home delivery?',
      answer: 'Yes, we do! You can place your order directly through our website or via trusted food delivery platforms like Swiggy and Zomato. We ensure that all dishes are packed with care and delivered promptly, so you can enjoy restaurant-quality food in the comfort of your home.'
    },
    {
      question: 'How can I book a table?',
      answer: 'Booking a table is simple and quick. Just head over to our reservation page, choose your preferred date and time, and confirm your booking in a few clicks. You\'ll receive a confirmation instantly. Prefer to speak with someone? You can also call us directly.'
    },
    {
      question: 'What are your opening hours?',
      answer: 'We\'re open every day from 11:00 AM to 11:00 PM, offering both lunch and dinner service. On weekends, we also serve a special brunch menu from 10:00 AM to 1:00 PM. Holiday hours may vary, so be sure to check our website or follow us on social media for real-time updates and special announcements.'
    },
    {
      question: 'What are your payment options?',
      answer: 'We offer several payment options for your convenience, including credit/debit card payments, bank transfers, and online payment gateways. We also offer flexible payment plans for select travel packages.'
    },
    {
      question: 'Do you offer vegan options?',
      answer: 'Yes, we do! We offer a variety of vegan dishes that are both flavorful and satisfying. Our menu includes plant-based starters, mains, and even desserts.'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(faqs.length / 3))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(faqs.length / 3)) % Math.ceil(faqs.length / 3))
  }

  return (
    <section id="faq" className="py-16 md:py-24 bg-base-100 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-1/4 left-10 text-6xl opacity-5">❓</div>
      <div className="absolute top-1/3 right-10 text-6xl opacity-5">💡</div>
      <div className="absolute bottom-1/4 left-1/4 text-6xl opacity-5">🤔</div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto"
          >
            Leverage artificial intelligence algorithms to provide users with valuable insights
          </motion.p>
        </div>

        {/* FAQ Carousel */}
        <div className="relative">
          <div className="flex items-center gap-4">
            {/* Previous Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="hidden md:flex w-12 h-12 rounded-full bg-white border-2 border-primary text-primary items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            {/* FAQ Cards Container */}
            <div className="flex-1 overflow-hidden">
              <motion.div
                animate={{ x: -currentSlide * 100 + '%' }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="flex"
              >
                {Array.from({ length: Math.ceil(faqs.length / 3) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {faqs.slice(slideIndex * 3, slideIndex * 3 + 3).map((faq, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ 
                          y: -5,
                          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                          transition: { duration: 0.3 }
                        }}
                        className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100 hover:border-primary transition-all duration-300 group"
                      >
                        <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                          ❓
                        </div>
                        
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          {faq.question}
                        </h3>
                        
                        <p className="text-gray-600 text-sm leading-relaxed mb-6">
                          {faq.answer}
                        </p>
                        
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex items-center justify-center gap-2 text-primary font-medium cursor-pointer group/link"
                        >
                          <span className="text-sm">Learn more</span>
                          <motion.svg
                            className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </motion.svg>
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Next Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              className="hidden md:flex w-12 h-12 rounded-full bg-primary text-white items-center justify-center hover:bg-orange-600 transition-all duration-300 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-white border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-orange-600 transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: Math.ceil(faqs.length / 3) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'bg-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ