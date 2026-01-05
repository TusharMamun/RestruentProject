'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const Reviews = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const reviews = [
    {
      name: 'Craig Bator',
      role: 'Food Blogger',
      avatar: '👨‍🍳',
      rating: 5,
      review: "Chef Marilyn's signature curry is hands-down the best I've ever had. The flavors are bold and unforgettable!"
    },
    {
      name: 'Lindsey Saris',
      role: 'Travel Chef Reviewer',
      avatar: '👩‍🍳',
      rating: 4.5,
      review: "Takahiro's sushi is pure perfection. So fresh, delicate, and beautifully presented — a five-star experience."
    },
    {
      name: 'Alexandra Lee',
      role: 'Master Chief Judge',
      avatar: '👩‍💼',
      rating: 5,
      review: 'The ambiance is amazing, and the food is even better! The grilled salmon was perfectly cooked. A must-try place!'
    },
    {
      name: 'Jason Wu',
      role: 'Food Blogger',
      avatar: '👨‍💼',
      rating: 5,
      review: 'The service was exceptional. From the moment we walked in, the staff made us feel like family.'
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(reviews.length / 2))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(reviews.length / 2)) % Math.ceil(reviews.length / 2))
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-yellow-400 text-xl">⭐</span>
      )
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-yellow-400 text-xl">⭐</span>
      )
    }

    return stars
  }

  return (
    <section className="py-16 md:py-24 bg-base-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            >
              Customer Feedback
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl text-gray-600 mb-8"
            >
              From career changes to dream jobs, here's how our restaurant helped create memorable experiences.
            </motion.p>

            {/* Navigation Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevSlide}
                className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Content - Reviews Carousel */}
          <div className="relative overflow-hidden">
            <motion.div
              animate={{ x: -currentSlide * 100 + '%' }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="flex"
            >
              {Array.from({ length: Math.ceil(reviews.length / 2) }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0 grid grid-cols-1 gap-6">
                  {reviews.slice(slideIndex * 2, slideIndex * 2 + 2).map((review, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        y: -5,
                        transition: { duration: 0.3 }
                      }}
                      className="card group cursor-pointer border-2 border-transparent hover:border-primary transition-all duration-300"
                    >
                      <div className="card-body">
                        {/* User Info */}
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-red-400 flex items-center justify-center text-xl">
                            {review.avatar}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{review.name}</h4>
                            <p className="text-sm text-gray-600">{review.role}</p>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="flex gap-1 mb-4">
                          {renderStars(review.rating)}
                        </div>

                        {/* Review Text */}
                        <p className="text-gray-600 leading-relaxed">
                          "{review.review}"
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </motion.div>

            {/* Slide Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: Math.ceil(reviews.length / 2) }).map((_, index) => (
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
      </div>
    </section>
  )
}

export default Reviews