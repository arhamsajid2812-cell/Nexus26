import React from 'react';
import styles from './Badge.module.css';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
}

/**
 * @fileoverview Accessible Badge component for status indicators.
 */
export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className = '', variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${styles.badge} ${styles[variant]} ${className}`}
        {...props}
      />
    );
  }
);
Badge.displayName = 'Badge';
