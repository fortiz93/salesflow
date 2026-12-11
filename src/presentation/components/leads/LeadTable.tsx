import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import { Lead } from '@/domain/entities/Lead';
import { LEAD_SOURCE_LABELS } from '@/domain/enums/salesEnums';
import { Badge, Button } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import { formatCurrency, formatDate } from '@/shared/utils/formatters';
import styles from './LeadTable.module.css';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
  onConvert: (lead: Lead) => void;
}

export function LeadTable({
  leads,
  onEdit,
  onDelete,
  onConvert,
}: LeadTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Prospecto / Empresa</th>
            <th className={styles.th}>Contacto</th>
            <th className={styles.th}>Canal</th>
            <th className={styles.th}>Presupuesto Est.</th>
            <th className={styles.th}>Estado</th>
            <th className={styles.th}>Registro</th>
            <th className={styles.th} style={{ textAlign: 'right' }}>
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className={styles.tr}>
              <td className={styles.td}>
                <div className={styles.primaryInfo}>
                  <span className={styles.name}>{lead.fullName}</span>
                  <span className={styles.subText}>{lead.company || '—'}</span>
                </div>
              </td>
              <td className={styles.td}>
                <div className={styles.primaryInfo}>
                  <span>{lead.email}</span>
                  <span className={`${styles.subText} tabularNums`}>
                    {lead.phone}
                  </span>
                </div>
              </td>
              <td className={styles.td}>
                <Badge tone="neutral">{LEAD_SOURCE_LABELS[lead.source]}</Badge>
              </td>
              <td className={`${styles.td} ${styles.budget}`}>
                {formatCurrency(lead.estimatedBudget)}
              </td>
              <td className={styles.td}>
                {lead.isConverted ? (
                  <Badge tone="success">
                    {MESSAGES.LEADS.LABELS.STATUS_CONVERTED}
                  </Badge>
                ) : (
                  <Badge tone="info">
                    {MESSAGES.LEADS.LABELS.STATUS_ACTIVE}
                  </Badge>
                )}
              </td>
              <td className={`${styles.td} ${styles.subText} tabularNums`}>
                {formatDate(lead.createdAt)}
              </td>
              <td className={styles.td}>
                <div className={styles.actions}>
                  {!lead.isConverted && (
                    <Button
                      variant="secondary"
                      onClick={() => onConvert(lead)}
                      title={MESSAGES.LEADS.CONVERT_BUTTON}
                    >
                      <ArrowUpRight size={15} />
                      <span>Convertir</span>
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    onClick={() => onEdit(lead)}
                    aria-label={MESSAGES.COMMON.ACTIONS.EDIT}
                  >
                    <Pencil size={15} />
                  </Button>
                  <Button
                    variant="ghost"
                    destructive
                    onClick={() => onDelete(lead)}
                    aria-label={MESSAGES.COMMON.ACTIONS.DELETE}
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}