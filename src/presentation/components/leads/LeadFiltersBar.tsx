import { LEAD_SOURCE_LABELS, LeadSource } from '@/domain/enums/salesEnums';
import { Button, Input, Select } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './LeadFiltersBar.module.css';

interface LeadFiltersBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sourceFilter: string;
  onSourceFilterChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  onClearFilters: () => void;
}

const SOURCE_OPTIONS = Object.values(LeadSource).map((value) => ({
  value,
  label: LEAD_SOURCE_LABELS[value],
}));

const STATUS_OPTIONS = [
  { value: 'ACTIVE', label: MESSAGES.LEADS.LABELS.STATUS_ACTIVE },
  { value: 'CONVERTED', label: MESSAGES.LEADS.LABELS.STATUS_CONVERTED },
];

export function LeadFiltersBar({
  searchTerm,
  onSearchChange,
  sourceFilter,
  onSourceFilterChange,
  statusFilter,
  onStatusFilterChange,
  onClearFilters,
}: LeadFiltersBarProps) {
  const hasFilters = Boolean(searchTerm || sourceFilter || statusFilter);

  return (
    <div className={styles.bar}>
      <div className={styles.searchBox}>
        <Input
          placeholder={MESSAGES.COMMON.ACTIONS.SEARCH_PLACEHOLDER}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label={MESSAGES.COMMON.ACTIONS.SEARCH_PLACEHOLDER}
        />
      </div>

      <div className={styles.filterSelect}>
        <Select
          options={SOURCE_OPTIONS}
          placeholder="Todos los canales"
          value={sourceFilter}
          onChange={(e) => onSourceFilterChange(e.target.value)}
          aria-label={MESSAGES.LEADS.LABELS.SOURCE}
        />
      </div>

      <div className={styles.filterSelect}>
        <Select
          options={STATUS_OPTIONS}
          placeholder="Todos los estados"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          aria-label="Estado del lead"
        />
      </div>

      {hasFilters && (
        <Button variant="ghost" onClick={onClearFilters}>
          {MESSAGES.COMMON.ACTIONS.CLEAR_FILTERS}
        </Button>
      )}
    </div>
  );
}