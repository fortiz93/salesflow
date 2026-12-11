import { MESSAGES } from '@/shared/constants/messages';
import styles from './LoadingSpinner.module.css';

interface LoadingSpinnerProps {
  label?: string;
}

export function LoadingSpinner({
  label = MESSAGES.APP.LOADING_DATA,
}: LoadingSpinnerProps) {
  return (
    <div className={styles.wrapper} role="status">
      <div className={styles.spinner} />
      <span>{label}</span>
    </div>
  );
}