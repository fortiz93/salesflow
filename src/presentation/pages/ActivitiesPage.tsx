import { useMemo, useState } from 'react';
import { CalendarCheck, Plus } from 'lucide-react';
import { Activity, CreateActivityDTO } from '@/domain/entities/Activity';
import { ActivityStatus } from '@/domain/enums/salesEnums';
import { useActivities } from '@/application/hooks/useActivities';
import { useLeads } from '@/application/hooks/useLeads';
import { useOpportunities } from '@/application/hooks/useOpportunities';
import {
  Button,
  ConfirmDialog,
  EmptyState,
  LoadingSpinner,
} from '@/presentation/components/ui';
import { ActivityList } from '@/presentation/components/activities/ActivityList';
import { ActivityFormModal } from '@/presentation/components/activities/ActivityFormModal';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './ActivitiesPage.module.css';

type StatusTab = 'ALL' | 'PENDING' | 'COMPLETED';

export function ActivitiesPage() {
  const {
    activities,
    isLoading,
    createActivity,
    isCreating,
    completeActivity,
    isCompleting,
    deleteActivity,
    isDeleting,
  } = useActivities();

  const { leads } = useLeads();
  const { opportunities } = useOpportunities();

  const [statusTab, setStatusTab] = useState<StatusTab>('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activityToDelete, setActivityToDelete] = useState<Activity | null>(
    null
  );
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => setFeedbackMessage(null), 3500);
  };

  const filteredActivities = useMemo(() => {
    if (statusTab === 'ALL') return activities;
    return activities.filter((act) => act.status === statusTab);
  }, [activities, statusTab]);

  const handleCreateActivity = async (data: CreateActivityDTO) => {
    await createActivity(data);
    showFeedback(MESSAGES.ACTIVITIES.FEEDBACK.CREATED);
  };

  const handleComplete = async (id: string) => {
    await completeActivity(id);
    showFeedback(MESSAGES.ACTIVITIES.FEEDBACK.COMPLETED);
  };

  const handleConfirmDelete = async () => {
    if (!activityToDelete) return;
    await deleteActivity(activityToDelete.id);
    setActivityToDelete(null);
    showFeedback(MESSAGES.ACTIVITIES.FEEDBACK.DELETED);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <header className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{MESSAGES.ACTIVITIES.TITLE}</h1>
          <p className={styles.subtitle}>{MESSAGES.ACTIVITIES.SUBTITLE}</p>
        </div>
        <Button variant="primary" onClick={() => setIsFormOpen(true)}>
          <Plus size={16} />
          <span>{MESSAGES.ACTIVITIES.NEW_BUTTON}</span>
        </Button>
      </header>

      {feedbackMessage && (
        <div className={styles.feedbackBanner} role="status">
          {feedbackMessage}
        </div>
      )}

      <div className={styles.filterTabs} role="group" aria-label="Filtrar estado">
        <Button
          variant={statusTab === 'ALL' ? 'primary' : 'secondary'}
          onClick={() => setStatusTab('ALL')}
        >
          Todas ({activities.length})
        </Button>
        <Button
          variant={statusTab === 'PENDING' ? 'primary' : 'secondary'}
          onClick={() => setStatusTab('PENDING')}
        >
          Pendientes (
          {
            activities.filter((a) => a.status === ActivityStatus.PENDING)
              .length
          }
          )
        </Button>
        <Button
          variant={statusTab === 'COMPLETED' ? 'primary' : 'secondary'}
          onClick={() => setStatusTab('COMPLETED')}
        >
          Completadas (
          {
            activities.filter((a) => a.status === ActivityStatus.COMPLETED)
              .length
          }
          )
        </Button>
      </div>

      {filteredActivities.length === 0 ? (
        <EmptyState
          icon={<CalendarCheck size={20} />}
          title={MESSAGES.ACTIVITIES.EMPTY_TITLE}
          description={MESSAGES.ACTIVITIES.EMPTY_DESCRIPTION}
        />
      ) : (
        <ActivityList
          activities={filteredActivities}
          isCompleting={isCompleting}
          onComplete={handleComplete}
          onDelete={setActivityToDelete}
        />
      )}

      <ActivityFormModal
        key={isFormOpen ? 'act-open' : 'act-closed'}
        isOpen={isFormOpen}
        leads={leads}
        opportunities={opportunities}
        isSubmitting={isCreating}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateActivity}
      />

      <ConfirmDialog
        isOpen={Boolean(activityToDelete)}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setActivityToDelete(null)}
      />
    </>
  );
}