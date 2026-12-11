import { Lead } from '@/domain/entities/Lead';
import { Opportunity } from '@/domain/entities/Opportunity';
import { Quote } from '@/domain/entities/Quote';
import { Activity } from '@/domain/entities/Activity';
import {
  ActivityStatus,
  ActivityType,
  LeadSource,
  OpportunityStage,
  QuoteStatus,
} from '@/domain/enums/salesEnums';

const now = new Date();
const daysFromNow = (days: number): string => {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

const isoDaysFromNow = (days: number): string => {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    fullName: 'Valeria Mendoza',
    company: 'Grupo Logístico del Sur',
    email: 'vmendoza@logisticasur.com',
    phone: '+502 5512-3489',
    source: LeadSource.WHATSAPP,
    estimatedBudget: 18500,
    notes: 'Interesada en licenciamiento anual para 25 usuarios operativos.',
    isConverted: true,
    convertedOpportunityId: 'opp-1',
    createdAt: isoDaysFromNow(-12),
    updatedAt: isoDaysFromNow(-10),
  },
  {
    id: 'lead-2',
    fullName: 'Carlos Méndez',
    company: 'Inmobiliaria Horizonte',
    email: 'cmendez@horizonte.gt',
    phone: '+502 4490-1122',
    source: LeadSource.PHONE,
    estimatedBudget: 9200,
    notes: 'Llamó solicitando demo de automatización de seguimiento de clientes.',
    isConverted: false,
    createdAt: isoDaysFromNow(-4),
    updatedAt: isoDaysFromNow(-4),
  },
  {
    id: 'lead-3',
    fullName: 'Sofía Castellanos',
    company: 'Clínica Dental Sonrisa',
    email: 'scastellanos@clinicasonrisa.com',
    phone: '+502 3301-7788',
    source: LeadSource.SOCIAL_MEDIA,
    estimatedBudget: 4800,
    notes: 'Llegó por campaña de LinkedIn. Busca integrar agenda y recordatorios.',
    isConverted: false,
    createdAt: isoDaysFromNow(-2),
    updatedAt: isoDaysFromNow(-2),
  },
  {
    id: 'lead-4',
    fullName: 'Roberto Alvarado',
    company: 'Distribuidora El Roble',
    email: 'ralvarado@elroble.com.gt',
    phone: '+502 5899-0011',
    source: LeadSource.EMAIL,
    estimatedBudget: 26000,
    notes: 'Solicita propuesta formal para renovación de ERP comercial.',
    isConverted: true,
    convertedOpportunityId: 'opp-2',
    createdAt: isoDaysFromNow(-18),
    updatedAt: isoDaysFromNow(-15),
  },
];

export const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Implementación CRM - Grupo Logístico del Sur',
    clientName: 'Valeria Mendoza',
    company: 'Grupo Logístico del Sur',
    leadId: 'lead-1',
    stage: OpportunityStage.PROPOSAL_SENT,
    amount: 19600,
    probability: 65,
    expectedCloseDate: daysFromNow(10),
    owner: 'Ana Morales',
    createdAt: isoDaysFromNow(-10),
    updatedAt: isoDaysFromNow(-3),
  },
  {
    id: 'opp-2',
    title: 'Suite Comercial Enterprise - El Roble',
    clientName: 'Roberto Alvarado',
    company: 'Distribuidora El Roble',
    leadId: 'lead-4',
    stage: OpportunityStage.NEGOTIATION,
    amount: 28000,
    probability: 80,
    expectedCloseDate: daysFromNow(5),
    owner: 'Diego Herrera',
    createdAt: isoDaysFromNow(-15),
    updatedAt: isoDaysFromNow(-1),
  },
  {
    id: 'opp-3',
    title: 'Módulo de Analítica - Agroexportadora Maya',
    clientName: 'Lucía Paredes',
    company: 'Agroexportadora Maya',
    stage: OpportunityStage.QUALIFIED,
    amount: 12400,
    probability: 40,
    expectedCloseDate: daysFromNow(20),
    owner: 'Ana Morales',
    createdAt: isoDaysFromNow(-7),
    updatedAt: isoDaysFromNow(-5),
  },
  {
    id: 'opp-4',
    title: 'Licencias Corporativas - FinTech Nova',
    clientName: 'Javier Ortega',
    company: 'FinTech Nova',
    stage: OpportunityStage.WON,
    amount: 15000,
    probability: 100,
    expectedCloseDate: daysFromNow(-2),
    owner: 'Diego Herrera',
    createdAt: isoDaysFromNow(-25),
    updatedAt: isoDaysFromNow(-2),
  },
  {
    id: 'opp-5',
    title: 'Portal B2B - Textilera Moderna',
    clientName: 'Marta Solís',
    company: 'Textilera Moderna',
    stage: OpportunityStage.NEW,
    amount: 7500,
    probability: 20,
    expectedCloseDate: daysFromNow(30),
    owner: 'Ana Morales',
    createdAt: isoDaysFromNow(-1),
    updatedAt: isoDaysFromNow(-1),
  },
];

