import { FormEvent, useState } from 'react';
import {
  CreateOpportunityDTO,
  Opportunity,
} from '@/domain/entities/Opportunity';
import {
  OPPORTUNITY_STAGE_LABELS,
  OPPORTUNITY_STAGE_ORDER,
  OpportunityStage,
} from '@/domain/enums/salesEnums';
import { getDefaultProbabilityForStage } from '@/application/use-cases/salesBusinessRules';
import { Button, Input, Modal, Select } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './OpportunityFormModal.module.css';

interface OpportunityFormModalProps {
  isOpen: boolean;
  editingOpportunity: Opportunity | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (data: CreateOpportunityDTO) => Promise<void>;
}

const STAGE_OPTIONS = OPPORTUNITY_STAGE_ORDER.map((stage) => ({
  value: stage,
  label: OPPORTUNITY_STAGE_LABELS[stage],
}));

const getDefaultDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 15);
  return date.toISOString().split('T')[0];
};

export function OpportunityFormModal({
  isOpen,
  editingOpportunity,
  isSubmitting,
  onClose,
  onSubmit,
}: OpportunityFormModalProps) {
  const [title, setTitle] = useState(editingOpportunity?.title ?? '');
  const [clientName, setClientName] = useState(
    editingOpportunity?.clientName ?? ''
  );
  const [company, setCompany] = useState(editingOpportunity?.company ?? '');
  const [stage, setStage] = useState<OpportunityStage>(
    editingOpportunity?.stage ?? OpportunityStage.NEW
  );
  const [amount, setAmount] = useState(
    editingOpportunity ? String(editingOpportunity.amount) : '0'
  );
  const [probability, setProbability] = useState(
    editingOpportunity ? String(editingOpportunity.probability) : '20'
  );
  const [expectedCloseDate, setExpectedCloseDate] = useState(
    editingOpportunity?.expectedCloseDate ?? getDefaultDate()
  );
  const [owner, setOwner] = useState(
    editingOpportunity?.owner ?? 'Ana Morales'
  );
  const [lostReason, setLostReason] = useState(
    editingOpportunity?.lostReason ?? ''
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleStageChange = (nextStage: OpportunityStage) => {
    setStage(nextStage);
    setProbability(String(getDefaultProbabilityForStage(nextStage)));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!title.trim()) {
      nextErrors.title = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    if (!clientName.trim()) {
      nextErrors.clientName = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    if (Number(amount) < 0) {
      nextErrors.amount = MESSAGES.COMMON.VALIDATION.MIN_VALUE_ZERO;
    }
    if (!expectedCloseDate) {
      nextErrors.expectedCloseDate = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    if (stage === OpportunityStage.LOST && !lostReason.trim()) {
      nextErrors.lostReason =
        MESSAGES.OPPORTUNITIES.VALIDATION.LOST_REASON_REQUIRED;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    await onSubmit({
      title: title.trim(),
      clientName: clientName.trim(),
      company: company.trim() || 'Particular',
      leadId: editingOpportunity?.leadId,
      stage,
      amount: Number(amount) || 0,
      probability: Math.min(100, Math.max(0, Number(probability) || 0)),
      expectedCloseDate,
      owner: owner.trim() || 'Ana Morales',
      lostReason:
        stage === OpportunityStage.LOST ? lostReason.trim() : undefined,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        editingOpportunity
          ? MESSAGES.OPPORTUNITIES.FORM_TITLE_EDIT
          : MESSAGES.OPPORTUNITIES.FORM_TITLE_CREATE
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            {MESSAGES.COMMON.ACTIONS.CANCEL}
          </Button>
          <Button
            type="submit"
            form="opportunity-form"
            variant="primary"
            isLoading={isSubmitting}
          >
            {MESSAGES.COMMON.ACTIONS.SAVE}
          </Button>
        </>
      }
    >
      <form
        id="opportunity-form"
        className={styles.form}
        onSubmit={handleSubmit}
      >
        <Input
          label="Título de la oportunidad"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
          required
        />

        <div className={styles.rowTwo}>
          <Input
            label="Cliente / Contacto"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            error={errors.clientName}
            required
          />
          <Input
            label="Empresa"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className={styles.rowTwo}>
          <Select
            label="Etapa del embudo"
            options={STAGE_OPTIONS}
            value={stage}
            onChange={(e) =>
              handleStageChange(e.target.value as OpportunityStage)
            }
          />
          <Input
            type="number"
            min="0"
            step="0.01"
            label="Monto estimado (USD)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            error={errors.amount}
          />
        </div>

        <div className={styles.rowTwo}>
          <Input
            type="number"
            min="0"
            max="100"
            label="Probabilidad (%)"
            value={probability}
            onChange={(e) => setProbability(e.target.value)}
          />
          <Input
            type="date"
            label="Fecha estimada de cierre"
            value={expectedCloseDate}
            onChange={(e) => setExpectedCloseDate(e.target.value)}
            error={errors.expectedCloseDate}
            required
          />
        </div>

        <Input
          label="Responsable comercial"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
        />

        {stage === OpportunityStage.LOST && (
          <Input
            label={MESSAGES.OPPORTUNITIES.LOST_REASON_TITLE}
            placeholder={MESSAGES.OPPORTUNITIES.LOST_REASON_PLACEHOLDER}
            value={lostReason}
            onChange={(e) => setLostReason(e.target.value)}
            error={errors.lostReason}
            required
          />
        )}
      </form>
    </Modal>
  );
}