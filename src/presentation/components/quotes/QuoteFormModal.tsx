import { FormEvent, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';
import { Opportunity } from '@/domain/entities/Opportunity';
import { CreateQuoteDTO } from '@/domain/entities/Quote';
import { QuoteStatus } from '@/domain/enums/salesEnums';
import { calculateQuoteTotals } from '@/application/use-cases/salesBusinessRules';
import {
  Button,
  Input,
  Modal,
  Select,
  Textarea,
} from '@/presentation/components/ui';
import { MESSAGES } from '@/shared/constants/messages';
import { formatCurrency } from '@/shared/utils/formatters';
import styles from './QuoteFormModal.module.css';

interface QuoteFormModalProps {
  isOpen: boolean;
  opportunities: Opportunity[];
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (data: CreateQuoteDTO) => Promise<void>;
}

interface DraftItem {
  id: string;
  description: string;
  quantity: string;
  unitPrice: string;
}

const TAX_RATE = 0.12;

const getDefaultValidUntil = () => {
  const date = new Date();
  date.setDate(date.getDate() + 15);
  return date.toISOString().split('T')[0];
};

export function QuoteFormModal({
  isOpen,
  opportunities,
  isSubmitting,
  onClose,
  onSubmit,
}: QuoteFormModalProps) {
  const [opportunityId, setOpportunityId] = useState(
    opportunities[0]?.id ?? ''
  );
  const [validUntil, setValidUntil] = useState(getDefaultValidUntil());
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<DraftItem[]>([
    { id: uuidv4(), description: '', quantity: '1', unitPrice: '0' },
  ]);
  const [error, setError] = useState('');

  const opportunityOptions = useMemo(
    () =>
      opportunities.map((opp) => ({
        value: opp.id,
        label: `${opp.title} (${opp.clientName})`,
      })),
    [opportunities]
  );

  const totals = useMemo(() => {
    const normalized = items.map((item) => ({
      id: item.id,
      description: item.description,
      quantity: Math.max(0, Number(item.quantity) || 0),
      unitPrice: Math.max(0, Number(item.unitPrice) || 0),
    }));
    return calculateQuoteTotals(normalized, TAX_RATE);
  }, [items]);

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      { id: uuidv4(), description: '', quantity: '1', unitPrice: '0' },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleItemChange = (
    id: string,
    field: keyof Omit<DraftItem, 'id'>,
    value: string
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const selectedOpp = opportunities.find((o) => o.id === opportunityId);
    if (!selectedOpp) {
      setError(MESSAGES.QUOTES.VALIDATION.OPPORTUNITY_REQUIRED);
      return;
    }

    const validItems = totals.items.filter(
      (item) => item.description.trim().length > 0 && item.quantity >= 1
    );

    if (validItems.length === 0) {
      setError(MESSAGES.QUOTES.VALIDATION.MIN_ONE_ITEM);
      return;
    }

    const finalTotals = calculateQuoteTotals(validItems, TAX_RATE);

    await onSubmit({
      opportunityId: selectedOpp.id,
      opportunityTitle: selectedOpp.title,
      clientName: selectedOpp.clientName,
      items: finalTotals.items,
      subtotal: finalTotals.subtotal,
      taxRate: TAX_RATE,
      taxAmount: finalTotals.taxAmount,
      total: finalTotals.total,
      status: QuoteStatus.DRAFT,
      validUntil,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="large"
      title={MESSAGES.QUOTES.FORM_TITLE_CREATE}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
            {MESSAGES.COMMON.ACTIONS.CANCEL}
          </Button>
          <Button
            type="submit"
            form="quote-form"
            variant="primary"
            isLoading={isSubmitting}
          >
            {MESSAGES.COMMON.ACTIONS.SAVE}
          </Button>
        </>
      }
    >
      <form id="quote-form" className={styles.form} onSubmit={handleSubmit}>
        {error && <span className={styles.errorMsg}>{error}</span>}

        <div className={styles.rowTwo}>
          <Select
            label="Oportunidad asociada"
            options={opportunityOptions}
            placeholder="Selecciona una oportunidad"
            value={opportunityId}
            onChange={(e) => setOpportunityId(e.target.value)}
            required
          />
          <Input
            type="date"
            label="Válida hasta"
            value={validUntil}
            onChange={(e) => setValidUntil(e.target.value)}
            required
          />
        </div>

        <div className={styles.itemsSection}>
          <div className={styles.itemsHeader}>
            <span className={styles.sectionTitle}>Detalle de Productos / Servicios</span>
            <Button variant="secondary" onClick={handleAddItem}>
              <Plus size={14} />
              <span>{MESSAGES.QUOTES.ADD_ITEM_BUTTON}</span>
            </Button>
          </div>

          {items.map((item, index) => (
            <div key={item.id} className={styles.itemRow}>
              <Input
                label={index === 0 ? 'Descripción' : undefined}
                placeholder="Ej. Licencia Anual CRM"
                value={item.description}
                onChange={(e) =>
                  handleItemChange(item.id, 'description', e.target.value)
                }
                required
              />
              <Input
                type="number"
                min="1"
                label={index === 0 ? 'Cant.' : undefined}
                value={item.quantity}
                onChange={(e) =>
                  handleItemChange(item.id, 'quantity', e.target.value)
                }
                required
              />
              <Input
                type="number"
                min="0"
                step="0.01"
                label={index === 0 ? 'Precio Unit.' : undefined}
                value={item.unitPrice}
                onChange={(e) =>
                  handleItemChange(item.id, 'unitPrice', e.target.value)
                }
                required
              />
              <Button
                variant="ghost"
                destructive
                disabled={items.length <= 1}
                onClick={() => handleRemoveItem(item.id)}
                aria-label={MESSAGES.COMMON.ACTIONS.DELETE}
              >
                <Trash2 size={15} />
              </Button>
            </div>
          ))}

          <div className={styles.totalsBox}>
            <div className={styles.totalLine}>
              <span>Subtotal:</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className={styles.totalLine}>
              <span>IVA (12%):</span>
              <span>{formatCurrency(totals.taxAmount)}</span>
            </div>
            <div className={styles.grandTotal}>
              <span>Total:</span>
              <span>{formatCurrency(totals.total)}</span>
            </div>
          </div>
        </div>

        <Textarea
          label="Condiciones comerciales / Notas"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </form>
    </Modal>
  );
}