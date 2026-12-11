import { QuoteStatus } from '@/domain/enums/salesEnums';

export interface QuoteItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Quote {
  id: string;
  quoteNumber: string;
  opportunityId: string;
  opportunityTitle: string;
  clientName: string;
  items: QuoteItem[];
  subtotal: number;
  taxRate: number; // Ej. 0.12 para 12%
  taxAmount: number;
  total: number;
  status: QuoteStatus;
  validUntil: string; // YYYY-MM-DD
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateQuoteDTO = Omit<
  Quote,
  'id' | 'quoteNumber' | 'createdAt' | 'updatedAt'
>;

export type UpdateQuoteDTO = Partial<
  Omit<Quote, 'id' | 'quoteNumber' | 'createdAt' | 'updatedAt'>
>;