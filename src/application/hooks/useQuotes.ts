import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CreateQuoteDTO, Quote, UpdateQuoteDTO } from '@/domain/entities/Quote';
import { OpportunityStage, QuoteStatus } from '@/domain/enums/salesEnums';
import {
  opportunityRepository,
  quoteRepository,
} from '@/infrastructure/repositories/localStorageRepositories';
import { SALESFLOW_QUERY_KEYS } from './queryKeys';

export function useQuotes() {
  const queryClient = useQueryClient();

  const quotesQuery = useQuery({
    queryKey: SALESFLOW_QUERY_KEYS.quotes.all,
    queryFn: () => quoteRepository.getAll(),
  });

  const createQuoteMutation = useMutation({
    mutationFn: (data: CreateQuoteDTO) => quoteRepository.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.quotes.all,
      });
    },
  });

  const updateQuoteMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateQuoteDTO }) =>
      quoteRepository.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.quotes.all,
      });
    },
  });

  const changeQuoteStatusMutation = useMutation({
    mutationFn: async ({
      quote,
      newStatus,
    }: {
      quote: Quote;
      newStatus: QuoteStatus;
    }) => {
      const updatedQuote = await quoteRepository.update(quote.id, {
        status: newStatus,
      });

      // Regla de negocio: sincronizar impacto con la Oportunidad asociada
      const linkedOpp = await opportunityRepository.getById(quote.opportunityId);
      if (linkedOpp) {
        if (
          newStatus === QuoteStatus.SENT &&
          (linkedOpp.stage === OpportunityStage.NEW ||
            linkedOpp.stage === OpportunityStage.QUALIFIED)
        ) {
          await opportunityRepository.update(linkedOpp.id, {
            stage: OpportunityStage.PROPOSAL_SENT,
            probability: 65,
            amount: quote.total,
          });
        } else if (newStatus === QuoteStatus.ACCEPTED) {
          await opportunityRepository.update(linkedOpp.id, {
            amount: quote.total,
            stage:
              linkedOpp.stage === OpportunityStage.WON
                ? OpportunityStage.WON
                : OpportunityStage.NEGOTIATION,
            probability:
              linkedOpp.stage === OpportunityStage.WON ? 100 : 90,
          });
        }
      }

      return updatedQuote;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.quotes.all,
      });
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.opportunities.all,
      });
    },
  });

  const deleteQuoteMutation = useMutation({
    mutationFn: (id: string) => quoteRepository.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.quotes.all,
      });
    },
  });

  return {
    quotes: quotesQuery.data ?? [],
    isLoading: quotesQuery.isLoading,
    isError: quotesQuery.isError,
    createQuote: createQuoteMutation.mutateAsync,
    isCreating: createQuoteMutation.isPending,
    updateQuote: updateQuoteMutation.mutateAsync,
    isUpdating: updateQuoteMutation.isPending,
    changeQuoteStatus: changeQuoteStatusMutation.mutateAsync,
    isChangingStatus: changeQuoteStatusMutation.isPending,
    deleteQuote: deleteQuoteMutation.mutateAsync,
    isDeleting: deleteQuoteMutation.isPending,
  };
}