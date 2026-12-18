import { useContext } from 'react';
import { CodingStatsContext } from './CodingStatsContext';

export const useCodingStats = () => {
  const context = useContext(CodingStatsContext);
  if (!context) {
    throw new Error('useCodingStats must be used within a CodingStatsProvider.');
  }
  return context;
};
