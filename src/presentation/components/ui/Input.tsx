import { InputHTMLAttributes, TextareaHTMLAttributes, useId } from 'react';
import styles from './Input.module.css';

interface BaseFieldProps {
  label?: string;
  error?: string;
  required?: boolean;
}

interface InputProps
  extends BaseFieldProps,
    InputHTMLAttributes<HTMLInputElement> {}

export function Input({
  label,
  error,
  required,
  className = '',
  id,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.requiredMark}>*</span>}
        </label>
      )}
      <input
        id={inputId}
        className={`${styles.input} ${error ? styles.inputError : ''} ${className}`}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}

interface TextareaProps
  extends BaseFieldProps,
    TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function Textarea({
  label,
  error,
  required,
  className = '',
  id,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
          {required && <span className={styles.requiredMark}>*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`${styles.textarea} ${error ? styles.inputError : ''} ${className}`}
        aria-invalid={Boolean(error)}
        {...rest}
      />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}