export const INITIAL_QUOTES: Quote[] = [
  {
    id: 'quote-1',
    quoteNumber: 'COT-2026-001',
    opportunityId: 'opp-1',
    opportunityTitle: 'Implementación CRM - Grupo Logístico del Sur',
    clientName: 'Valeria Mendoza',
    items: [
      {
        id: 'qi-1',
        description: 'Licencia Anual SalesFlow Pro (25 usuarios)',
        quantity: 25,
        unitPrice: 500,
        subtotal: 12500,
      },
      {
        id: 'qi-2',
        description: 'Migración de datos y capacitación presencial',
        quantity: 1,
        unitPrice: 5000,
        subtotal: 5000,
      },
    ],
    subtotal: 17500,
    taxRate: 0.12,
    taxAmount: 2100,
    total: 19600,
    status: QuoteStatus.SENT,
    validUntil: daysFromNow(15),
    notes: 'Incluye soporte prioritario durante los primeros 90 días.',
    createdAt: isoDaysFromNow(-3),
    updatedAt: isoDaysFromNow(-3),
  },
  {
    id: 'quote-2',
    quoteNumber: 'COT-2026-002',
    opportunityId: 'opp-4',
    opportunityTitle: 'Licencias Corporativas - FinTech Nova',
    clientName: 'Javier Ortega',
    items: [
      {
        id: 'qi-3',
        description: 'Plan Enterprise Anual + API Webhook',
        quantity: 1,
        unitPrice: 13392.86,
        subtotal: 13392.86,
      },
    ],
    subtotal: 13392.86,
    taxRate: 0.12,
    taxAmount: 1607.14,
    total: 15000,
    status: QuoteStatus.ACCEPTED,
    validUntil: daysFromNow(5),
    notes: 'Contrato firmado y orden de compra emitida.',
    createdAt: isoDaysFromNow(-6),
    updatedAt: isoDaysFromNow(-2),
  },
];

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    title: 'Llamada de revisión de propuesta económica',
    type: ActivityType.CALL,
    dueDate: daysFromNow(-1), // Vencida ayer para probar alerta
    owner: 'Ana Morales',
    status: ActivityStatus.PENDING,
    opportunityId: 'opp-1',
    relatedEntityName: 'Grupo Logístico del Sur',
    notes: 'Confirmar si el directorio financiero aprobó el alcance.',
    createdAt: isoDaysFromNow(-3),
    updatedAt: isoDaysFromNow(-3),
  },
  {
    id: 'act-2',
    title: 'Enviar mensaje WhatsApp con agenda de demo',
    type: ActivityType.WHATSAPP,
    dueDate: daysFromNow(0), // Hoy
    owner: 'Diego Herrera',
    status: ActivityStatus.PENDING,
    leadId: 'lead-2',
    relatedEntityName: 'Carlos Méndez (Inmobiliaria Horizonte)',
    notes: 'Proponer horarios para el jueves por la mañana.',
    createdAt: isoDaysFromNow(-1),
    updatedAt: isoDaysFromNow(-1),
  },
  {
    id: 'act-3',
    title: 'Reunión de cierre y firma de contrato',
    type: ActivityType.MEETING,
    dueDate: daysFromNow(2),
    owner: 'Diego Herrera',
    status: ActivityStatus.PENDING,
    opportunityId: 'opp-2',
    relatedEntityName: 'Distribuidora El Roble',
    notes: 'Revisar cláusula de SLA con gerente de TI.',
    createdAt: isoDaysFromNow(-2),
    updatedAt: isoDaysFromNow(-2),
  },
  {
    id: 'act-4',
    title: 'Primer contacto por correo de bienvenida',
    type: ActivityType.EMAIL,
    dueDate: daysFromNow(-2),
    owner: 'Ana Morales',
    status: ActivityStatus.COMPLETED,
    leadId: 'lead-3',
    relatedEntityName: 'Sofía Castellanos (Clínica Dental Sonrisa)',
    notes: 'Brochure comercial enviado.',
    completedAt: isoDaysFromNow(-2),
    createdAt: isoDaysFromNow(-2),
    updatedAt: isoDaysFromNow(-2),
  },
];