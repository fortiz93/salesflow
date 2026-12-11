import { useState } from 'react';
import { Clock, ListTodo } from 'lucide-react';
import { Opportunity } from '@/domain/entities/Opportunity';
import { Activity } from '@/domain/entities/Activity';
import {
  ACTIVITY_TYPE_LABELS,
  ActivityStatus,
  OPPORTUNITY_STAGE_LABELS,
  OpportunityStage,
} from '@/domain/enums/salesEnums';
import { Badge, BadgeTone } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import {
  formatCurrency,
  formatDate,
  isDateOverdue,
  isDateToday,
} from '@/shared/utils/formatters';
import styles from './DashboardPanelLists.module.css';

interface DashboardPanelListsProps {
  opportunities: Opportunity[];
  activities: Activity[];
}

const STAGE_TONE_MAP: Record<OpportunityStage, BadgeTone> = {
  NEW: 'neutral',
  QUALIFIED: 'info',
  PROPOSAL_SENT: 'accent',
  NEGOTIATION: 'warning',
  WON: 'success',
  LOST: 'danger',
};

const AVATAR_CLASSES = [
  styles.avatarGreen,
  styles.avatarBlue,
  styles.avatarAmber,
  styles.avatarCyan,
];

const getInitials = (name: string): string => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

export function DashboardPanelLists({
  opportunities,
  activities,
}: DashboardPanelListsProps) {
  const [todoTab, setTodoTab] = useState<'ALL' | 'OVERDUE'>('ALL');

  const recentOpportunities = opportunities.slice(0, 5);
  const pendingActivities = activities.filter(
    (act) => act.status === ActivityStatus.PENDING
  );

  const visibleActivities =
    todoTab === 'OVERDUE'
      ? pendingActivities.filter((act) => isDateOverdue(act.dueDate))
      : pendingActivities.slice(0, 5);

  return (
    <section className={styles.grid}>
      {/* Columna Izquierda: Oportunidades con avatares circulares */}
      <div className={styles.columnWrapper}>
        <h2 className={styles.columnHeading}>
          {MESSAGES.DASHBOARD.SECTIONS.RECENT_OPPORTUNITIES}
        </h2>

        <div className={styles.panel}>
          <div className={styles.list}>
            {recentOpportunities.length === 0 ? (
              <p className={styles.emptyRow}>
                {MESSAGES.COMMON.STATES.NO_RESULTS}
              </p>
            ) : (
              recentOpportunities.map((opp, index) => (
                <div key={opp.id} className={styles.contactRow}>
                  <div className={styles.contactLeft}>
                    <span
                      className={`${styles.avatarCircle} ${AVATAR_CLASSES[index % AVATAR_CLASSES.length]}`}
                    >
                      {getInitials(opp.clientName)}
                    </span>
                    <div className={styles.contactInfo}>
                      <span className={styles.contactTitle}>{opp.title}</span>
                      <span className={styles.contactSub}>
                        {opp.clientName} @{' '}
                        <span className={styles.contactSubAccent}>
                          {opp.company}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className={styles.contactRight}>
                    <span className={styles.amount}>
                      {formatCurrency(opp.amount)}
                    </span>
                    <Badge tone={STAGE_TONE_MAP[opp.stage]}>
                      {OPPORTUNITY_STAGE_LABELS[opp.stage]}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Columna Derecha: Actividades con pestañas y borde lateral de color */}
      <div className={styles.columnWrapper}>
        <h2 className={styles.columnHeading}>
          {MESSAGES.DASHBOARD.SECTIONS.UPCOMING_ACTIVITIES}
        </h2>

        <div className={styles.panel}>
          <div className={styles.panelTabs}>
            <button
              type="button"
              className={`${styles.tabBtn} ${todoTab === 'ALL' ? styles.tabBtnActive : ''}`}
              onClick={() => setTodoTab('ALL')}
            >
              <ListTodo size={15} />
              <span>Pendientes ({pendingActivities.length})</span>
            </button>
            <button
              type="button"
              className={`${styles.tabBtn} ${todoTab === 'OVERDUE' ? styles.tabBtnActive : ''}`}
              onClick={() => setTodoTab('OVERDUE')}
            >
              <Clock size={15} />
              <span>Vencidas</span>
            </button>
          </div>

          <div className={styles.list}>
            {visibleActivities.length === 0 ? (
              <p className={styles.emptyRow}>
                {MESSAGES.COMMON.STATES.NO_RESULTS}
              </p>
            ) : (
              visibleActivities.map((act) => {
                const overdue = isDateOverdue(act.dueDate);
                const today = isDateToday(act.dueDate);

                return (
                  <div
                    key={act.id}
                    className={`${styles.todoRow} ${overdue ? styles.todoOverdue : today ? styles.todoToday : ''}`}
                  >
                    <div>
                      <div className={styles.todoTitle}>{act.title}</div>
                      <div className={styles.todoMeta}>
                        {ACTIVITY_TYPE_LABELS[act.type]} ·{' '}
                        {act.relatedEntityName}
                      </div>
                    </div>

                    <div className={styles.contactRight}>
                      <span className={`${styles.todoMeta} tabularNums`}>
                        {formatDate(act.dueDate)}
                      </span>
                      {overdue && (
                        <Badge tone="danger">
                          {MESSAGES.ACTIVITIES.OVERDUE_TAG}
                        </Badge>
                      )}
                      {!overdue && today && (
                        <Badge tone="warning">
                          {MESSAGES.ACTIVITIES.TODAY_TAG}
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}