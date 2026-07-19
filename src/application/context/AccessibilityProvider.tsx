'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type Theme = 'dark' | 'light' | 'high-contrast' | 'reading';
type FontScale = 'sm' | 'md' | 'lg' | 'xl';

interface AccessibilityContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  dyslexiaMode: boolean;
  setDyslexiaMode: (v: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  
  // Speech Output
  speak: (text: string) => void;
  pauseSpeaking: () => void;
  resumeSpeaking: () => void;
  stopSpeaking: () => void;
  speechRate: number;
  setSpeechRate: (rate: number) => void;
  voiceURI: string | null;
  setVoiceURI: (uri: string) => void;
  autoReadAI: boolean;
  setAutoReadAI: (v: boolean) => void;
  availableVoices: SpeechSynthesisVoice[];
  
  // Voice Input
  isListening: boolean;
  startListening: () => void;
  stopListening: () => void;
  lastVoiceCommand: string | null;
  
  // Highlight Tracking
  currentlyReadingText: string | null;
  readingCharIndex: number;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') return (localStorage.getItem('a11y-theme') as Theme) || 'dark';
    return 'dark';
  });
  const [fontScale, setFontScaleState] = useState<FontScale>(() => {
    if (typeof window !== 'undefined') return (localStorage.getItem('a11y-font') as FontScale) || 'md';
    return 'md';
  });
  const [dyslexiaMode, setDyslexiaModeState] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('a11y-dyslexia') === 'true';
    return false;
  });
  const [reducedMotion, setReducedMotionState] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('a11y-motion') === 'true';
    return false;
  });
  
  const [speechRate, setSpeechRateState] = useState<number>(() => {
    if (typeof window !== 'undefined') return parseFloat(localStorage.getItem('a11y-speechRate') || '1');
    return 1;
  });
  const [voiceURI, setVoiceURIState] = useState<string | null>(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('a11y-voiceURI') || null;
    return null;
  });
  const [autoReadAI, setAutoReadAIState] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('a11y-autoReadAI') === 'true';
    return false;
  });
  
  const [currentlyReadingText, setCurrentlyReadingText] = useState<string | null>(null);
  const [readingCharIndex, setReadingCharIndex] = useState<number>(0);
  
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [lastVoiceCommand, setLastVoiceCommand] = useState<string | null>(null);

  const updateRootClasses = useCallback(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;
    root.className = '';
    
    if (theme === 'light') root.classList.add('theme-light');
    if (theme === 'high-contrast') root.classList.add('a11y-high-contrast');
    if (theme === 'reading') root.classList.add('a11y-reading-mode');
    
    if (fontScale !== 'md') root.classList.add(`font-scale-${fontScale}`);
    if (dyslexiaMode) root.classList.add('a11y-dyslexia');
    if (reducedMotion) root.classList.add('a11y-reduced-motion');
  }, [theme, fontScale, dyslexiaMode, reducedMotion]);

  useEffect(() => {
    updateRootClasses();
  }, [updateRootClasses]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        setAvailableVoices(window.speechSynthesis.getVoices());
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const setTheme = (t: Theme) => { setThemeState(t); localStorage.setItem('a11y-theme', t); };
  const setFontScale = (s: FontScale) => { setFontScaleState(s); localStorage.setItem('a11y-font', s); };
  const setDyslexiaMode = (v: boolean) => { setDyslexiaModeState(v); localStorage.setItem('a11y-dyslexia', String(v)); };
  const setReducedMotion = (v: boolean) => { setReducedMotionState(v); localStorage.setItem('a11y-motion', String(v)); };
  const setSpeechRate = (r: number) => { setSpeechRateState(r); localStorage.setItem('a11y-speechRate', String(r)); };
  const setVoiceURI = (u: string) => { setVoiceURIState(u); localStorage.setItem('a11y-voiceURI', u); };
  const setAutoReadAI = (v: boolean) => { setAutoReadAIState(v); localStorage.setItem('a11y-autoReadAI', String(v)); };

  // TTS
  const speak = useCallback((text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speechRate;
      if (voiceURI) {
        const voice = availableVoices.find(v => v.voiceURI === voiceURI);
        if (voice) utterance.voice = voice;
      }
      
      utterance.onstart = () => {
        setCurrentlyReadingText(text);
        setReadingCharIndex(0);
      };
      
      utterance.onboundary = (event) => {
        setReadingCharIndex(event.charIndex);
      };
      
      utterance.onend = () => {
        setCurrentlyReadingText(null);
        setReadingCharIndex(0);
      };
      
      utterance.onerror = () => {
        setCurrentlyReadingText(null);
        setReadingCharIndex(0);
      };

      window.speechSynthesis.speak(utterance);
    }
  }, [speechRate, voiceURI, availableVoices]);

  const pauseSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.pause();
  }, []);

  const resumeSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.resume();
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setCurrentlyReadingText(null);
      setReadingCharIndex(0);
    }
  }, []);

  // STT
  const startListening = useCallback(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      recognition.onstart = () => setIsListening(true);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        setLastVoiceCommand(transcript);
        
        // Basic Voice Navigation Rules
        if (transcript.includes('dark mode')) setTheme('dark');
        if (transcript.includes('light mode')) setTheme('light');
        if (transcript.includes('reading mode')) setTheme('reading');
        if (transcript.includes('dyslexia mode')) setDyslexiaMode(true);
        if (transcript.includes('increase font') || transcript.includes('larger font')) setFontScale('lg');
        if (transcript.includes('open digital twin')) window.location.href = '/digital-twin';
        if (transcript.includes('navigate to incidents') || transcript.includes('open incidents')) window.location.href = '/incidents';
        if (transcript.includes('navigate to crowd') || transcript.includes('open crowd')) window.location.href = '/crowd';
      };
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      
      recognition.start();
    }
  }, []);

  const stopListening = useCallback(() => {
    setIsListening(false);
  }, []);

  return (
    <AccessibilityContext.Provider value={{
      theme, setTheme, fontScale, setFontScale, dyslexiaMode, setDyslexiaMode,
      reducedMotion, setReducedMotion, speak, pauseSpeaking, resumeSpeaking, stopSpeaking,
      speechRate, setSpeechRate, voiceURI, setVoiceURI, autoReadAI, setAutoReadAI, availableVoices,
      isListening, startListening, stopListening, lastVoiceCommand,
      currentlyReadingText, readingCharIndex
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error('useAccessibility must be used within an AccessibilityProvider');
  return context;
};
