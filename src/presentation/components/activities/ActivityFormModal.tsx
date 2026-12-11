import { FormEvent, useMemo, useState } from 'react';
import { CreateActivityDTO } from '@/domain/entities/Activity';
import { Lead } from '@/domain/entities/Lead';
import { Opportunity } from '@/domain/entities/Opportunity';
import { ACTIVITY_TYPE_LABELS, ActivityType } from '@/domain/enums/salesEnums';
import {
  Button,
  Input,
  Modal,
  Select,
  Textarea,
} from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './ActivityFormModal.module.css';

interface ActivityFormModalProps {
  isOpen: boolean;
  leads: Lead[];
  opportunities: Opportunity[];
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (data: CreateActivityDTO) => Promise<void>;
}

const TYPE_OPTIONS = Object.values(ActivityType).map((type) => ({
  value: type,
  label: ACTIVITY_TYPE_LABELS[type],
}));

export function ActivityFormModal({
  isOpen,
  leads,
  opportunities,
  isSubmitting,
  onClose,
  onSubmit,
}: ActivityFormModalProps) {
  const targetOptions = useMemo(() => {
    const oppOpts = opportunities.map((o) => ({
      value: `OPP:${o.id}`,
      label: `Oportunidad: ${o.title}`,
    }));
    const leadOpts = leads.map((l) => ({
      value: `LEAD:${l.id}`,
      label: `Lead: ${l.fullName} (${l.company || 'Particular'})`,
    }));
    return [...oppOpts, ...leadOpts];
  }, [opportunities, leads]);

  const [title, setTitle] = useState('');
  const [type, setType] = useState<ActivityType>(ActivityType.CALL);
  const [dueDate, setDueDate] = useState(
    () => new Date().toISOString().split('T')[0]
  );
  const [owner, setOwner] = useState('Ana Morales');
  const [targetRef, setTargetRef] = useState(targetOptions[0]?.value ?? '');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!title.trim()) {
      nextErrors.title = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    if (!dueDate) {
      nextErrors.dueDate = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    if (!targetRef) {
      nextErrors.targetRef = MESSAGES.COMMON.VALIDATION.REQUIRED_FIELD;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const [kind, entityId] = targetRef.split(':');
    let relatedEntityName: string;
    let leadId: string | undefined;
    let opportunityId: string | undefined;

    if (kind === 'OPP') {
      const opp = opportunities.find((o) => o.id === entityId);
      opportunityId = entityId;
      relatedEntityName = opp ? opp.title : 'Oportunidad';
    } else {
      const lead = leads.find((l) => l.id === entityId);
      leadId = entityId;
      relatedEntityName = lead ? `${lead.fullName} (${lead.company})` : 'Lead';
    }

    await onSubmit({
      title: title.trim(),
      type,
      dueDate,
      owner: owner.trim() || 'Ana Morales',
      leadId,
      opportunityId,
      relatedEntityName,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={MESSAGES.ACTIVITIES.FORM_TITLE_CREATE}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            {MESSAGES.COMMON.ACTIONS.CANCEL}
          </Button>
          <Button
            type="submit"
            form="activity-form"
            variant="primary"
            isLoading={isSubmitting}
          >
            {MESSAGES.COMMON.ACTIONS.SAVE}
          </Button>
        </>
      }
    >
      <form id="activity-form" className={styles.form} onSubmit={handleSubmit}>
        <Input
          label="Asunto de la actividad"
          placeholder="Ej. Llamada de seguimiento de propuesta"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
          required
        />

        <div className={styles.rowTwo}>
          <Select
            label="Tipo de actividad"
            options={TYPE_OPTIONS}
            value={type}
            onChange={(e) => setType(e.target.value as ActivityType)}
          />
          <Input
            type="date"
            label="Fecha programada"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            error={errors.dueDate}
            required
          />
        </div>

        <div className={styles.rowTwo}>
          <Select
            label="Lead u Oportunidad vinculada"
            options={targetOptions}
            placeholder="Selecciona registro..."
            value={targetRef}
            onChange={(e) => setTargetRef(e.target.value)}
            error={errors.targetRef}
            required
          />
          <Input
            label="Responsable"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
          />
        </div>

        <Textarea
          label="Notas / Objetivo"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </form>
    </Modal>
  );
}