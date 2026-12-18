import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  Trophy,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCodingStats } from '../context/useCodingStats';

const milestones = [
  {
    title: 'Building a strong foundation',
    icon: GraduationCap,
    description:
      'I began by strengthening my programming fundamentals with Java, Python, C, and C++. Practicing data structures and algorithms helped me develop a structured approach to problem-solving, supported by core subjects such as OOP, DBMS, operating systems, and computer networks.',
    skills: ['Java', 'Python', 'C++', 'Data Structures & Algorithms'],
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    title: 'Practicing through coding challenges',
    icon: Trophy,
    description:
      'Regular practice on LeetCode, GeeksforGeeks, CodeChef, Codeforces, and HackerRank has helped me apply those fundamentals to new problems. The profile totals below are refreshed from the live coding-stats service.',
    skills: ['Problem solving', 'Contest practice', 'Consistency'],
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    title: 'Learning through internships',
    icon: Briefcase,
    description:
      'In 2024, I completed Java, web development, and DSA internships at Technical Hub. These experiences helped me connect programming concepts with application development, REST APIs, and practical problem-solving.',
    skills: ['Java development', 'Web development', 'DSA'],
    gradient: 'from-orange-500 to-red-600',
  },
  {
    title: 'Turning ideas into projects',
    icon: Code2,
    description:
      'I have built projects that solve practical problems, including CodeCollab for collaborative coding, SeatSync for bus booking, a blood-donation statistics tracker, and a student analysis app. Building them has given me practice connecting interfaces, APIs, databases, and application logic.',
    skills: ['React', 'Spring Boot', 'Node.js', 'Databases'],
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    title: 'Continuing to expand my toolkit',
    icon: Lightbulb,
    description:
      'I continue learning across frontend and backend development, testing, Docker, and CI/CD. I am also exploring machine-learning algorithms and LLM integration, while earning certifications in Java, JavaScript, Python, and networking.',
    skills: ['Next.js', 'FastAPI', 'Docker & CI/CD', 'AI/ML & LLMs'],
    gradient: 'from-pink-500 to-rose-600',
  },
];

const liveDemos = [
  {
    title: 'CodeCollab',
    description: 'Collaborative coding with live code synchronization.',
    url: 'https://code-collab-dun-three.vercel.app/',
    technologies: 'React · Node.js · Socket.IO',
  },
  {
    title: 'SeatSync',
    description: 'Bus trip search, seat availability, and booking.',
    url: 'https://reactproject-rho-nine.vercel.app/',
    technologies: 'React · Spring Boot · MySQL · Redis',
  },
  {
    title: 'Blood Donation Stats Tracker',
    description: 'A tool for organizing donor information and donation drives.',
    url: 'https://blood-donation-git-main-venus-projects-54ba1281.vercel.app/',
    technologies: 'React · Node.js · MongoDB',
  },
  {
    title: 'Student Analysis',
    description: 'Student analysis with resume scoring and topic-based MCQs.',
    url: 'https://project-final-version1.vercel.app/',
    technologies: 'React Native · Node.js · JavaScript',
  },
];

const Journey: React.FC = () => {
  const { profiles, loading } = useCodingStats();
  const codingProfiles = profiles.filter((profile) => profile.platform !== 'github');
  const solved = codingProfiles.reduce(
    (total, profile) => total + (profile.totalSolved ?? 0),
    0,
  );
  const formatStat = (value: number): string => new Intl.NumberFormat().format(value);

  return (
    <main className="bg-white pb-14 pt-28 dark:bg-gray-900 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
            Learning · Building · Growing
          </p>
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            My Journey
          </h1>
          <div className="mx-auto mb-6 h-1 w-24 bg-gradient-to-r from-blue-600 to-purple-600" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
            From programming fundamentals and coding practice to building full-stack
            applications, each step has helped me grow as a developer.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mb-12 grid max-w-3xl grid-cols-2 gap-3 sm:mb-16 sm:gap-5"
        >
          <div className="rounded-2xl bg-gray-50 p-4 text-center shadow-md dark:bg-gray-800 sm:p-6">
            <p className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              {loading ? '…' : formatStat(solved)}
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              Problems solved across profiles
            </p>
          </div>
          <div className="rounded-2xl bg-gray-50 p-4 text-center shadow-md dark:bg-gray-800 sm:p-6">
            <p className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              {codingProfiles.length || (loading ? '…' : '0')}
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              Coding platforms
            </p>
          </div>
        </motion.div>

        <section aria-label="Journey milestones" className="mx-auto max-w-4xl">
          <div className="relative space-y-5 before:absolute before:bottom-8 before:left-5 before:top-8 before:w-px before:bg-gradient-to-b before:from-blue-500 before:via-purple-500 before:to-pink-500 sm:space-y-7 sm:before:left-7">
            {milestones.map((milestone, index) => (
              <motion.article
                key={milestone.title}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative pl-14 sm:pl-20"
              >
                <div
                  className={`absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-lg ${milestone.gradient} sm:left-1 sm:h-12 sm:w-12`}
                >
                  <milestone.icon size={21} />
                </div>
                <div className="rounded-2xl bg-gray-50 p-5 shadow-lg dark:bg-gray-800 sm:p-7">
                  <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                    {milestone.title}
                  </h2>
                  <p className="leading-relaxed text-gray-600 dark:text-gray-300">
                    {milestone.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {milestone.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-200 sm:text-sm"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-8 flex justify-center"
          >
            <Link
              to="/coding-stats"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-md transition-shadow hover:shadow-lg"
            >
              Explore my live coding stats <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </section>

        <section className="mt-16 sm:mt-24" aria-labelledby="live-demos-heading">
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-8 text-center sm:mb-12"
          >
            <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 p-3 text-white shadow-md">
              <Award size={22} />
            </div>
            <h2
              id="live-demos-heading"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl"
            >
              Explore my live projects
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-300">
              Try these deployed applications right here. Use the open button if a
              project does not allow an embedded preview.
            </p>
          </motion.header>

          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {liveDemos.map((demo, index) => (
              <motion.article
                key={demo.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                viewport={{ once: true, amount: 0.15 }}
                className="min-w-0 overflow-hidden rounded-2xl bg-gray-50 shadow-lg dark:bg-gray-800"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 p-5 sm:p-6">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
                      {demo.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                      {demo.description}
                    </p>
                  </div>
                  <a
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-white dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    Open app <ExternalLink size={15} />
                  </a>
                </div>
                <div className="overflow-hidden border-y border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
                  <iframe
                    src={demo.url}
                    title={`${demo.title} live demo`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    sandbox="allow-forms allow-popups allow-scripts allow-same-origin"
                    className="h-64 w-full sm:h-80"
                  />
                </div>
                <p className="px-5 py-3 text-xs text-gray-500 dark:text-gray-400 sm:px-6">
                  {demo.technologies}
                </p>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Journey;
