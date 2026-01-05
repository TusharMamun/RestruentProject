'use client'

import { motion } from 'framer-motion'

const Team = () => {
  const teamMembers = [
    {
      name: 'Cheyenne Workman',
      role: 'Head Chef',
      description: 'A visionary leader driving innovation and collaboration.',
      avatar: '👨‍🍳',
      specialty: 'Italian Cuisine'
    },
    {
      name: 'Corey Rosser',
      role: 'Kitchen Manager',
      description: 'Leading teams to build smart, scalable solutions.',
      avatar: '👩‍🍳',
      specialty: 'Asian Fusion'
    },
    {
      name: 'Marilyn Westervelt',
      role: 'Sous Chef',
      description: 'Crafting intuitive and engaging user experiences.',
      avatar: '👨‍🍳',
      specialty: 'French Cuisine'
    },
    {
      name: 'Ryan Passaquindici Arcand',
      role: 'Culinary Director',
      description: 'Bringing designs to life with seamless interfaces.',
      avatar: '👩‍🍳',
      specialty: 'Modern American'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section id="team" className="py-16 md:py-24 bg-base-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          >
            Get to Know Our Amazing Team
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto"
          >
            Meet the Passionate Experts Behind Our Success and Learn More About Their Roles.
          </motion.p>
        </div>

        {/* Team Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, threshold: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="card group cursor-pointer border-2 border-transparent hover:border-primary transition-all duration-300"
            >
              {/* Avatar Section */}
              <div className="relative bg-gradient-to-br from-orange-100 to-red-100 pt-8 pb-4 flex flex-col items-center rounded-t-xl">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg mb-4"
                >
                  {member.avatar}
                </motion.div>
                
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                  {member.specialty}
                </div>
              </div>
              
              <div className="card-body text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                
                <div className="w-12 h-px bg-primary mx-auto mb-4"></div>
                
                <div className="space-y-2">
                  <p className="font-medium text-primary">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>

                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="flex justify-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm hover:bg-orange-600 transition-colors"
                  >
                    📧
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm hover:bg-orange-600 transition-colors"
                  >
                    📱
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm hover:bg-orange-600 transition-colors"
                  >
                    🌐
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Want to Join Our Team?
            </h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              We're always looking for passionate individuals who share our love for exceptional food and service.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary"
            >
              View Open Positions
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Team