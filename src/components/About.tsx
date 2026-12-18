import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Mail, Phone } from 'lucide-react';
import { useCodingStats } from '../context/useCodingStats';

const formatStat = (value: number | undefined, loading: boolean): string =>
  loading ? 'Loading…' : value === undefined ? '—' : new Intl.NumberFormat().format(value);

const About: React.FC = () => {
  const { profiles, loading } = useCodingStats();
  const problemCount = profiles
    .filter((profile) => profile.platform !== 'github')
    .reduce((total, profile) => total + (profile.totalSolved ?? 0), 0);

  return (
    <section id="about" className="bg-gray-50 py-14 dark:bg-gray-800 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
            <div className="space-y-6">
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I'm a passionate B.Tech student specializing in Electronics and Communication Engineering 
                at Aditya College of Engineering and Technology. My journey in technology spans across 
                full-stack development, competitive programming, and problem-solving.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                With a strong foundation in multiple programming languages and frameworks, I enjoy 
                creating innovative solutions and continuously learning new technologies. I've solved 
                {' '}{formatStat(problemCount, loading)} problems across coding platforms and actively participate in coding competitions.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mt-8">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <GraduationCap className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Education</h3>
                    <p className="text-gray-600 dark:text-gray-300">B.Tech ECE</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <MapPin className="text-purple-600 dark:text-purple-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">College</h3>
                    <p className="text-gray-600 dark:text-gray-300">ACET</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                    <Mail className="text-green-600 dark:text-green-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Email</h3>
                    <p className="text-gray-600 dark:text-gray-300">sudheer13ks@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                    <Phone className="text-orange-600 dark:text-orange-400" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">Phone</h3>
                    <p className="text-gray-600 dark:text-gray-300">+91 8885711813</p>
                  </div>
                </div>
              </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;