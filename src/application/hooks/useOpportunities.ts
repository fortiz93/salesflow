import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  CreateOpportunityDTO,
  UpdateOpportunityDTO,
} from '@/domain/entities/Opportunity';
import { OpportunityStage } from '@/domain/enums/salesEnums';
import { opportunityRepository } from '@/infrastructure/repositories/localStorageRepositories';
import {
  getDefaultProbabilityForStage,
  validateStageTransition,
} from '@/application/use-cases/salesBusinessRules';
import { SALESFLOW_QUERY_KEYS } from './queryKeys';

export function useOpportunities() {
  const queryClient = useQueryClient();

  const opportunitiesQuery = useQuery({
    queryKey: SALESFLOW_QUERY_KEYS.opportunities.all,
    queryFn: () => opportunityRepository.getAll(),
  });

  const createOpportunityMutation = useMutation({
    mutationFn: (data: CreateOpportunityDTO) =>
      opportunityRepository.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.opportunities.all,
      });
    },
  });

  const updateOpportunityMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOpportunityDTO }) =>
      opportunityRepository.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.opportunities.all,
      });
    },
  });

  const changeStageMutation = useMutation({
    mutationFn: async ({
      id,
      stage,
      lostReason,
    }: {
      id: string;
      stage: OpportunityStage;
      lostReason?: string;
    }) => {
      validateStageTransition(stage, lostReason);
      const probability = getDefaultProbabilityForStage(stage);
      return opportunityRepository.update(id, {
        stage,
        probability,
        lostReason: stage === OpportunityStage.LOST ? lostReason : undefined,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.opportunities.all,
      });
    },
  });

  const deleteOpportunityMutation = useMutation({
    mutationFn: (id: string) => opportunityRepository.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.opportunities.all,
      });
    },
  });

  return {
    opportunities: opportunitiesQuery.data ?? [],
    isLoading: opportunitiesQuery.isLoading,
    isError: opportunitiesQuery.isError,
    createOpportunity: createOpportunityMutation.mutateAsync,
    isCreating: createOpportunityMutation.isPending,
    updateOpportunity: updateOpportunityMutation.mutateAsync,
    isUpdating: updateOpportunityMutation.isPending,
    changeOpportunityStage: changeStageMutation.mutateAsync,
    isChangingStage: changeStageMutation.isPending,
    deleteOpportunity: deleteOpportunityMutation.mutateAsync,
    isDeleting: deleteOpportunityMutation.isPending,
  };
}