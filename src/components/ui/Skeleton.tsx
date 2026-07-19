import React from 'react';
import styles from './Skeleton.module.css';

export type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * @fileoverview Skeleton loader for suspense boundaries and loading states.
 */
export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`${styles.skeleton} ${className}`}
        {...props}
      />
    );
  }
);
Skeleton.displayName = 'Skeleton';
