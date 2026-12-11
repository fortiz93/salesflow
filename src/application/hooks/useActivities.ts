import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  CreateActivityDTO,
  UpdateActivityDTO,
} from '@/domain/entities/Activity';
import { ActivityStatus } from '@/domain/enums/salesEnums';
import { activityRepository } from '@/infrastructure/repositories/localStorageRepositories';
import { SALESFLOW_QUERY_KEYS } from './queryKeys';

export function useActivities() {
  const queryClient = useQueryClient();

  const activitiesQuery = useQuery({
    queryKey: SALESFLOW_QUERY_KEYS.activities.all,
    queryFn: () => activityRepository.getAll(),
  });

  const createActivityMutation = useMutation({
    mutationFn: (data: CreateActivityDTO) => activityRepository.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.activities.all,
      });
    },
  });

  const updateActivityMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateActivityDTO }) =>
      activityRepository.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.activities.all,
      });
    },
  });

  const completeActivityMutation = useMutation({
    mutationFn: (id: string) =>
      activityRepository.update(id, {
        status: ActivityStatus.COMPLETED,
        completedAt: new Date().toISOString(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.activities.all,
      });
    },
  });

  const deleteActivityMutation = useMutation({
    mutationFn: (id: string) => activityRepository.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SALESFLOW_QUERY_KEYS.activities.all,
      });
    },
  });

  return {
    activities: activitiesQuery.data ?? [],
    isLoading: activitiesQuery.isLoading,
    isError: activitiesQuery.isError,
    createActivity: createActivityMutation.mutateAsync,
    isCreating: createActivityMutation.isPending,
    updateActivity: updateActivityMutation.mutateAsync,
    isUpdating: updateActivityMutation.isPending,
    completeActivity: completeActivityMutation.mutateAsync,
    isCompleting: completeActivityMutation.isPending,
    deleteActivity: deleteActivityMutation.mutateAsync,
    isDeleting: deleteActivityMutation.isPending,
  };
}