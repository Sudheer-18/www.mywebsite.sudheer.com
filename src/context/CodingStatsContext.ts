import { createContext } from 'react';

export type CodingPlatform = 'github' | 'leetcode' | 'codeforces' | 'gfg' | 'codechef' | 'hackerrank';

export interface CodingProfile {
  platform: CodingPlatform;
  username: string;
  totalSolved?: number;
  totalQuestions?: number;
  totalCommits?: number;
  publicRepos?: number;
  publicGists?: number;
  followers?: number;
  following?: number;
  totalActiveDays?: number;
  totalContests?: number;
  rating?: number;
  currentRating?: number;
  maxRating?: number;
  ranking?: number;
  globalRank?: number;
  countryRank?: number;
  rankLabel?: string;
  acceptanceRate?: number;
  contributionPoints?: number;
  practiceScore?: number;
  badgesCount?: number;
  badges?: string[];
  certifications?: number;
  certificationLinks?: string[];
  stars?: number;
  currentStreak?: number;
  longestStreak?: number;
  difficultyBreakdown: Record<string, number>;
  questionsByType: Record<string, number>;
  topicAnalysis: Array<{ topic: string; count: number }>;
  ratingHistory: Array<{ contestName: string; rank?: number; oldRating?: number; newRating: number }>;
  cached?: boolean;
}

export interface CodingStatsContextValue {
  profiles: CodingProfile[];
  loading: boolean;
  refreshing: boolean;
  updatedAt: Date | null;
  errors: Partial<Record<CodingPlatform, string>>;
  refresh: () => void;
}

export const CodingStatsContext = createContext<CodingStatsContextValue | null>(null);
