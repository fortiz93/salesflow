import { ReactNode } from 'react';
import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  badge?: ReactNode;
}

export function StatCard({
  label,
  value,
  subtitle,
  icon,
  badge,
}: StatCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <span className={styles.iconBox}>{icon}</span>
      </div>
      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        {badge}
      </div>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
    </article>
  );
}