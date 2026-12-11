import { CreateLeadDTO, Lead, UpdateLeadDTO } from '@/domain/entities/Lead';
import {
  CreateOpportunityDTO,
  Opportunity,
  UpdateOpportunityDTO,
} from '@/domain/entities/Opportunity';
import { CreateQuoteDTO, Quote, UpdateQuoteDTO } from '@/domain/entities/Quote';
import {
  Activity,
  CreateActivityDTO,
  UpdateActivityDTO,
} from '@/domain/entities/Activity';

export interface ILeadRepository {
  getAll(): Promise<Lead[]>;
  getById(id: string): Promise<Lead | null>;
  create(data: CreateLeadDTO): Promise<Lead>;
  update(id: string, data: UpdateLeadDTO): Promise<Lead>;
  delete(id: string): Promise<void>;
}

export interface IOpportunityRepository {
  getAll(): Promise<Opportunity[]>;
  getById(id: string): Promise<Opportunity | null>;
  create(data: CreateOpportunityDTO): Promise<Opportunity>;
  update(id: string, data: UpdateOpportunityDTO): Promise<Opportunity>;
  delete(id: string): Promise<void>;
}

export interface IQuoteRepository {
  getAll(): Promise<Quote[]>;
  getById(id: string): Promise<Quote | null>;
  create(data: CreateQuoteDTO): Promise<Quote>;
  update(id: string, data: UpdateQuoteDTO): Promise<Quote>;
  delete(id: string): Promise<void>;
}

export interface IActivityRepository {
  getAll(): Promise<Activity[]>;
  getById(id: string): Promise<Activity | null>;
  create(data: CreateActivityDTO): Promise<Activity>;
  update(id: string, data: UpdateActivityDTO): Promise<Activity>;
  delete(id: string): Promise<void>;
}