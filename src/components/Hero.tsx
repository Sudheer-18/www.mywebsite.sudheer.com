import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Github, Linkedin, ExternalLink, Code2 } from 'lucide-react';
import { useCodingStats } from '../context/useCodingStats';

const roles = ['B.Tech ECE Student', 'Full Stack Developer', 'Problem Solver', 'Tech Enthusiast'];

const Hero: React.FC = () => {
  const { profiles, loading } = useCodingStats();
  const [displayText, setDisplayText] = useState('');
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const problemsSolved = profiles
    .filter((profile) => profile.platform !== 'github')
    .reduce((total, profile) => total + (profile.totalSolved ?? 0), 0);
  const githubCommits = profiles.find((profile) => profile.platform === 'github')?.totalCommits;
  const formatStat = (value: number | undefined): string =>
    loading ? '…' : value === undefined ? '—' : new Intl.NumberFormat().format(value);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else if (isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, currentRoleIndex, isDeleting]);

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Sudheer-18', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/sudheer-kosireddi', label: 'LinkedIn' },
    { icon: ExternalLink, href: 'https://vercel.com/sudheers-projects-64763531/sudheer_portfoilo', label: 'Portfolio' },
    { icon: Code2, href: 'https://leetcode.com/u/sudheer_18/', label: 'LeetCode' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4"
              >
                Sudheer{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Kosireddi
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-2 h-8"
              >
                {displayText}
                <span className="animate-pulse">|</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl lg:max-w-none"
              >
                Electronics and Communication Engineering Student at Aditya College of Engineering and Technology.
                Passionate about full-stack development and competitive programming.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex justify-center gap-4 sm:justify-start sm:gap-6 mb-8"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="/projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                View My Work
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="grid grid-cols-3 gap-2 sm:gap-3 mt-8 sm:mt-10 max-w-xl mx-auto lg:mx-0"
            >
              <a href="/coding-stats" className="min-w-0 rounded-xl bg-white/80 p-3 text-center shadow dark:bg-gray-800/80 sm:p-4">
                <span className="block break-words text-lg font-bold text-gray-900 dark:text-white sm:text-xl">{formatStat(problemsSolved)}</span>
                <span className="text-[11px] text-gray-600 dark:text-gray-300 sm:text-xs">Problems solved</span>
              </a>
              <a href="/coding-stats" className="min-w-0 rounded-xl bg-white/80 p-3 text-center shadow dark:bg-gray-800/80 sm:p-4">
                <span className="block break-words text-lg font-bold text-gray-900 dark:text-white sm:text-xl">{formatStat(githubCommits)}</span>
                <span className="text-[11px] text-gray-600 dark:text-gray-300 sm:text-xs">GitHub commits</span>
              </a>
              <a href="/coding-stats" className="min-w-0 rounded-xl bg-white/80 p-3 text-center shadow dark:bg-gray-800/80 sm:p-4">
                <span className="block break-words text-lg font-bold text-gray-900 dark:text-white sm:text-xl">{loading ? '…' : profiles.length}</span>
                <span className="text-[11px] text-gray-600 dark:text-gray-300 sm:text-xs">Profiles</span>
              </a>
            </motion.div>
          </div>

          {/* Right side - Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative z-10"
              >
                <img
                  src="/22P31A0424.png"
                  alt="Sudheer Kosireddi"
                  className="h-64 w-64 object-cover rounded-2xl shadow-2xl sm:h-80 sm:w-80 lg:h-96 lg:w-96"
                />
              </motion.div>
              
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl blur-xl opacity-20 transform scale-105 animate-pulse"></div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-20 animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ChevronDown size={32} className="text-gray-400 dark:text-gray-500" />
      </motion.div>
    </section>
  );
};

export default Hero;