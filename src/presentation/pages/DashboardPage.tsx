import { useDashboardMetrics } from '@/application/hooks/useDashboardMetrics';
import { useLeads } from '@/application/hooks/useLeads';
import { LoadingSpinner } from '@/presentation/components/ui';
import { DashboardPanelLists } from '@/presentation/components/dashboard/DashboardPanelLists';
import { MESSAGES } from '@/shared/constants/messages';
import { formatCurrency } from '@/shared/utils/formatters';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  const { metrics, opportunities, activities, isLoading } =
    useDashboardMetrics();
  const { leads, isLoading: isLoadingLeads } = useLeads();

  if (isLoading || isLoadingLeads) {
    return <LoadingSpinner />;
  }

  const activeLeadsCount = leads.filter((l) => !l.isConverted).length;
  const convertedLeadsCount = leads.filter((l) => l.isConverted).length;
  const onTimeTasksCount = Math.max(
    0,
    metrics.pendingActivitiesCount - metrics.overdueActivitiesCount
  );

  return (
    <>
      <h1 className={styles.sectionLabel}>{MESSAGES.DASHBOARD.TITLE}</h1>

      <section className={styles.kpiStrip} aria-label="Indicadores comerciales">
        {/* Bloque 1: Leads */}
        <article className={styles.kpiCell}>
          <span className={styles.kpiTitle}>Leads Totales</span>
          <div className={styles.kpiBody}>
            <span className={styles.kpiMainNumber}>{leads.length}</span>
            <span className={styles.kpiDivider} />
            <div className={styles.kpiBreakdown}>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownNum}>{activeLeadsCount}</span>
                <span>Activos</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownNum}>
                  {convertedLeadsCount}
                </span>
                <span>Convertidos</span>
              </div>
            </div>
          </div>
        </article>

        {/* Bloque 2: Tasa de Conversión */}
        <article className={styles.kpiCell}>
          <span className={styles.kpiTitle}>
            {MESSAGES.DASHBOARD.KPI.CONVERSION_RATE}
          </span>
          <div className={styles.kpiBody}>
            <span className={styles.kpiMainNumber}>
              {metrics.conversionRate}%
            </span>
            <span className={styles.kpiDivider} />
            <div className={styles.kpiBreakdown}>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownNum}>
                  {metrics.wonOpportunitiesCount}
                </span>
                <span>Ganadas</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownNum}>
                  {metrics.openOpportunitiesCount}
                </span>
                <span>En curso</span>
              </div>
            </div>
          </div>
        </article>

        {/* Bloque 3: Actividades / To-Dos */}
        <article className={styles.kpiCell}>
          <span className={styles.kpiTitle}>
            {MESSAGES.DASHBOARD.KPI.PENDING_TASKS}
          </span>
          <div className={styles.kpiBody}>
            <span className={styles.kpiMainNumber}>
              {metrics.pendingActivitiesCount}
            </span>
            <span className={styles.kpiDivider} />
            <div className={styles.kpiBreakdown}>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownNumDanger}>
                  {metrics.overdueActivitiesCount}
                </span>
                <span>Vencidas</span>
              </div>
              <div className={styles.breakdownRow}>
                <span className={styles.breakdownNum}>{onTimeTasksCount}</span>
                <span>Programadas</span>
              </div>
            </div>
          </div>
        </article>

        {/* Bloque 4: Embudo / Deals */}
        <article className={styles.kpiCell}>
          <span className={styles.kpiTitle}>
            {MESSAGES.DASHBOARD.KPI.OPEN_OPPORTUNITIES}
          </span>
          <div className={styles.kpiBody}>
            <span className={styles.kpiMainNumber}>
              {metrics.openOpportunitiesCount}
            </span>
            <span className={styles.kpiDivider} />
            <div className={styles.pipelineSub}>
              <span className={styles.pipelineLabel}>Embudo activo</span>
              <span className={styles.pipelineAmount}>
                {formatCurrency(metrics.pipelineTotalValue)}
              </span>
            </div>
          </div>
        </article>
      </section>

      <DashboardPanelLists
        opportunities={opportunities}
        activities={activities}
      />
    </>
  );
}