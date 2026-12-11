import { useMemo, useState } from 'react';
import { Plus, Users } from 'lucide-react';
import { CreateLeadDTO, Lead } from '@/domain/entities/Lead';
import { useLeads } from '@/application/hooks/useLeads';
import {
  Button,
  ConfirmDialog,
  EmptyState,
  LoadingSpinner,
} from '@/presentation/components/ui';
import { LeadFiltersBar } from '@/presentation/components/leads/LeadFiltersBar';
import { LeadTable } from '@/presentation/components/leads/LeadTable';
import { LeadFormModal } from '@/presentation/components/leads/LeadFormModal';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './LeadsPage.module.css';

export function LeadsPage() {
  const {
    leads,
    isLoading,
    createLead,
    isCreating,
    updateLead,
    isUpdating,
    deleteLead,
    isDeleting,
    convertLeadToOpportunity,
    isConverting,
  } = useLeads();

  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);
  const [leadToConvert, setLeadToConvert] = useState<Lead | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => setFeedbackMessage(null), 3500);
  };

  const filteredLeads = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    return leads.filter((lead) => {
      const matchesQuery =
        !query ||
        lead.fullName.toLowerCase().includes(query) ||
        lead.company.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query);

      const matchesSource = !sourceFilter || lead.source === sourceFilter;

      const matchesStatus =
        !statusFilter ||
        (statusFilter === 'CONVERTED' && lead.isConverted) ||
        (statusFilter === 'ACTIVE' && !lead.isConverted);

      return matchesQuery && matchesSource && matchesStatus;
    });
  }, [leads, searchTerm, sourceFilter, statusFilter]);

  const handleSaveLead = async (data: CreateLeadDTO) => {
    if (editingLead) {
      await updateLead({ id: editingLead.id, data });
      showFeedback(MESSAGES.LEADS.FEEDBACK.UPDATED);
    } else {
      await createLead(data);
      showFeedback(MESSAGES.LEADS.FEEDBACK.CREATED);
    }
  };

  const handleConfirmDelete = async () => {
    if (!leadToDelete) return;
    await deleteLead(leadToDelete.id);
    setLeadToDelete(null);
    showFeedback(MESSAGES.LEADS.FEEDBACK.DELETED);
  };

  const handleConfirmConvert = async () => {
    if (!leadToConvert) return;
    await convertLeadToOpportunity({ lead: leadToConvert });
    setLeadToConvert(null);
    showFeedback(MESSAGES.LEADS.FEEDBACK.CONVERTED);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <header className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{MESSAGES.LEADS.TITLE}</h1>
          <p className={styles.subtitle}>{MESSAGES.LEADS.SUBTITLE}</p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setEditingLead(null);
            setIsFormOpen(true);
          }}
        >
          <Plus size={16} />
          <span>{MESSAGES.LEADS.NEW_BUTTON}</span>
        </Button>
      </header>

      {feedbackMessage && (
        <div className={styles.feedbackBanner} role="status">
          {feedbackMessage}
        </div>
      )}

      {leads.length === 0 ? (
        <EmptyState
          icon={<Users size={20} />}
          title={MESSAGES.LEADS.EMPTY_TITLE}
          description={MESSAGES.LEADS.EMPTY_DESCRIPTION}
          action={
            <Button
              variant="primary"
              onClick={() => {
                setEditingLead(null);
                setIsFormOpen(true);
              }}
            >
              <Plus size={16} />
              <span>{MESSAGES.LEADS.NEW_BUTTON}</span>
            </Button>
          }
        />
      ) : (
        <>
          <LeadFiltersBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            sourceFilter={sourceFilter}
            onSourceFilterChange={setSourceFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            onClearFilters={() => {
              setSearchTerm('');
              setSourceFilter('');
              setStatusFilter('');
            }}
          />

          {filteredLeads.length === 0 ? (
            <EmptyState
              icon={<Users size={20} />}
              title={MESSAGES.COMMON.STATES.NO_RESULTS}
              description={MESSAGES.LEADS.EMPTY_DESCRIPTION}
            />
          ) : (
            <LeadTable
              leads={filteredLeads}
              onEdit={(lead) => {
                setEditingLead(lead);
                setIsFormOpen(true);
              }}
              onDelete={setLeadToDelete}
              onConvert={setLeadToConvert}
            />
          )}
        </>
      )}

      <LeadFormModal
        key={`${isFormOpen ? 'open' : 'closed'}-${editingLead?.id ?? 'new'}`}
        isOpen={isFormOpen}
        editingLead={editingLead}
        isSubmitting={isCreating || isUpdating}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSaveLead}
      />

      <ConfirmDialog
        isOpen={Boolean(leadToDelete)}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setLeadToDelete(null)}
      />

      <ConfirmDialog
        isOpen={Boolean(leadToConvert)}
        title={MESSAGES.LEADS.CONVERT_CONFIRM_TITLE}
        description={MESSAGES.LEADS.CONVERT_CONFIRM_DESC}
        confirmLabel={MESSAGES.LEADS.CONVERT_BUTTON}
        destructive={false}
        isLoading={isConverting}
        onConfirm={handleConfirmConvert}
        onCancel={() => setLeadToConvert(null)}
      />
    </>
  );
}