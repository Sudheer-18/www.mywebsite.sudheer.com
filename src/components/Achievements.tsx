import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Code, ExternalLink, RefreshCw, Trophy } from 'lucide-react';
import type { CodingPlatform } from '../context/CodingStatsContext';
import { useCodingStats } from '../context/useCodingStats';

const platformDetails: Record<CodingPlatform, { name: string; color: string; url: (username: string) => string }> = {
  github: {
    name: 'GitHub',
    color: 'from-gray-700 to-gray-900',
    url: (username) => `https://github.com/${encodeURIComponent(username)}`,
  },
  leetcode: {
    name: 'LeetCode',
    color: 'from-orange-500 to-amber-600',
    url: (username) => `https://leetcode.com/u/${encodeURIComponent(username)}/`,
  },
  codeforces: {
    name: 'Codeforces',
    color: 'from-blue-500 to-indigo-700',
    url: (username) => `https://codeforces.com/profile/${encodeURIComponent(username)}`,
  },
  gfg: {
    name: 'GeeksforGeeks',
    color: 'from-green-500 to-emerald-700',
    url: (username) => `https://www.geeksforgeeks.org/user/${encodeURIComponent(username)}/`,
  },
  codechef: {
    name: 'CodeChef',
    color: 'from-amber-700 to-orange-800',
    url: (username) => `https://www.codechef.com/users/${encodeURIComponent(username)}`,
  },
  hackerrank: {
    name: 'HackerRank',
    color: 'from-emerald-500 to-green-700',
    url: (username) => `https://www.hackerrank.com/profile/${encodeURIComponent(username)}`,
  },
};

const formatNumber = (value: number | undefined): string =>
  value === undefined ? '—' : new Intl.NumberFormat().format(value);

const formatPercent = (value: number | undefined): string =>
  value === undefined ? '—' : `${value.toFixed(1)}%`;

