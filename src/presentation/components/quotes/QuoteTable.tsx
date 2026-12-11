import { Check, Send, Trash2, X } from 'lucide-react';
import { Quote } from '@/domain/entities/Quote';
import { QUOTE_STATUS_LABELS, QuoteStatus } from '@/domain/enums/salesEnums';
import { Badge, BadgeTone, Button } from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import { formatCurrency, formatDate } from '@/shared/utils/formatters';
import styles from './QuoteTable.module.css';

interface QuoteTableProps {
  quotes: Quote[];
  isChangingStatus: boolean;
  onChangeStatus: (quote: Quote, status: QuoteStatus) => void;
  onDelete: (quote: Quote) => void;
}

const STATUS_TONE: Record<QuoteStatus, BadgeTone> = {
  DRAFT: 'neutral',
  SENT: 'info',
  ACCEPTED: 'success',
  REJECTED: 'danger',
};

export function QuoteTable({
  quotes,
  isChangingStatus,
  onChangeStatus,
  onDelete,
}: QuoteTableProps) {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>N.º Cotización</th>
            <th className={styles.th}>Oportunidad / Cliente</th>
            <th className={styles.th}>Ítems</th>
            <th className={styles.th}>Total (IVA inc.)</th>
            <th className={styles.th}>Validez</th>
            <th className={styles.th}>Estado</th>
            <th className={styles.th} style={{ textAlign: 'right' }}>
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {quotes.map((quote) => (
            <tr key={quote.id} className={styles.tr}>
              <td className={`${styles.td} ${styles.quoteCode}`}>
                {quote.quoteNumber}
              </td>
              <td className={styles.td}>
                <div className={styles.primaryInfo}>
                  <span className={styles.title}>{quote.opportunityTitle}</span>
                  <span className={styles.subText}>{quote.clientName}</span>
                </div>
              </td>
              <td className={`${styles.td} ${styles.subText} tabularNums`}>
                {quote.items.length} ítem(s)
              </td>
              <td className={`${styles.td} ${styles.amount}`}>
                {formatCurrency(quote.total)}
              </td>
              <td className={`${styles.td} ${styles.subText} tabularNums`}>
                {formatDate(quote.validUntil)}
              </td>
              <td className={styles.td}>
                <Badge tone={STATUS_TONE[quote.status]}>
                  {QUOTE_STATUS_LABELS[quote.status]}
                </Badge>
              </td>
              <td className={styles.td}>
                <div className={styles.actions}>
                  {quote.status === QuoteStatus.DRAFT && (
                    <Button
                      variant="secondary"
                      disabled={isChangingStatus}
                      onClick={() => onChangeStatus(quote, QuoteStatus.SENT)}
                    >
                      <Send size={14} />
                      <span>{MESSAGES.QUOTES.SEND_BUTTON}</span>
                    </Button>
                  )}

                  {quote.status === QuoteStatus.SENT && (
                    <>
                      <Button
                        variant="secondary"
                        disabled={isChangingStatus}
                        onClick={() =>
                          onChangeStatus(quote, QuoteStatus.ACCEPTED)
                        }
                      >
                        <Check size={14} />
                        <span>{MESSAGES.QUOTES.ACCEPT_BUTTON}</span>
                      </Button>
                      <Button
                        variant="ghost"
                        destructive
                        disabled={isChangingStatus}
                        onClick={() =>
                          onChangeStatus(quote, QuoteStatus.REJECTED)
                        }
                        title={MESSAGES.QUOTES.REJECT_BUTTON}
                      >
                        <X size={15} />
                      </Button>
                    </>
                  )}

                  <Button
                    variant="ghost"
                    destructive
                    onClick={() => onDelete(quote)}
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