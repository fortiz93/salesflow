import { FormEvent, useState } from 'react';
import { CreateLeadDTO, Lead } from '@/domain/entities/Lead';
import { LEAD_SOURCE_LABELS, LeadSource } from '@/domain/enums/salesEnums';
import {
  Button,
  Input,
  Modal,
  Select,
  Textarea,
} from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './LeadFormModal.module.css';

interface LeadFormModalProps {
  isOpen: boolean;
  editingLead: Lead | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (data: CreateLeadDTO) => Promise<void>;
}

const SOURCE_OPTIONS = Object.values(LeadSource).map((value) => ({
  value,
  label: LEAD_SOURCE_LABELS[value],
}));

export function LeadFormModal({
  isOpen,
  editingLead,
  isSubmitting,
  onClose,
  onSubmit,
}: LeadFormModalProps) {
  const [fullName, setFullName] = useState(editingLead?.fullName ?? '');
  const [company, setCompany] = useState(editingLead?.company ?? '');
  const [email, setEmail] = useState(editingLead?.email ?? '');
  const [phone, setPhone] = useState(editingLead?.phone ?? '');
  const [source, setSource] = useState<LeadSource>(
    editingLead?.source ?? LeadSource.WHATSAPP
  );
  const [estimatedBudget, setEstimatedBudget] = useState(
    editingLead ? String(editingLead.estimatedBudget) : '0'
  );
  const [notes, setNotes] = useState(editingLead?.notes ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = MESSAGES.COMMON.VALIDATION.INVALID_EMAIL;
    }
    if (!phone.trim()) {
      nextErrors.phone = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    if (Number(estimatedBudget) < 0) {
      nextErrors.estimatedBudget = MESSAGES.COMMON.VALIDATION.MIN_VALUE_ZERO;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    await onSubmit({
      fullName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      source,
      estimatedBudget: Number(estimatedBudget) || 0,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        editingLead
          ? MESSAGES.LEADS.FORM_TITLE_EDIT
          : MESSAGES.LEADS.FORM_TITLE_CREATE
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            {MESSAGES.COMMON.ACTIONS.CANCEL}
          </Button>
          <Button
            type="submit"
            form="lead-form"
            variant="primary"
            isLoading={isSubmitting}
          >
            {MESSAGES.COMMON.ACTIONS.SAVE}
          </Button>
        </>
      }
    >
      <form id="lead-form" className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.rowTwo}>
          <Input
            label={MESSAGES.LEADS.LABELS.FULL_NAME}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            required
          />
          <Input
            label={MESSAGES.LEADS.LABELS.COMPANY}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className={styles.rowTwo}>
          <Input
            type="email"
            label={MESSAGES.LEADS.LABELS.EMAIL}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
            required
          />
          <Input
            label={MESSAGES.LEADS.LABELS.PHONE}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={errors.phone}
            required
          />
        </div>

        <div className={styles.rowTwo}>
          <Select
            label={MESSAGES.LEADS.LABELS.SOURCE}
            options={SOURCE_OPTIONS}
            value={source}
            onChange={(e) => setSource(e.target.value as LeadSource)}
          />
          <Input
            type="number"
            min="0"
            step="0.01"
            label={MESSAGES.LEADS.LABELS.ESTIMATED_BUDGET}
            value={estimatedBudget}
            onChange={(e) => setEstimatedBudget(e.target.value)}
            error={errors.estimatedBudget}
          />
        </div>

        <Textarea
          label={MESSAGES.LEADS.LABELS.NOTES}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </form>
    </Modal>
  );
}