const Achievements: React.FC = () => {
  const { profiles, loading, refreshing, updatedAt, errors, refresh } = useCodingStats();
  const problemProfiles = profiles.filter((profile) => profile.platform !== 'github');
  const totalSolved = problemProfiles.reduce((total, profile) => total + (profile.totalSolved ?? 0), 0);
  const totalContests = profiles.reduce((total, profile) => total + (profile.totalContests ?? 0), 0);
  const totalCommits = profiles.find((profile) => profile.platform === 'github')?.totalCommits;
  const codeTraceUrl = 'https://codetrace.xyz/app?github=sudheer-18&leetcode=sudheer_18&codeforces=sudheer_13&gfg=kosireddys5w2f&codechef=sudheer1718&hackerrank=22P31A0424';

  return (
    <section id="coding-stats" className="bg-gray-50 py-14 dark:bg-gray-800 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Coding Profile Stats</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className="mx-auto max-w-2xl text-base text-gray-600 dark:text-gray-300 sm:text-lg">
            Live details from GitHub and my competitive programming profiles
          </p>
        </motion.div>

        <div className="mb-6 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
            {updatedAt
              ? `Updated ${updatedAt.toLocaleTimeString()}${refreshing ? ' · refreshing…' : ''}`
              : 'Loading profile data'}
          </p>
          <button
            type="button"
            onClick={refresh}
            disabled={loading || refreshing}
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-white px-4 py-2 text-gray-700 shadow transition hover:shadow-md disabled:opacity-60 dark:bg-gray-900 dark:text-gray-200 sm:self-auto"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            {refreshing ? 'Refreshing' : 'Refresh stats'}
          </button>
          <a
            href={codeTraceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg px-4 py-2 text-blue-700 transition hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-gray-900 sm:self-auto"
          >
            View CodeTrace
            <ExternalLink size={16} />
          </a>
        </div>

        {loading && profiles.length === 0 && (
          <div className="rounded-2xl bg-white dark:bg-gray-900 p-10 text-center text-gray-600 dark:text-gray-300" role="status">
            Loading live coding profile stats…
          </div>
        )}

        {!loading && profiles.length === 0 && (
          <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
            <p>Profile stats are temporarily unavailable. Please try again.</p>
            <button type="button" onClick={refresh} className="mt-2 font-semibold underline">
              Retry
            </button>
          </div>
        )}

        <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-6">
          {profiles.map((profile, index) => {
            const details = platformDetails[profile.platform];
            const metrics = [
              { label: 'Problems solved', value: profile.totalSolved === undefined ? undefined : formatNumber(profile.totalSolved) },
              { label: 'GitHub commits', value: profile.totalCommits === undefined ? undefined : formatNumber(profile.totalCommits) },
              { label: 'Questions available', value: profile.totalQuestions === undefined ? undefined : formatNumber(profile.totalQuestions) },
              { label: 'Current rating', value: profile.currentRating === undefined ? undefined : formatNumber(profile.currentRating) },
              { label: 'Peak rating', value: profile.maxRating === undefined ? undefined : formatNumber(profile.maxRating) },
              { label: 'Contests', value: profile.totalContests === undefined ? undefined : formatNumber(profile.totalContests) },
              { label: 'Global rank', value: profile.globalRank === undefined && profile.ranking === undefined ? undefined : formatNumber(profile.globalRank ?? profile.ranking) },
              { label: 'Country rank', value: profile.countryRank === undefined ? undefined : formatNumber(profile.countryRank) },
              {
                label: 'Acceptance rate',
                value: profile.platform === 'leetcode'
                  ? profile.acceptanceRate === undefined ? 'Unavailable' : formatPercent(profile.acceptanceRate)
                  : undefined,
              },
              { label: 'Active days', value: profile.totalActiveDays === undefined ? undefined : formatNumber(profile.totalActiveDays) },
              { label: 'Current streak', value: profile.currentStreak === undefined ? undefined : `${formatNumber(profile.currentStreak)} days` },
              { label: 'Longest streak', value: profile.longestStreak === undefined ? undefined : `${formatNumber(profile.longestStreak)} days` },
              { label: 'Certifications', value: profile.certifications === undefined ? undefined : formatNumber(profile.certifications) },
              { label: 'Badges', value: profile.badgesCount === undefined ? undefined : formatNumber(profile.badgesCount) },
              { label: 'Practice score', value: profile.practiceScore === undefined ? undefined : formatNumber(profile.practiceScore) },
              { label: 'Contribution points', value: profile.contributionPoints === undefined ? undefined : formatNumber(profile.contributionPoints) },
              { label: 'Stars', value: profile.stars === undefined || profile.rankLabel ? undefined : formatNumber(profile.stars) },
              { label: 'Public repositories', value: profile.publicRepos === undefined ? undefined : formatNumber(profile.publicRepos) },
              { label: 'Public gists', value: profile.publicGists === undefined ? undefined : formatNumber(profile.publicGists) },
              { label: 'Followers', value: profile.followers === undefined ? undefined : formatNumber(profile.followers) },
              { label: 'Following', value: profile.following === undefined ? undefined : formatNumber(profile.following) },
            ].filter((metric): metric is { label: string; value: string } => metric.value !== undefined);
            const topics = [...profile.topicAnalysis]
              .sort((left, right) => right.count - left.count)
              .slice(0, 6);
            const recentRatings = profile.ratingHistory.slice(-3).reverse();

            return (
              <motion.article
                key={profile.platform}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="min-w-0 rounded-2xl bg-white p-4 shadow-xl dark:bg-gray-900 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${details.color} text-white`}>
                      {profile.platform === 'github' ? <Activity size={26} /> : <Code size={26} />}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{details.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{profile.username}</p>
                      {profile.rankLabel && (
                        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{profile.rankLabel}</p>
                      )}
                      {profile.cached !== undefined && (
                        <p className="text-xs text-gray-400 dark:text-gray-500">
                          {profile.cached ? 'Served from profile cache' : 'Fresh profile fetch'}
                        </p>
                      )}
                    </div>
                  </div>
                  <a
                    href={details.url(profile.username)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${details.name} profile`}
                    className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>

                {errors[profile.platform] && (
                  <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950 dark:text-amber-200" role="status">
                    Some profile details could not be refreshed: {errors[profile.platform]}
                  </p>
                )}

                {metrics.length > 0 && (
                  <dl className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
                    {metrics.map((metric) => (
                      <div key={metric.label} className="min-w-0 break-words rounded-lg bg-gray-50 p-2.5 dark:bg-gray-800 sm:p-3">
                        <dt className="text-xs text-gray-500 dark:text-gray-400">{metric.label}</dt>
                        <dd className="font-semibold text-gray-900 dark:text-white">{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {profile.platform === 'leetcode' && profile.acceptanceRate === undefined && (
                  <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
                    Acceptance rate is not included in the current profile API response.
                  </p>
                )}

                {Object.keys(profile.difficultyBreakdown).length > 0 && (
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Problem breakdown</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {Object.entries(profile.difficultyBreakdown).map(([label, count]) => (
                        <div key={label} className="rounded-lg bg-gray-50 dark:bg-gray-800 p-3 text-center">
                          <div className="font-bold text-gray-900 dark:text-white">{formatNumber(count)}</div>
                          <div className="text-xs capitalize text-gray-500 dark:text-gray-400">{label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {Object.keys(profile.questionsByType).length > 0 && (
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Problems by type</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {Object.entries(profile.questionsByType).map(([label, count]) => (
                        <div key={label} className="rounded-lg bg-gray-50 dark:bg-gray-800 p-3 text-center">
                          <div className="font-bold text-gray-900 dark:text-white">{formatNumber(count)}</div>
                          <div className="text-xs capitalize text-gray-500 dark:text-gray-400">{label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {profile.badges && profile.badges.length > 0 && (
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Badges earned</h4>
                    <div className="flex flex-wrap gap-2">
                      {profile.badges.map((badge) => (
                        <span key={badge} className="px-3 py-1 text-sm rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-200">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {profile.certificationLinks && profile.certificationLinks.length > 0 && (
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Certificates</h4>
                    <div className="flex flex-wrap gap-3">
                      {profile.certificationLinks.map((link, certificateIndex) => (
                        <a
                          key={link}
                          href={link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
                        >
                          Certificate {certificateIndex + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {topics.length > 0 && (
                  <div className="mb-5">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Top problem topics</h4>
                    <div className="flex flex-wrap gap-2">
                      {topics.map(({ topic, count }) => (
                        <span key={topic} className="px-3 py-1 text-sm rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-200">
                          {topic} · {formatNumber(count)}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {recentRatings.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                      <Trophy size={16} className="text-amber-500" />
                      Recent contest ratings
                    </h4>
                    <ul className="space-y-2">
                      {recentRatings.map((contest) => (
                        <li key={`${contest.contestName}-${contest.newRating}`} className="flex justify-between gap-3 text-sm text-gray-600 dark:text-gray-300">
                          <span className="truncate">{contest.contestName}</span>
                          <span className="shrink-0 font-semibold">{formatNumber(contest.newRating)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </motion.article>
            );
          })}
        </div>

        {profiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-5 text-white sm:mt-10 sm:p-8"
          >
            <h3 className="text-2xl font-bold text-center mb-8">Live Overview</h3>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              <div className="text-center">
                <div className="mb-2 text-2xl font-bold sm:text-3xl">{formatNumber(totalSolved)}</div>
                <div className="text-blue-100">Problems across platforms</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-2xl font-bold sm:text-3xl">{profiles.length}</div>
                <div className="text-blue-100">Profiles connected</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-2xl font-bold sm:text-3xl">{formatNumber(totalContests)}</div>
                <div className="text-blue-100">Contest participations</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-2xl font-bold sm:text-3xl">{formatNumber(totalCommits)}</div>
                <div className="text-blue-100">GitHub commits</div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Achievements;
