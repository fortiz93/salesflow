import { FormEvent, useState } from 'react';
import { Button, Input, Modal } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';

interface LostReasonModalProps {
  isOpen: boolean;
  opportunityTitle: string;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
}

export function LostReasonModal({
  isOpen,
  opportunityTitle,
  isSubmitting,
  onClose,
  onConfirm,
}: LostReasonModalProps) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError(MESSAGES.OPPORTUNITIES.VALIDATION.LOST_REASON_REQUIRED);
      return;
    }
    await onConfirm(reason.trim());
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={MESSAGES.OPPORTUNITIES.LOST_REASON_TITLE}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            {MESSAGES.COMMON.ACTIONS.CANCEL}
          </Button>
          <Button
            type="submit"
            form="lost-reason-form"
            variant="primary"
            destructive
            isLoading={isSubmitting}
          >
            {MESSAGES.COMMON.ACTIONS.CONFIRM}
          </Button>
        </>
      }
    >
      <form
        id="lost-reason-form"
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-3)',
        }}
      >
        <p
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
          }}
        >
          <strong>{opportunityTitle}</strong>:{' '}
          {MESSAGES.OPPORTUNITIES.LOST_REASON_PROMPT}
        </p>
        <Input
          placeholder={MESSAGES.OPPORTUNITIES.LOST_REASON_PLACEHOLDER}
          value={reason}
          onChange={(e) => {
            setReason(e.target.value);
            if (error) setError('');
          }}
          error={error}
          required
        />
      </form>
    </Modal>
  );
}