import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CodingStatsContext, type CodingPlatform, type CodingProfile } from './CodingStatsContext';

const API_BASE = 'https://coding-profile-service-v2-0.onrender.com';
const GITHUB_API_BASE = 'https://api.github.com';

const USERNAMES = {
  leetcode: 'sudheer_18',
  codechef: 'sudheer1718',
  gfg: 'kosireddys5w2f',
  hackerrank: '22P31A0424',
  codeforces: 'sudheer_13',
  github: 'sudheer-18',
};

const codingPlatforms: CodingPlatform[] = ['leetcode', 'codechef', 'gfg', 'hackerrank', 'codeforces'];
const allPlatforms: CodingPlatform[] = [...codingPlatforms, 'github'];

const asRecord = (value: unknown): Record<string, unknown> | null =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;

const asNumber = (...values: unknown[]): number | undefined => {
  const value = values.find((candidate) => typeof candidate === 'number' && Number.isFinite(candidate));
  return typeof value === 'number' ? value : undefined;
};

const asString = (...values: unknown[]): string | undefined => {
  const value = values.find((candidate) => typeof candidate === 'string' && candidate.length > 0);
  return typeof value === 'string' ? value : undefined;
};

const asStringArray = (value: unknown): string[] | undefined =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : undefined;

const isCodingPlatform = (value: string): value is CodingPlatform =>
  allPlatforms.includes(value as CodingPlatform);

const parseNumberMap = (value: unknown): Record<string, number> => {
  const record = asRecord(value);
  if (!record) return {};

  const output: Record<string, number> = {};
  Object.entries(record).forEach(([key, item]) => {
    const number = asNumber(item);
    if (number !== undefined) output[key] = number;
  });
  return output;
};

const normalizeCodingProfile = (value: unknown): CodingProfile => {
  const record = asRecord(value);
  if (!record || typeof record.platform !== 'string' || !isCodingPlatform(record.platform)) {
    throw new Error('The coding profiles service returned an invalid profile.');
  }
  if (typeof record.error === 'string') {
    throw new Error(record.error);
  }
  if (typeof record.username !== 'string') {
    throw new Error('The coding profiles service returned an invalid profile.');
  }

  const difficultyBreakdown: Record<string, number> = {};
  const difficultyFields = {
    easy: asNumber(record.easySolved),
    medium: asNumber(record.mediumSolved),
    hard: asNumber(record.hardSolved),
  };
  Object.entries(difficultyFields).forEach(([difficulty, count]) => {
    if (count !== undefined) difficultyBreakdown[difficulty] = count;
  });

  const questionsByType = parseNumberMap(record.questionsByType);
  const rating = asNumber(record.rating);

  return {
    platform: record.platform,
    username: record.username,
    totalSolved: asNumber(record.totalSolved),
    totalQuestions: asNumber(record.totalQuestions),
    totalContests: asNumber(record.contestsParticipated),
    rating,
    currentRating: rating,
    maxRating: asNumber(record.maxRating),
    ranking: asNumber(record.globalRank, record.ranking),
    globalRank: asNumber(record.globalRank),
    countryRank: asNumber(record.countryRank),
    rankLabel: typeof record.stars === 'number' ? `${record.stars}★` : undefined,
    acceptanceRate: asNumber(record.acceptanceRate),
    contributionPoints: asNumber(record.contributionPoints),
    practiceScore: asNumber(record.practiceScore),
    badgesCount: asNumber(record.badgesCount, Array.isArray(record.badges) ? record.badges.length : undefined),
    badges: asStringArray(record.badges),
    certifications: asNumber(record.certifications),
    certificationLinks: asStringArray(record.certificationLinks),
    stars: asNumber(record.stars),
    currentStreak: asNumber(record.currentStreak),
    longestStreak: asNumber(record.longestStreak),
    difficultyBreakdown,
    questionsByType,
    topicAnalysis: [],
    ratingHistory: [],
    cached: typeof record.cached === 'boolean' ? record.cached : undefined,
  };
};

const fetchJson = async (url: string, signal?: AbortSignal, headers?: HeadersInit): Promise<unknown> => {
  const response = await fetch(url, { signal, headers });
  if (!response.ok) {
    throw new Error(`Request failed (HTTP ${response.status}).`);
  }
  return response.json();
};

