import { LeadSource } from '@/domain/enums/salesEnums';

export interface Lead {
  id: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  source: LeadSource;
  estimatedBudget: number;
  notes: string;
  isConverted: boolean;
  convertedOpportunityId?: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateLeadDTO = Omit<
  Lead,
  'id' | 'isConverted' | 'convertedOpportunityId' | 'createdAt' | 'updatedAt'
>;

export type UpdateLeadDTO = Partial<
  Omit<Lead, 'id' | 'createdAt' | 'updatedAt'>
>;