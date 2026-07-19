import React from 'react';
import styles from './Spinner.module.css';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'default' | 'lg';
  variant?: 'default' | 'primary';
}

/**
 * @fileoverview Accessible loading spinner.
 * Uses role="status" and aria-live="polite" to notify screen readers of loading state.
 */
export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className = '', size = 'default', variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        aria-label="Loading"
        className={`${styles.spinner} ${size !== 'default' ? styles[size] : ''} ${variant === 'primary' ? styles.primary : ''} ${className}`}
        {...props}
      />
    );
  }
);
Spinner.displayName = 'Spinner';
