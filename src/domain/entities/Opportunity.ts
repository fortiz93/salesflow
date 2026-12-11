import { OpportunityStage } from '@/domain/enums/salesEnums';

export interface Opportunity {
  id: string;
  title: string;
  clientName: string;
  company: string;
  leadId?: string;
  stage: OpportunityStage;
  amount: number;
  probability: number; // 0 a 100
  expectedCloseDate: string; // YYYY-MM-DD
  owner: string;
  lostReason?: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateOpportunityDTO = Omit<
  Opportunity,
  'id' | 'createdAt' | 'updatedAt'
>;

export type UpdateOpportunityDTO = Partial<
  Omit<Opportunity, 'id' | 'createdAt' | 'updatedAt'>
>;