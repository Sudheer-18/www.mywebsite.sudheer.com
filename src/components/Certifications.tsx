import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certifications = [
  {
    title: 'Java IT Specialist',
    issuer: 'Credly badge',
    description: 'IT Specialist certification in Java programming.',
    color: 'from-orange-500 to-red-600'
  },
  {
    title: 'JavaScript IT Specialist',
    issuer: 'Credly badge',
    description: 'IT Specialist certification in JavaScript programming.',
    color: 'from-yellow-500 to-amber-600'
  },
  {
    title: 'Python Certification',
    issuer: 'Cisco Networking Academy',
    description: 'Python programming certification from Cisco Networking Academy.',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    title: 'CCNA',
    issuer: 'Cisco Networking Academy',
    description: 'Cisco Certified Network Associate certification.',
    color: 'from-green-500 to-teal-600'
  }
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="bg-white py-14 dark:bg-gray-900 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="mx-auto max-w-2xl text-base text-gray-600 dark:text-gray-300 sm:text-lg">
            Professional certifications that validate my technical expertise and commitment to continuous learning
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, rotateY: 5 }}
              className="group relative min-w-0 overflow-hidden rounded-2xl bg-white shadow-xl transition-all duration-300 hover:shadow-2xl dark:bg-gray-800"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative p-5 sm:p-8">
                <div className="flex items-start justify-between mb-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`p-3 rounded-xl bg-gradient-to-br ${cert.color} text-white shadow-lg`}
                  >
                    <Award size={24} />
                  </motion.div>
                  <span className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                    Earned
                  </span>
                </div>

                <h3 className="mb-2 break-words text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
                  {cert.title}
                </h3>

                <div className="flex items-center space-x-2 mb-4">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Issued by:
                  </span>
                  <span className={`text-sm font-semibold bg-gradient-to-r ${cert.color} bg-clip-text text-transparent`}>
                    {cert.issuer}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>

              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-bl-3xl"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-3xl"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;