import { MESSAGES } from '@/shared/constants/messages';
import { Button } from './Button';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  isOpen: boolean;
  title?: string;
  description?: string;
  confirmLabel?: string;
  destructive?: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  isOpen,
  title = MESSAGES.COMMON.CONFIRMATION.DELETE_TITLE,
  description = MESSAGES.COMMON.CONFIRMATION.DELETE_WARNING,
  confirmLabel = MESSAGES.COMMON.ACTIONS.CONFIRM,
  destructive = true,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title={title}
      footer={
        <>
          <Button variant="secondary" onClick={onCancel} disabled={isLoading}>
            {MESSAGES.COMMON.ACTIONS.CANCEL}
          </Button>
          <Button
            variant="primary"
            destructive={destructive}
            isLoading={isLoading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
        {description}
      </p>
    </Modal>
  );
}