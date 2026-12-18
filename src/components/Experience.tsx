import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, Globe } from 'lucide-react';

const Experience: React.FC = () => {
  const internships = [
    {
      role: 'Junior Developer',
      company: 'Technical Hub Pvt. Ltd.',
      duration: 'June 2024 – June 2025',
      location: 'Surampalem, Andhra Pradesh',
      description: 'Worked on developing and maintaining full-stack web applications, contributing to frontend development, backend integration, REST API development, and database management.',
      highlights: [
        'Developed and maintained web applications using React.js, JavaScript, Express.js, and Spring Boot.',
        'Built and integrated REST APIs and connected frontend components with backend services.',
        'Worked with MySQL and MongoDB for database operations, query optimization, and data management.',
        'Contributed to projects including a Blood Donation System and an AI-powered Student Performance Tracker.',
        'Improved backend/API response performance by 22% through query optimization and testing.',
        'Used Postman for API testing and Git/GitHub for version control and team collaboration.',
        'Supported application deployment and CI/CD workflows.'
      ],
      icon: Code,
      color: 'from-orange-500 to-red-600'
    },
    {
      role: 'AI/ML Intern',
      company: 'SmartBridge',
      duration: 'May 2025 – July 2025',
      location: 'Virtual Internship',
      description: null,
      highlights: [
        'Worked on practical applications of Artificial Intelligence and Machine Learning.',
        'Explored ML concepts, model workflows, and real-world AI use cases.',
        'Used Python and FastAPI for backend development and AI model integration.',
        'Worked on integrating existing machine learning models into application workflows.',
        'Gained hands-on experience in building and understanding AI-powered applications.'
      ],
      icon: Globe,
      color: 'from-blue-500 to-cyan-600'
    }
  ];

  return (
    <section id="experience" className="bg-gray-50 py-14 dark:bg-gray-800 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="mx-auto max-w-2xl text-base text-gray-600 dark:text-gray-300 sm:text-lg">
            Professional roles that have shaped my technical skills and full-stack development experience
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {internships.map((internship, index) => (
            <motion.article
              key={internship.role}
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: index * 0.18,
                ease: [0.22, 1, 0.36, 1]
              }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -8, scale: 1.015 }}
              className="group h-full"
            >
              <div className="h-full rounded-2xl bg-white p-5 shadow-xl transition-all duration-300 group-hover:shadow-2xl dark:bg-gray-900 sm:p-8">
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                  <motion.div
                    initial={{ rotate: -12, scale: 0.8 }}
                    whileInView={{ rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.18 + 0.25 }}
                    whileHover={{ rotate: 6, scale: 1.08 }}
                    className={`shrink-0 rounded-xl bg-gradient-to-br ${internship.color} p-3 text-white shadow-lg`}
                  >
                    <internship.icon size={24} />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                      {internship.role}
                    </h3>
                    <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <Briefcase size={16} className="text-gray-500 dark:text-gray-400" />
                      <span className="font-medium text-gray-600 dark:text-gray-300">
                        {internship.company}
                      </span>
                      <span className="text-gray-400 dark:text-gray-500">•</span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {internship.duration}
                      </span>
                      <span className="text-gray-400 dark:text-gray-500">•</span>
                      <span className="text-gray-500 dark:text-gray-400">
                        {internship.location}
                      </span>
                    </div>
                    {internship.description && (
                      <p className="mb-4 leading-relaxed text-gray-600 dark:text-gray-300">
                        {internship.description}
                      </p>
                    )}
                    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                      {internship.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 leading-relaxed">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"></span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;