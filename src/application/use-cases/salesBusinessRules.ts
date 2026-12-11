import { Lead } from '@/domain/entities/Lead';
import {
  CreateOpportunityDTO,
  Opportunity,
} from '@/domain/entities/Opportunity';
import { QuoteItem } from '@/domain/entities/Quote';
import { Activity } from '@/domain/entities/Activity';
import {
  ActivityStatus,
  OpportunityStage,
} from '@/domain/enums/salesEnums';
import { MESSAGES } from '@/shared/constants/messages';
import { isDateOverdue } from '@/shared/utils/formatters';

/**
 * Calcula subtotales, impuestos y total general de una cotización.
 */
export interface QuoteTotalsCalculation {
  items: QuoteItem[];
  subtotal: number;
  taxAmount: number;
  total: number;
}

export function calculateQuoteTotals(
  rawItems: Array<Omit<QuoteItem, 'subtotal'>>,
  taxRate: number
): QuoteTotalsCalculation {
  const items: QuoteItem[] = rawItems.map((item) => {
    const subtotal = Number((item.quantity * item.unitPrice).toFixed(2));
    return {
      ...item,
      subtotal,
    };
  });

  const subtotal = Number(
    items.reduce((acc, item) => acc + item.subtotal, 0).toFixed(2)
  );
  const taxAmount = Number((subtotal * taxRate).toFixed(2));
  const total = Number((subtotal + taxAmount).toFixed(2));

  return {
    items,
    subtotal,
    taxAmount,
    total,
  };
}

/**
 * Construye el payload inicial de una Oportunidad a partir de un Lead.
 */
export function buildOpportunityFromLead(
  lead: Lead,
  owner = 'Ana Morales'
): CreateOpportunityDTO {
  const defaultCloseDate = new Date();
  defaultCloseDate.setDate(defaultCloseDate.getDate() + 15);

  return {
    title: `Oportunidad - ${lead.company || lead.fullName}`,
    clientName: lead.fullName,
    company: lead.company || 'Particular',
    leadId: lead.id,
    stage: OpportunityStage.NEW,
    amount: lead.estimatedBudget > 0 ? lead.estimatedBudget : 1000,
    probability: 20,
    expectedCloseDate: defaultCloseDate.toISOString().split('T')[0],
    owner,
  };
}

/**
 * Devuelve la probabilidad sugerida según la etapa del embudo.
 */
export function getDefaultProbabilityForStage(stage: OpportunityStage): number {
  const probabilityMap: Record<OpportunityStage, number> = {
    [OpportunityStage.NEW]: 20,
    [OpportunityStage.QUALIFIED]: 40,
    [OpportunityStage.PROPOSAL_SENT]: 65,
    [OpportunityStage.NEGOTIATION]: 80,
    [OpportunityStage.WON]: 100,
    [OpportunityStage.LOST]: 0,
  };
  return probabilityMap[stage];
}

/**
 * Valida las reglas de negocio antes de cambiar la etapa de una Oportunidad.
 */
export function validateStageTransition(
  newStage: OpportunityStage,
  lostReason?: string
): void {
  if (
    newStage === OpportunityStage.LOST &&
    (!lostReason || lostReason.trim().length === 0)
  ) {
    throw new Error(MESSAGES.OPPORTUNITIES.VALIDATION.LOST_REASON_REQUIRED);
  }
}

/**
 * Calcula los indicadores clave (KPIs) del Dashboard comercial.
 */
export interface DashboardMetrics {
  openOpportunitiesCount: number;
  pipelineTotalValue: number;
  wonOpportunitiesCount: number;
  wonTotalValue: number;
  conversionRate: number;
  pendingActivitiesCount: number;
  overdueActivitiesCount: number;
}

export function computeDashboardMetrics(
  opportunities: Opportunity[],
  activities: Activity[]
): DashboardMetrics {
  const openOpportunities = opportunities.filter(
    (opp) =>
      opp.stage !== OpportunityStage.WON && opp.stage !== OpportunityStage.LOST
  );

  const wonOpportunities = opportunities.filter(
    (opp) => opp.stage === OpportunityStage.WON
  );

  const closedOpportunities = opportunities.filter(
    (opp) =>
      opp.stage === OpportunityStage.WON || opp.stage === OpportunityStage.LOST
  );

  const pipelineTotalValue = openOpportunities.reduce(
    (sum, opp) => sum + opp.amount,
    0
  );

  const wonTotalValue = wonOpportunities.reduce(
    (sum, opp) => sum + opp.amount,
    0
  );

  const conversionRate =
    closedOpportunities.length > 0
      ? Number(
          ((wonOpportunities.length / closedOpportunities.length) * 100).toFixed(1)
        )
      : 0;

  const pendingActivities = activities.filter(
    (act) => act.status === ActivityStatus.PENDING
  );

  const overdueActivities = pendingActivities.filter((act) =>
    isDateOverdue(act.dueDate)
  );

  return {
    openOpportunitiesCount: openOpportunities.length,
    pipelineTotalValue,
    wonOpportunitiesCount: wonOpportunities.length,
    wonTotalValue,
    conversionRate,
    pendingActivitiesCount: pendingActivities.length,
    overdueActivitiesCount: overdueActivities.length,
  };
}