const loadCodingProfiles = async (signal?: AbortSignal) => {
  const params = new URLSearchParams({
    leetcode: USERNAMES.leetcode,
    codechef: USERNAMES.codechef,
    gfg: USERNAMES.gfg,
    hackerrank: USERNAMES.hackerrank,
    codeforces: USERNAMES.codeforces,
  });
  const payload = await fetchJson(`${API_BASE}/stats?${params.toString()}`, signal);
  const body = asRecord(payload);
  if (!body || !Array.isArray(body.profiles)) {
    throw new Error('The coding profiles service returned an invalid response.');
  }

  const profiles: CodingProfile[] = [];
  const errors: Partial<Record<CodingPlatform, string>> = {};
  body.profiles.forEach((item) => {
    const record = asRecord(item);
    const platform = record && typeof record.platform === 'string' && isCodingPlatform(record.platform)
      ? record.platform
      : undefined;
    if (!platform || platform === 'github') {
      throw new Error('The coding profiles service returned an unsupported profile.');
    }

    try {
      profiles.push(normalizeCodingProfile(item));
    } catch (error) {
      errors[platform] = error instanceof Error ? error.message : 'Could not load profile stats.';
    }
  });

  codingPlatforms.forEach((platform) => {
    if (!profiles.some((profile) => profile.platform === platform) && !errors[platform]) {
      errors[platform] = 'No profile data was returned.';
    }
  });

  return { profiles, errors };
};

const loadGitHubProfile = async (signal?: AbortSignal) => {
  const [userResult, commitsResult] = await Promise.allSettled([
    fetchJson(`${GITHUB_API_BASE}/users/${USERNAMES.github}`, signal),
    fetchJson(
      `${GITHUB_API_BASE}/search/commits?q=${encodeURIComponent(`author:${USERNAMES.github}`)}&per_page=1`,
      signal,
      { Accept: 'application/vnd.github+json' },
    ),
  ]);
  const user = userResult.status === 'fulfilled' ? asRecord(userResult.value) : null;
  const commitSearch = commitsResult.status === 'fulfilled' ? asRecord(commitsResult.value) : null;

  if (!user && !commitSearch) {
    throw new Error('Could not load public GitHub profile stats.');
  }

  const profile: CodingProfile = {
    platform: 'github',
    username: asString(user?.login) ?? USERNAMES.github,
    totalCommits: asNumber(commitSearch?.total_count),
    publicRepos: asNumber(user?.public_repos),
    publicGists: asNumber(user?.public_gists),
    followers: asNumber(user?.followers),
    following: asNumber(user?.following),
    difficultyBreakdown: {},
    questionsByType: {},
    topicAnalysis: [],
    ratingHistory: [],
  };
  const error = userResult.status === 'rejected' || commitsResult.status === 'rejected'
    ? 'Some GitHub stats could not be refreshed.'
    : undefined;

  return { profile, error };
};

export const CodingStatsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [profiles, setProfiles] = useState<CodingProfile[]>([]);
  const profilesRef = useRef<CodingProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [errors, setErrors] = useState<Partial<Record<CodingPlatform, string>>>({});

  const loadProfiles = useCallback(async (signal?: AbortSignal) => {
    if (profilesRef.current.length > 0) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    const [codingResult, githubResult] = await Promise.allSettled([
      loadCodingProfiles(signal),
      loadGitHubProfile(signal),
    ]);

    if (signal?.aborted) return;

    const nextProfiles: CodingProfile[] = [];
    const nextErrors: Partial<Record<CodingPlatform, string>> = {};

    if (codingResult.status === 'fulfilled') {
      nextProfiles.push(...codingResult.value.profiles);
      Object.assign(nextErrors, codingResult.value.errors);
    } else {
      codingPlatforms.forEach((platform) => {
        nextErrors[platform] = codingResult.reason instanceof Error
          ? codingResult.reason.message
          : 'Could not load profile stats.';
      });
    }

    if (githubResult.status === 'fulfilled') {
      nextProfiles.push(githubResult.value.profile);
      if (githubResult.value.error) nextErrors.github = githubResult.value.error;
    } else {
      nextErrors.github = githubResult.reason instanceof Error
        ? githubResult.reason.message
        : 'Could not load GitHub profile stats.';
    }

    setProfiles((previousProfiles) => {
      const profilesByPlatform = new Map(previousProfiles.map((profile) => [profile.platform, profile]));
      nextProfiles.forEach((profile) => profilesByPlatform.set(profile.platform, profile));
      const mergedProfiles = allPlatforms
        .map((platform) => profilesByPlatform.get(platform))
        .filter((profile): profile is CodingProfile => profile !== undefined);
      profilesRef.current = mergedProfiles;
      return mergedProfiles;
    });
    setErrors(nextErrors);
    setUpdatedAt(new Date());
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadProfiles(controller.signal);
    return () => controller.abort();
  }, [loadProfiles]);

  const refresh = useCallback(() => {
    void loadProfiles();
  }, [loadProfiles]);

  return (
    <CodingStatsContext.Provider value={{ profiles, loading, refreshing, updatedAt, errors, refresh }}>
      {children}
    </CodingStatsContext.Provider>
  );
};
