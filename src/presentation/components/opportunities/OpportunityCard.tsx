import { ChevronDown, Pencil, Trash2 } from 'lucide-react';
import { Opportunity } from '@/domain/entities/Opportunity';
import {
  OPPORTUNITY_STAGE_LABELS,
  OPPORTUNITY_STAGE_ORDER,
  OpportunityStage,
} from '@/domain/enums/salesEnums';
import { Badge } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import { formatCurrency, formatDate } from '@/shared/utils/formatters';
import styles from './OpportunityCard.module.css';

interface OpportunityCardProps {
  opportunity: Opportunity;
  onStageChange: (opportunity: Opportunity, newStage: OpportunityStage) => void;
  onEdit: (opportunity: Opportunity) => void;
  onDelete: (opportunity: Opportunity) => void;
}

export function OpportunityCard({
  opportunity,
  onStageChange,
  onEdit,
  onDelete,
}: OpportunityCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <h4 className={styles.title}>{opportunity.title}</h4>
        <div className={styles.cardActions}>
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => onEdit(opportunity)}
            aria-label={MESSAGES.COMMON.ACTIONS.EDIT}
          >
            <Pencil size={13} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.iconBtnDanger}`}
            onClick={() => onDelete(opportunity)}
            aria-label={MESSAGES.COMMON.ACTIONS.DELETE}
          >
            <Trash2 size={13} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <span className={styles.clientInfo}>
        {opportunity.clientName} · {opportunity.company}
      </span>

      <div className={styles.metricsRow}>
        <span className={styles.amount}>
          {formatCurrency(opportunity.amount)}
        </span>
        <Badge
          tone={
            opportunity.stage === OpportunityStage.WON
              ? 'success'
              : opportunity.stage === OpportunityStage.LOST
                ? 'danger'
                : 'neutral'
          }
        >
          <span className="tabularNums">{opportunity.probability}%</span>
        </Badge>
      </div>

      <div className={styles.metaRow}>
        <span>{opportunity.owner}</span>
        <span>Cierre: {formatDate(opportunity.expectedCloseDate)}</span>
      </div>

      {opportunity.stage === OpportunityStage.LOST &&
        opportunity.lostReason && (
          <p className={styles.lostNote}>Motivo: {opportunity.lostReason}</p>
        )}

      <div className={styles.stageSelector}>
        <select
          className={styles.stageSelect}
          value={opportunity.stage}
          aria-label="Mover etapa"
          onChange={(e) =>
            onStageChange(opportunity, e.target.value as OpportunityStage)
          }
        >
          {OPPORTUNITY_STAGE_ORDER.map((stage) => (
            <option key={stage} value={stage}>
              {OPPORTUNITY_STAGE_LABELS[stage]}
            </option>
          ))}
        </select>
        <span className={styles.stageChevron} aria-hidden="true">
          <ChevronDown size={13} strokeWidth={1.75} />
        </span>
      </div>
    </article>
  );
}