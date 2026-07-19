'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAccessibility } from '@/application/context/AccessibilityProvider';
import { Volume2, Pause, Play, Square, X } from 'lucide-react';
import styles from './TextSelectionToolbar.module.css';

export function TextSelectionToolbar() {
  const { speak, pauseSpeaking, resumeSpeaking, stopSpeaking, currentlyReadingText, readingCharIndex } = useAccessibility();
  const [selection, setSelection] = useState<{ text: string; x: number; y: number } | null>(null);
  const [isReading, setIsReading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleRead = useCallback((textToRead: string) => {
    setIsReading(true);
    setIsPaused(false);
    speak(textToRead);
  }, [speak]);

  const handlePause = useCallback(() => {
    setIsPaused(true);
    pauseSpeaking();
  }, [pauseSpeaking]);

  const handleResume = useCallback(() => {
    setIsPaused(false);
    resumeSpeaking();
  }, [resumeSpeaking]);

  const handleStop = useCallback(() => {
    setIsReading(false);
    setIsPaused(false);
    stopSpeaking();
  }, [stopSpeaking]);

  const handleClose = useCallback(() => {
    handleStop();
    setSelection(null);
  }, [handleStop]);

  useEffect(() => {
    const handleMouseUp = () => {
      setTimeout(() => {
        const activeSelection = window.getSelection();
        if (activeSelection && !activeSelection.isCollapsed && activeSelection.toString().trim().length > 0) {
          const range = activeSelection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          setSelection({
            text: activeSelection.toString().trim(),
            x: rect.left + rect.width / 2,
            y: rect.top - 10
          });
        }
      }, 50);
    };

    const handleDocumentClick = () => {
      const activeSelection = window.getSelection();
      if (!activeSelection || activeSelection.isCollapsed) {
        if (!isReading) {
          setSelection(null);
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey && event.key.toLowerCase() === 'r') {
        const activeSelection = window.getSelection();
        if (activeSelection && !activeSelection.isCollapsed) {
          handleRead(activeSelection.toString().trim());
        }
      }
      if (event.key === 'Escape') {
        handleStop();
        setSelection(null);
      }
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isReading, handleRead, handleStop]);

  // Caption tracking logic for highlights
  const renderCaption = () => {
    if (!currentlyReadingText) return null;
    const textBefore = currentlyReadingText.substring(0, readingCharIndex);
    const textAfterAndCurrent = currentlyReadingText.substring(readingCharIndex);
    // Find the end of the current word
    const nextSpace = textAfterAndCurrent.indexOf(' ');
    let currentWord = textAfterAndCurrent;
    let textAfter = '';
    if (nextSpace !== -1) {
      currentWord = textAfterAndCurrent.substring(0, nextSpace);
      textAfter = textAfterAndCurrent.substring(nextSpace);
    }
    
    return (
      <div className={styles.captionOverlay}>
        <span>{textBefore}</span>
        <mark className={styles.highlight}>{currentWord}</mark>
        <span>{textAfter}</span>
      </div>
    );
  };

  return (
    <>
      {renderCaption()}
      {selection && (
        <div 
          className={styles.toolbar} 
          style={{ left: Math.max(10, selection.x), top: Math.max(10, selection.y) }}
          onClick={(e) => e.stopPropagation()}
        >
          {!isReading ? (
            <button className={styles.btn} onClick={() => handleRead(selection.text)} title="Read Aloud (Alt+R)">
              <Volume2 size={16} /> Read
            </button>
          ) : (
            <>
              {isPaused ? (
                <button className={styles.btn} onClick={handleResume} title="Resume">
                  <Play size={16} /> Resume
                </button>
              ) : (
                <button className={styles.btn} onClick={handlePause} title="Pause">
                  <Pause size={16} /> Pause
                </button>
              )}
              <button className={styles.btn} onClick={handleStop} title="Stop">
                <Square size={16} /> Stop
              </button>
            </>
          )}
          <div className={styles.divider} />
          <button className={styles.btnClose} onClick={handleClose} title="Close (Esc)">
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}
