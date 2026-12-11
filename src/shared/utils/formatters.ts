export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-GT', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return '-';
  const normalized = dateStr.includes('T') ? dateStr.split('T')[0] : dateStr;
  const [year, month, day] = normalized.split('-').map(Number);
  if (!year || !month || !day) return dateStr;

  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const isDateOverdue = (dateStr: string): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const normalized = dateStr.includes('T') ? dateStr.split('T')[0] : dateStr;
  const [year, month, day] = normalized.split('-').map(Number);
  const target = new Date(year, month - 1, day);
  target.setHours(0, 0, 0, 0);

  return target.getTime() < today.getTime();
};

export const isDateToday = (dateStr: string): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const normalized = dateStr.includes('T') ? dateStr.split('T')[0] : dateStr;
  const [year, month, day] = normalized.split('-').map(Number);
  const target = new Date(year, month - 1, day);
  target.setHours(0, 0, 0, 0);

  return target.getTime() === today.getTime();
};