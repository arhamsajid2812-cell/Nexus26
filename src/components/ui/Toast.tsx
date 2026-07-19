'use client';

import React, { useState, useEffect } from 'react';
import styles from './Toast.module.css';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
}

// Global state for toasts (a simple implementation for demonstration without heavy libraries)
let listeners: ((toasts: ToastMessage[]) => void)[] = [];
let toasts: ToastMessage[] = [];

export const toast = (message: Omit<ToastMessage, 'id'>) => {
  const id = Math.random().toString(36).substring(2, 9);
  toasts = [...toasts, { ...message, id }];
  listeners.forEach((listener) => listener(toasts));

  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    listeners.forEach((listener) => listener(toasts));
  }, 5000);
};

const removeToast = (id: string) => {
  toasts = toasts.filter((t) => t.id !== id);
  listeners.forEach((listener) => listener(toasts));
};

/**
 * @fileoverview Accessible Toast provider.
 */
export const ToastProvider: React.FC = () => {
  const [currentToasts, setCurrentToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    listeners.push(setCurrentToasts);
    return () => {
      listeners = listeners.filter((l) => l !== setCurrentToasts);
    };
  }, []);

  if (currentToasts.length === 0) return null;

  return (
    <div className={styles.toastContainer} aria-live="polite" aria-atomic="true">
      {currentToasts.map((t) => (
        <div key={t.id} className={`${styles.toast} ${styles[t.variant || 'info']}`} role="status">
          <div className={styles.content}>
            <span className={styles.title}>{t.title}</span>
            {t.description && <span className={styles.description}>{t.description}</span>}
          </div>
          <button 
            className={styles.closeButton} 
            onClick={() => removeToast(t.id)}
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
};
