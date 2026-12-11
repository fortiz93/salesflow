import { useMemo } from 'react';
import { useOpportunities } from './useOpportunities';
import { useActivities } from './useActivities';
import { computeDashboardMetrics } from '@/application/use-cases/salesBusinessRules';

export function useDashboardMetrics() {
  const { opportunities, isLoading: isLoadingOpps } = useOpportunities();
  const { activities, isLoading: isLoadingActs } = useActivities();

  const metrics = useMemo(
    () => computeDashboardMetrics(opportunities, activities),
    [opportunities, activities]
  );

  return {
    metrics,
    opportunities,
    activities,
    isLoading: isLoadingOpps || isLoadingActs,
  };
}