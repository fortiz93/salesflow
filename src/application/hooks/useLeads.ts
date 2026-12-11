import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CreateLeadDTO, Lead, UpdateLeadDTO } from '@/domain/entities/Lead';
import {
  leadRepository,
  opportunityRepository,
} from '@/infrastructure/repositories/localStorageRepositories';
import { buildOpportunityFromLead } from '@/application/use-cases/salesBusinessRules';
import { SALESFLOW_QUERY_KEYS } from './queryKeys';

export function useLeads() {
  const queryClient = useQueryClient();

  const leadsQuery = useQuery({
    queryKey: SALESFLOW_QUERY_KEYS.leads.all,
    queryFn: () => leadRepository.getAll(),
  });

  const createLeadMutation = useMutation({
    mutationFn: (data: CreateLeadDTO) => leadRepository.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SALESFLOW_QUERY_KEYS.leads.all });
    },
  });

  const updateLeadMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLeadDTO }) =>
      leadRepository.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SALESFLOW_QUERY_KEYS.leads.all });
    },
  });

  const deleteLeadMutation = useMutation({
    mutationFn: (id: string) => leadRepository.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SALESFLOW_QUERY_KEYS.leads.all });
    },
  });

  const convertLeadMutation = useMutation({
    mutationFn: async ({ lead, owner }: { lead: Lead; owner?: string }) => {
      const opportunityPayload = buildOpportunityFromLead(lead, owner);
      const createdOpportunity = await opportunityRepository.create(
        opportunityPayload
      );
      const updatedLead = await leadRepository.update(lead.id, {
        isConverted: true,
        convertedOpportunityId: createdOpportunity.id,
      });
      return { updatedLead, createdOpportunity };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SALESFLOW_QUERY_KEYS.leads.all });
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.opportunities.all,
      });
    },
  });

  return {
    leads: leadsQuery.data ?? [],
    isLoading: leadsQuery.isLoading,
    isError: leadsQuery.isError,
    createLead: createLeadMutation.mutateAsync,
    isCreating: createLeadMutation.isPending,
    updateLead: updateLeadMutation.mutateAsync,
    isUpdating: updateLeadMutation.isPending,
    deleteLead: deleteLeadMutation.mutateAsync,
    isDeleting: deleteLeadMutation.isPending,
    convertLeadToOpportunity: convertLeadMutation.mutateAsync,
    isConverting: convertLeadMutation.isPending,
  };
}