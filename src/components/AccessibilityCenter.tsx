'use client';

import React, { useState } from 'react';
import { useAccessibility } from '@/application/context/AccessibilityProvider';
import { Settings, Mic, MicOff, Type, Maximize, Moon, Sun, Contrast, BookOpen, Volume2, Play, Pause, Square, Activity, LayoutTemplate } from 'lucide-react';
import styles from './AccessibilityCenter.module.css';

export function AccessibilityCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    theme, setTheme, fontScale, setFontScale, dyslexiaMode, setDyslexiaMode,
    reducedMotion, setReducedMotion, isListening, startListening, stopListening,
    speak, pauseSpeaking, resumeSpeaking, stopSpeaking, speechRate, setSpeechRate,
    voiceURI, setVoiceURI, autoReadAI, setAutoReadAI, availableVoices
  } = useAccessibility();

  return (
    <div className={styles.container}>
      <button 
        className={styles.fab} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Accessibility Center"
        title="Accessibility Settings"
      >
        <Settings size={24} />
      </button>

      {isOpen && (
        <div className={styles.panel} role="dialog" aria-label="Accessibility Options">
          <div className={styles.header}>
            <h3>Accessibility Center</h3>
            <button onClick={() => setIsOpen(false)} aria-label="Close panel" className={styles.closeBtn}>&times;</button>
          </div>
          
          <div className={styles.grid}>
            
            <div className={styles.section}>
              <div className={styles.sectionHeader}><LayoutTemplate size={16} /> Theme</div>
              <div className={styles.sectionDesc}>Adjust the color palette and contrast</div>
              <div className={styles.btnGroup}>
                <button onClick={() => setTheme('dark')} className={theme === 'dark' ? styles.active : ''}><Moon size={16}/> Dark</button>
                <button onClick={() => setTheme('light')} className={theme === 'light' ? styles.active : ''}><Sun size={16}/> Light</button>
                <button onClick={() => setTheme('high-contrast')} className={theme === 'high-contrast' ? styles.active : ''}><Contrast size={16}/> Contrast</button>
                <button onClick={() => setTheme('reading')} className={theme === 'reading' ? styles.active : ''}><BookOpen size={16}/> Reading</button>
              </div>
            </div>

            <div className={styles.section}>
              <div className={styles.sectionHeader}><Type size={16} /> Typography</div>
              <div className={styles.sectionDesc}>Modify font size and letter spacing</div>
              <div className={styles.btnGroup}>
                <button onClick={() => setFontScale('md')} className={fontScale === 'md' ? styles.active : ''}>Default</button>
                <button onClick={() => setFontScale('lg')} className={fontScale === 'lg' ? styles.active : ''}><Maximize size={16}/> Large</button>
                <button onClick={() => setDyslexiaMode(!dyslexiaMode)} className={dyslexiaMode ? styles.active : ''}><Type size={16}/> Dyslexia</button>
              </div>
            </div>
            
            <div className={styles.section}>
              <div className={styles.sectionHeader}><Volume2 size={16} /> Text to Speech</div>
              <div className={styles.sectionDesc}>Screen reader and voice settings</div>
              
              <div className={styles.speechControls}>
                <button onClick={() => speak('Testing Text to Speech functionality.')} className={styles.active}><Play size={14}/> Test</button>
                <button onClick={pauseSpeaking}><Pause size={14}/></button>
                <button onClick={resumeSpeaking}><Play size={14}/></button>
                <button onClick={stopSpeaking}><Square size={14}/></button>
              </div>
              
              <select 
                className={styles.select} 
                value={voiceURI || ''} 
                onChange={e => setVoiceURI(e.target.value)}
                aria-label="Voice Selector"
              >
                <option value="" disabled>Select Voice</option>
                {availableVoices.map(v => (
                  <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
                ))}
              </select>
              
              <div className={styles.rangeRow}>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2" 
                  step="0.25" 
                  value={speechRate} 
                  onChange={e => setSpeechRate(parseFloat(e.target.value))}
                  className={styles.range}
                  aria-label="Reading Speed"
                />
                <div className={styles.rangeValue}>{speechRate}x</div>
              </div>
              
              <div className={styles.toggleRow}>
                <span className={styles.toggleLabel}>Auto-read AI Copilot</span>
                <input 
                  type="checkbox" 
                  checked={autoReadAI} 
                  onChange={e => setAutoReadAI(e.target.checked)}
                  aria-label="Toggle Auto-read AI Copilot"
                />
              </div>
            </div>

            <div className={styles.section}>
              <div className={styles.sectionHeader}><Activity size={16} /> Voice & Motion</div>
              <div className={styles.sectionDesc}>Voice navigation and animation controls</div>
              <div className={styles.btnGroup}>
                <button onClick={isListening ? stopListening : startListening} className={isListening ? styles.activeRecording : ''}>
                  {isListening ? <Mic size={16}/> : <MicOff size={16}/>} Dictation
                </button>
                <button onClick={() => setReducedMotion(!reducedMotion)} className={reducedMotion ? styles.active : ''}>
                  Reduced Motion
                </button>
              </div>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}
