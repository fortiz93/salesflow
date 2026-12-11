import { useState } from 'react';
import { Kanban, Plus } from 'lucide-react';
import {
  CreateOpportunityDTO,
  Opportunity,
} from '@/domain/entities/Opportunity';
import { OpportunityStage } from '@/domain/enums/salesEnums';
import { useOpportunities } from '@/application/hooks/useOpportunities';
import {
  Button,
  ConfirmDialog,
  EmptyState,
  LoadingSpinner,
} from '@/presentation/components/ui';
import { KanbanBoard } from '@/presentation/components/opportunities/KanbanBoard';
import { OpportunityFormModal } from '@/presentation/components/opportunities/OpportunityFormModal';
import { LostReasonModal } from '@/presentation/components/opportunities/LostReasonModal';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './OpportunitiesPage.module.css';

export function OpportunitiesPage() {
  const {
    opportunities,
    isLoading,
    createOpportunity,
    isCreating,
    updateOpportunity,
    isUpdating,
    changeOpportunityStage,
    isChangingStage,
    deleteOpportunity,
    isDeleting,
  } = useOpportunities();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOpp, setEditingOpp] = useState<Opportunity | null>(null);
  const [oppToDelete, setOppToDelete] = useState<Opportunity | null>(null);
  const [oppToMarkLost, setOppToMarkLost] = useState<Opportunity | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => setFeedbackMessage(null), 3500);
  };

  const handleSaveOpportunity = async (data: CreateOpportunityDTO) => {
    if (editingOpp) {
      await updateOpportunity({ id: editingOpp.id, data });
      showFeedback(MESSAGES.OPPORTUNITIES.FEEDBACK.UPDATED);
    } else {
      await createOpportunity(data);
      showFeedback(MESSAGES.OPPORTUNITIES.FEEDBACK.CREATED);
    }
  };

  const handleStageChange = async (
    opportunity: Opportunity,
    newStage: OpportunityStage
  ) => {
    if (opportunity.stage === newStage) return;

    if (newStage === OpportunityStage.LOST) {
      setOppToMarkLost(opportunity);
      return;
    }

    await changeOpportunityStage({
      id: opportunity.id,
      stage: newStage,
    });
    showFeedback(MESSAGES.OPPORTUNITIES.FEEDBACK.STAGE_CHANGED);
  };

  const handleConfirmLost = async (lostReason: string) => {
    if (!oppToMarkLost) return;
    await changeOpportunityStage({
      id: oppToMarkLost.id,
      stage: OpportunityStage.LOST,
      lostReason,
    });
    setOppToMarkLost(null);
    showFeedback(MESSAGES.OPPORTUNITIES.FEEDBACK.STAGE_CHANGED);
  };

  const handleConfirmDelete = async () => {
    if (!oppToDelete) return;
    await deleteOpportunity(oppToDelete.id);
    setOppToDelete(null);
    showFeedback(MESSAGES.OPPORTUNITIES.FEEDBACK.DELETED);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <header className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{MESSAGES.OPPORTUNITIES.TITLE}</h1>
          <p className={styles.subtitle}>{MESSAGES.OPPORTUNITIES.SUBTITLE}</p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setEditingOpp(null);
            setIsFormOpen(true);
          }}
        >
          <Plus size={16} />
          <span>{MESSAGES.OPPORTUNITIES.NEW_BUTTON}</span>
        </Button>
      </header>

      {feedbackMessage && (
        <div className={styles.feedbackBanner} role="status">
          {feedbackMessage}
        </div>
      )}

      {opportunities.length === 0 ? (
        <EmptyState
          icon={<Kanban size={20} />}
          title={MESSAGES.OPPORTUNITIES.EMPTY_TITLE}
          description={MESSAGES.OPPORTUNITIES.EMPTY_DESCRIPTION}
          action={
            <Button
              variant="primary"
              onClick={() => {
                setEditingOpp(null);
                setIsFormOpen(true);
              }}
            >
              <Plus size={16} />
              <span>{MESSAGES.OPPORTUNITIES.NEW_BUTTON}</span>
            </Button>
          }
        />
      ) : (
        <KanbanBoard
          opportunities={opportunities}
          onStageChange={handleStageChange}
          onEdit={(opp) => {
            setEditingOpp(opp);
            setIsFormOpen(true);
          }}
          onDelete={setOppToDelete}
        />
      )}

      <OpportunityFormModal
        key={`${isFormOpen ? 'open' : 'closed'}-${editingOpp?.id ?? 'new'}`}
        isOpen={isFormOpen}
        editingOpportunity={editingOpp}
        isSubmitting={isCreating || isUpdating}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSaveOpportunity}
      />

      <LostReasonModal
        key={oppToMarkLost?.id ?? 'lost-closed'}
        isOpen={Boolean(oppToMarkLost)}
        opportunityTitle={oppToMarkLost?.title ?? ''}
        isSubmitting={isChangingStage}
        onClose={() => setOppToMarkLost(null)}
        onConfirm={handleConfirmLost}
      />

      <ConfirmDialog
        isOpen={Boolean(oppToDelete)}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setOppToDelete(null)}
      />
    </>
  );
}