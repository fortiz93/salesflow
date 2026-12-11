import { v4 as uuidv4 } from 'uuid';
import {
  IActivityRepository,
  ILeadRepository,
  IOpportunityRepository,
  IQuoteRepository,
} from '@/domain/repositories/ISalesRepositories';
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
import { ActivityStatus } from '@/domain/enums/salesEnums';
import { LocalStorageCollection } from '@/infrastructure/storage/localStorageAdapter';
import {
  INITIAL_ACTIVITIES,
  INITIAL_LEADS,
  INITIAL_OPPORTUNITIES,
  INITIAL_QUOTES,
} from '@/infrastructure/storage/seedData';

const STORAGE_KEYS = {
  LEADS: 'salesflow_leads_v1',
  OPPORTUNITIES: 'salesflow_opportunities_v1',
  QUOTES: 'salesflow_quotes_v1',
  ACTIVITIES: 'salesflow_activities_v1',
} as const;

export class LocalStorageLeadRepository implements ILeadRepository {
  private collection = new LocalStorageCollection<Lead>(
    STORAGE_KEYS.LEADS,
    INITIAL_LEADS
  );

  getAll(): Promise<Lead[]> {
    return this.collection.getAll();
  }

  getById(id: string): Promise<Lead | null> {
    return this.collection.getById(id);
  }

  create(data: CreateLeadDTO): Promise<Lead> {
    const now = new Date().toISOString();
    const newLead: Lead = {
      ...data,
      id: uuidv4(),
      isConverted: false,
      createdAt: now,
      updatedAt: now,
    };
    return this.collection.insert(newLead);
  }

  update(id: string, data: UpdateLeadDTO): Promise<Lead> {
    return this.collection.update(id, (current) => ({
      ...current,
      ...data,
      updatedAt: new Date().toISOString(),
    }));
  }

  delete(id: string): Promise<void> {
    return this.collection.delete(id);
  }
}

export class LocalStorageOpportunityRepository implements IOpportunityRepository {
  private collection = new LocalStorageCollection<Opportunity>(
    STORAGE_KEYS.OPPORTUNITIES,
    INITIAL_OPPORTUNITIES
  );

  getAll(): Promise<Opportunity[]> {
    return this.collection.getAll();
  }

  getById(id: string): Promise<Opportunity | null> {
    return this.collection.getById(id);
  }

  create(data: CreateOpportunityDTO): Promise<Opportunity> {
    const now = new Date().toISOString();
    const newOpp: Opportunity = {
      ...data,
      id: uuidv4(),
      createdAt: now,
      updatedAt: now,
    };
    return this.collection.insert(newOpp);
  }

  update(id: string, data: UpdateOpportunityDTO): Promise<Opportunity> {
    return this.collection.update(id, (current) => ({
      ...current,
      ...data,
      updatedAt: new Date().toISOString(),
    }));
  }

  delete(id: string): Promise<void> {
    return this.collection.delete(id);
  }
}

export class LocalStorageQuoteRepository implements IQuoteRepository {
  private collection = new LocalStorageCollection<Quote>(
    STORAGE_KEYS.QUOTES,
    INITIAL_QUOTES
  );

  getAll(): Promise<Quote[]> {
    return this.collection.getAll();
  }

  getById(id: string): Promise<Quote | null> {
    return this.collection.getById(id);
  }

  async create(data: CreateQuoteDTO): Promise<Quote> {
    const existing = await this.collection.getAll();
    const nextNumber = String(existing.length + 1).padStart(3, '0');
    const year = new Date().getFullYear();
    const now = new Date().toISOString();

    const newQuote: Quote = {
      ...data,
      id: uuidv4(),
      quoteNumber: `COT-${year}-${nextNumber}`,
      createdAt: now,
      updatedAt: now,
    };
    return this.collection.insert(newQuote);
  }

  update(id: string, data: UpdateQuoteDTO): Promise<Quote> {
    return this.collection.update(id, (current) => ({
      ...current,
      ...data,
      updatedAt: new Date().toISOString(),
    }));
  }

  delete(id: string): Promise<void> {
    return this.collection.delete(id);
  }
}

export class LocalStorageActivityRepository implements IActivityRepository {
  private collection = new LocalStorageCollection<Activity>(
    STORAGE_KEYS.ACTIVITIES,
    INITIAL_ACTIVITIES
  );

  getAll(): Promise<Activity[]> {
    return this.collection.getAll();
  }

  getById(id: string): Promise<Activity | null> {
    return this.collection.getById(id);
  }

  create(data: CreateActivityDTO): Promise<Activity> {
    const now = new Date().toISOString();
    const newActivity: Activity = {
      ...data,
      id: uuidv4(),
      status: ActivityStatus.PENDING,
      createdAt: now,
      updatedAt: now,
    };
    return this.collection.insert(newActivity);
  }

  update(id: string, data: UpdateActivityDTO): Promise<Activity> {
    return this.collection.update(id, (current) => ({
      ...current,
      ...data,
      updatedAt: new Date().toISOString(),
    }));
  }

  delete(id: string): Promise<void> {
    return this.collection.delete(id);
  }
}

// Instancias singleton inyectadas hacia la capa de Aplicación
export const leadRepository: ILeadRepository = new LocalStorageLeadRepository();
export const opportunityRepository: IOpportunityRepository =
  new LocalStorageOpportunityRepository();
export const quoteRepository: IQuoteRepository = new LocalStorageQuoteRepository();
export const activityRepository: IActivityRepository =
  new LocalStorageActivityRepository();