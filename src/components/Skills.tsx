import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Cloud,
  Code,
  Cpu,
  Database,
  Globe,
  Server,
  Settings,
  Terminal,
  Users,
  Zap
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: Code,
    skills: ['Java', 'Python', 'C++', 'C', 'JavaScript', 'SQL'],
    gradient: 'from-blue-500 to-cyan-600'
  },
  {
    title: 'Frontend',
    icon: Globe,
    skills: ['HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS', 'React.js', 'Next.js', 'React Native'],
    gradient: 'from-green-500 to-emerald-600'
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Spring Boot', 'Node.js', 'Express.js', 'FastAPI'],
    gradient: 'from-purple-500 to-indigo-600'
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
    gradient: 'from-orange-500 to-red-600'
  },
  {
    title: 'AI/ML',
    icon: Cpu,
    skills: [
      'Linear Regression',
      'Logistic Regression',
      'Decision Trees',
      'Random Forest',
      'SVM',
      'KNN',
      'LLM Integration',
      'Prompt Engineering'
    ],
    gradient: 'from-violet-500 to-purple-700'
  },
  {
    title: 'AI Tools',
    icon: Zap,
    skills: ['ChatGPT', 'Claude', 'GitHub Copilot'],
    gradient: 'from-amber-500 to-orange-600'
  },
  {
    title: 'API Development & Testing',
    icon: Settings,
    skills: ['REST APIs', 'Postman', 'Thunder Client'],
    gradient: 'from-pink-500 to-rose-600'
  },
  {
    title: 'Performance Testing',
    icon: Activity,
    skills: ['k6', 'Load Testing', 'API Performance Analysis'],
    gradient: 'from-teal-500 to-cyan-600'
  },
  {
    title: 'DevOps & Tools',
    icon: Cloud,
    skills: ['Git', 'GitHub', 'Docker', 'CI/CD'],
    gradient: 'from-sky-500 to-blue-700'
  },
  {
    title: 'Core CS',
    icon: Terminal,
    skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'SDLC'],
    gradient: 'from-indigo-500 to-violet-700'
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: [
      'Problem-Solving',
      'Analytical Thinking',
      'Communication',
      'Team Collaboration',
      'Adaptability',
      'Time Management'
    ],
    gradient: 'from-rose-500 to-pink-700'
  }
];

const Skills: React.FC = () => (
  <section id="skills" className="py-14 sm:py-20 bg-white dark:bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-14"
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Technical Skills
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Technologies, technical foundations, and collaborative strengths
        </p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
        {skillCategories.map((category, index) => (
          <motion.article
            key={category.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
            viewport={{ once: true }}
            whileHover={{ y: -3 }}
            className="min-w-0 rounded-2xl bg-gray-50 p-5 shadow-md transition-shadow hover:shadow-lg dark:bg-gray-800 sm:p-6"
          >
            <div className="mb-5 flex min-w-0 items-center gap-3">
              <div className={`shrink-0 rounded-xl bg-gradient-to-br ${category.gradient} p-3 text-white`}>
                <category.icon size={22} />
              </div>
              <h3 className="min-w-0 text-lg font-bold leading-tight text-gray-900 dark:text-white sm:text-xl">
                {category.title}
              </h3>
            </div>

            <ul className="grid grid-cols-2 gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className="min-w-0 break-words rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-xs font-medium leading-snug text-gray-700 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 sm:text-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
