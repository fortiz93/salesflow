import { CheckCircle2, Trash2 } from 'lucide-react';
import { Activity } from '@/domain/entities/Activity';
import {
  ACTIVITY_TYPE_LABELS,
  ActivityStatus,
} from '@/domain/enums/salesEnums';
import { Badge, Button } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import {
  formatDate,
  isDateOverdue,
  isDateToday,
} from '@/shared/utils/formatters';
import styles from './ActivityList.module.css';

interface ActivityListProps {
  activities: Activity[];
  isCompleting: boolean;
  onComplete: (id: string) => void;
  onDelete: (activity: Activity) => void;
}

export function ActivityList({
  activities,
  isCompleting,
  onComplete,
  onDelete,
}: ActivityListProps) {
  return (
    <div className={styles.panel}>
      {activities.map((act) => {
        const isCompleted = act.status === ActivityStatus.COMPLETED;
        const overdue = !isCompleted && isDateOverdue(act.dueDate);
        const today = !isCompleted && isDateToday(act.dueDate);

        return (
          <div
            key={act.id}
            className={`${styles.row} ${isCompleted ? styles.rowCompleted : ''}`}
          >
            <div className={styles.left}>
              <div className={styles.titleLine}>
                <Badge tone="neutral">{ACTIVITY_TYPE_LABELS[act.type]}</Badge>
                <span
                  className={`${styles.title} ${isCompleted ? styles.titleStrike : ''}`}
                >
                  {act.title}
                </span>
                {overdue && (
                  <Badge tone="danger">{MESSAGES.ACTIVITIES.OVERDUE_TAG}</Badge>
                )}
                {today && (
                  <Badge tone="warning">{MESSAGES.ACTIVITIES.TODAY_TAG}</Badge>
                )}
                {isCompleted && <Badge tone="success">Completada</Badge>}
              </div>

              <span className={styles.meta}>
                Vinculado a: <strong>{act.relatedEntityName}</strong> ·
                Responsable: {act.owner}
              </span>

              {act.notes && <span className={styles.notes}>{act.notes}</span>}
            </div>

            <div className={styles.right}>
              <span className={styles.dueDate}>{formatDate(act.dueDate)}</span>

              <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
                {!isCompleted && (
                  <Button
                    variant="secondary"
                    disabled={isCompleting}
                    onClick={() => onComplete(act.id)}
                  >
                    <CheckCircle2 size={15} />
                    <span>{MESSAGES.ACTIVITIES.MARK_COMPLETED}</span>
                  </Button>
                )}

                <Button
                  variant="ghost"
                  destructive
                  onClick={() => onDelete(act)}
                  aria-label={MESSAGES.COMMON.ACTIONS.DELETE}
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}