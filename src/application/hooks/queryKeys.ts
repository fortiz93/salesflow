export const SALESFLOW_QUERY_KEYS = {
  leads: {
    all: ['leads'] as const,
    detail: (id: string) => ['leads', id] as const,
  },
  opportunities: {
    all: ['opportunities'] as const,
    detail: (id: string) => ['opportunities', id] as const,
  },
  quotes: {
    all: ['quotes'] as const,
    detail: (id: string) => ['quotes', id] as const,
  },
  activities: {
    all: ['activities'] as const,
    detail: (id: string) => ['activities', id] as const,
  },
} as const;