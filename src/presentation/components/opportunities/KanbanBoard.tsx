import { Opportunity } from '@/domain/entities/Opportunity';
import {
  OPPORTUNITY_STAGE_LABELS,
  OPPORTUNITY_STAGE_ORDER,
  OpportunityStage,
} from '@/domain/enums/salesEnums';
import { formatCurrency } from '@/shared/utils/formatters';
import { OpportunityCard } from './OpportunityCard';
import styles from './KanbanBoard.module.css';

interface KanbanBoardProps {
  opportunities: Opportunity[];
  onStageChange: (opportunity: Opportunity, newStage: OpportunityStage) => void;
  onEdit: (opportunity: Opportunity) => void;
  onDelete: (opportunity: Opportunity) => void;
}

export function KanbanBoard({
  opportunities,
  onStageChange,
  onEdit,
  onDelete,
}: KanbanBoardProps) {
  return (
    <div className={styles.board}>
      {OPPORTUNITY_STAGE_ORDER.map((stage) => {
        const stageOpportunities = opportunities.filter(
          (opp) => opp.stage === stage
        );
        const stageTotal = stageOpportunities.reduce(
          (acc, opp) => acc + opp.amount,
          0
        );

        return (
          <section key={stage} className={styles.column}>
            <header className={styles.columnHeader}>
              <div className={styles.columnTitleRow}>
                <h3 className={styles.columnTitle}>
                  {OPPORTUNITY_STAGE_LABELS[stage]}
                </h3>
                <span className={styles.countPill}>
                  {stageOpportunities.length}
                </span>
              </div>
              <span className={styles.columnTotal}>
                {formatCurrency(stageTotal)}
              </span>
            </header>

            <div className={styles.cardsList}>
              {stageOpportunities.length === 0 ? (
                <div className={styles.emptyColumn}>Sin oportunidades</div>
              ) : (
                stageOpportunities.map((opp) => (
                  <OpportunityCard
                    key={opp.id}
                    opportunity={opp}
                    onStageChange={onStageChange}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}