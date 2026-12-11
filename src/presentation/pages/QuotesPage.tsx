import { useState } from 'react';
import { FileText, Plus } from 'lucide-react';
import { CreateQuoteDTO, Quote } from '@/domain/entities/Quote';
import { QuoteStatus } from '@/domain/enums/salesEnums';
import { useQuotes } from '@/application/hooks/useQuotes';
import { useOpportunities } from '@/application/hooks/useOpportunities';
import {
  Button,
  ConfirmDialog,
  EmptyState,
  LoadingSpinner,
} from '@/presentation/components/ui';
import { QuoteTable } from '@/presentation/components/quotes/QuoteTable';
import { QuoteFormModal } from '@/presentation/components/quotes/QuoteFormModal';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './QuotesPage.module.css';

export function QuotesPage() {
  const {
    quotes,
    isLoading,
    createQuote,
    isCreating,
    changeQuoteStatus,
    isChangingStatus,
    deleteQuote,
    isDeleting,
  } = useQuotes();

  const { opportunities } = useOpportunities();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [quoteToDelete, setQuoteToDelete] = useState<Quote | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedbackMessage(msg);
    setTimeout(() => setFeedbackMessage(null), 4000);
  };

  const handleCreateQuote = async (data: CreateQuoteDTO) => {
    await createQuote(data);
    showFeedback(MESSAGES.QUOTES.FEEDBACK.CREATED);
  };

  const handleChangeStatus = async (quote: Quote, newStatus: QuoteStatus) => {
    await changeQuoteStatus({ quote, newStatus });
    if (newStatus === QuoteStatus.SENT) {
      showFeedback(MESSAGES.QUOTES.FEEDBACK.SENT);
    } else if (newStatus === QuoteStatus.ACCEPTED) {
      showFeedback(MESSAGES.QUOTES.FEEDBACK.ACCEPTED);
    } else if (newStatus === QuoteStatus.REJECTED) {
      showFeedback(MESSAGES.QUOTES.FEEDBACK.REJECTED);
    }
  };

  const handleConfirmDelete = async () => {
    if (!quoteToDelete) return;
    await deleteQuote(quoteToDelete.id);
    setQuoteToDelete(null);
    showFeedback(MESSAGES.QUOTES.FEEDBACK.DELETED);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <header className={styles.headerRow}>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{MESSAGES.QUOTES.TITLE}</h1>
          <p className={styles.subtitle}>{MESSAGES.QUOTES.SUBTITLE}</p>
        </div>
        <Button
          variant="primary"
          disabled={opportunities.length === 0}
          onClick={() => setIsFormOpen(true)}
        >
          <Plus size={16} />
          <span>{MESSAGES.QUOTES.NEW_BUTTON}</span>
        </Button>
      </header>

      {feedbackMessage && (
        <div className={styles.feedbackBanner} role="status">
          {feedbackMessage}
        </div>
      )}

      {quotes.length === 0 ? (
        <EmptyState
          icon={<FileText size={20} />}
          title={MESSAGES.QUOTES.EMPTY_TITLE}
          description={MESSAGES.QUOTES.EMPTY_DESCRIPTION}
          action={
            opportunities.length > 0 ? (
              <Button variant="primary" onClick={() => setIsFormOpen(true)}>
                <Plus size={16} />
                <span>{MESSAGES.QUOTES.NEW_BUTTON}</span>
              </Button>
            ) : undefined
          }
        />
      ) : (
        <QuoteTable
          quotes={quotes}
          isChangingStatus={isChangingStatus}
          onChangeStatus={handleChangeStatus}
          onDelete={setQuoteToDelete}
        />
      )}

      <QuoteFormModal
        key={isFormOpen ? 'quote-open' : 'quote-closed'}
        isOpen={isFormOpen}
        opportunities={opportunities}
        isSubmitting={isCreating}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleCreateQuote}
      />

      <ConfirmDialog
        isOpen={Boolean(quoteToDelete)}
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setQuoteToDelete(null)}
      />
    </>
  );
}