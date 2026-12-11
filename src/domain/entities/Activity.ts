import { ActivityStatus, ActivityType } from '@/domain/enums/salesEnums';

export interface Activity {
  id: string;
  title: string;
  type: ActivityType;
  dueDate: string; // ISO string o YYYY-MM-DDTHH:mm
  owner: string;
  status: ActivityStatus;
  leadId?: string;
  opportunityId?: string;
  relatedEntityName: string;
  notes: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateActivityDTO = Omit<
  Activity,
  'id' | 'status' | 'completedAt' | 'createdAt' | 'updatedAt'
>;

export type UpdateActivityDTO = Partial<
  Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>
>;