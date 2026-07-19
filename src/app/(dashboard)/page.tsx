'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';
import { useAIQuery } from '@/application/hooks/useAIQuery';
import { useAccessibility } from '@/application/context/AccessibilityProvider';
import { 
  Users, Clock, ShieldCheck, CloudRain,
  Activity, Zap, Leaf, Train, Wifi, BrainCircuit, Send, Volume2, Mic, Trash2, Copy, Check, User
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  text: string;
}

export default function DashboardOverview() {
  const { ask, isLoading, response, error } = useAIQuery();
  const { speak, isListening, startListening, stopListening, lastVoiceCommand, autoReadAI } = useAccessibility();
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, response]);

  useEffect(() => {
    if (lastVoiceCommand && isListening) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery(lastVoiceCommand);
    }
  }, [lastVoiceCommand, isListening]);

  // Handle AI Response streaming simulation
  useEffect(() => {
    if (response) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChatHistory(prev => [...prev, { id: Date.now().toString(), role: 'ai', text: response }]);
      
      if (autoReadAI) {
        speak(response);
      }
    }
  }, [response, autoReadAI, speak]);

  useEffect(() => {
    if (error) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChatHistory(prev => [...prev, { id: Date.now().toString(), role: 'ai', text: `ERROR: ${error}` }]);
    }
  }, [error]);

  const handleAsk = (e?: React.FormEvent, presetQuery?: string) => {
    e?.preventDefault();
    const finalQuery = presetQuery || query;
    if (finalQuery.trim()) {
      setChatHistory(prev => [...prev, { id: Date.now().toString(), role: 'user', text: finalQuery }]);
      ask(finalQuery);
      setQuery('');
      stopListening();
    }
  };

  const clearChat = () => setChatHistory([]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const widgets = [
    { label: 'Live Crowd Risk', value: 'Low', icon: <Users size={16}/>, type: 'success', trend: 'Global capacity at 45%' },
    { label: 'AI Health Index', value: 'Optimal', icon: <BrainCircuit size={16}/>, type: 'ai', trend: '0 active anomalies' },
    { label: 'Emergency Status', value: 'Clear', icon: <ShieldCheck size={16}/>, type: 'success', trend: 'No incidents detected' },
    { label: 'Transport Status', value: 'On Time', icon: <Train size={16}/>, type: 'primary', trend: 'All metro lines running' },
    { label: 'Energy Usage', value: '420 kW', icon: <Zap size={16}/>, type: 'warning', trend: '-15% saved by AI HVAC' },
    { label: 'Network Health', value: '99.9%', icon: <Wifi size={16}/>, type: 'primary', trend: 'Stable 5G coverage' },
  ];

  return (
    <div className={styles.dashboardContainer}>
      
      <div className={styles.topRow}>
        {widgets.map((w, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.cardHeader}>
              <span>{w.label}</span>
              {w.icon}
            </div>
            <div className={`${styles.cardValue} ${styles[w.type]}`}>
              {w.value}
            </div>
            <div className={styles.cardSubtext}>{w.trend}</div>
          </div>
        ))}
      </div>

      <div className={styles.mainGrid}>
        
        <div className={styles.bentoGrid}>
          <div className={styles.card} style={{ gridColumn: 'span 2' }}>
            <div className={styles.cardHeader}>
              <span>Live Match Countdown</span>
              <Clock size={16}/>
            </div>
            <div className={`${styles.cardValue} ${styles.primary}`}>
              02:14:30
            </div>
            <div className={styles.cardSubtext}>Brazil vs Argentina - World Cup Final</div>
          </div>
          
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span>Weather</span>
              <CloudRain size={16}/>
            </div>
            <div className={styles.cardValue}>24°C</div>
            <div className={styles.cardSubtext}>Light Rain expected</div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <span>Carbon Saved</span>
              <Leaf size={16}/>
            </div>
            <div className={`${styles.cardValue} ${styles.success}`}>1.2t</div>
            <div className={styles.cardSubtext}>Today via AI HVAC optimization</div>
          </div>

          <div className={styles.card} style={{ gridColumn: 'span 2' }}>
            <div className={styles.cardHeader}>
              <span>AI Confidence</span>
              <Activity size={16}/>
            </div>
            <div className={`${styles.cardValue} ${styles.ai}`}>
              98.5%
            </div>
            <div className={styles.cardSubtext}>Operations Copilot Decision Accuracy</div>
          </div>
        </div>

        <div className={styles.aiPanel}>
          <div className={styles.aiHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <BrainCircuit size={20} className={styles.glowPulse} />
              Operations Copilot
            </div>
            <div className={styles.aiHeaderActions}>
              <button onClick={clearChat} className={styles.iconBtn} aria-label="Clear Chat" title="Clear Chat">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          <div className={styles.aiChat}>
            {chatHistory.length === 0 && (
              <div className={styles.cardSubtext} style={{ textAlign: 'center', marginTop: '2rem' }}>
                Nexus26 AI is ready. How can I assist with stadium operations today?
              </div>
            )}
            
            {chatHistory.map((msg) => (
              <div key={msg.id} className={`${styles.messageRow} ${msg.role === 'user' ? styles.user : styles.ai}`}>
                <div className={`${styles.avatar} ${msg.role === 'ai' ? styles.aiAvatar : ''}`}>
                  {msg.role === 'ai' ? <BrainCircuit size={18} /> : <User size={18} />}
                </div>
                
                <div className={styles.chatBubble}>
                  {msg.text}
                  
                  {msg.role === 'ai' && (
                    <div className={styles.chatActions}>
                      <span className={styles.badgeReasoning} title="Logic chain resolved deterministically">Reasoning ✓</span>
                      <span className={styles.badge} title="High confidence score">98% Confidence</span>
                      
                      <button 
                        onClick={() => speak(msg.text)} 
                        className={styles.iconBtn}
                        aria-label="Read aloud"
                      >
                        <Volume2 size={14} />
                      </button>
                      <button 
                        onClick={() => copyToClipboard(msg.text, msg.id)} 
                        className={styles.iconBtn}
                        aria-label="Copy response"
                      >
                        {copiedId === msg.id ? <Check size={14} color="var(--success)" /> : <Copy size={14} />}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className={`${styles.messageRow} ${styles.ai}`}>
                <div className={`${styles.avatar} ${styles.aiAvatar}`}>
                  <BrainCircuit size={18} className={styles.glowPulse} />
                </div>
                <div className={styles.chatBubble}>
                  <span className={styles.glowPulse} style={{ color: 'var(--ai-accent)' }}>Analyzing telemetry...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className={styles.quickPrompts}>
            <button className={styles.quickPromptChip} onClick={() => handleAsk(undefined, "Show me the busiest gates")}>
              Busiest Gates
            </button>
            <button className={styles.quickPromptChip} onClick={() => handleAsk(undefined, "Are there any active medical incidents?")}>
              Medical Incidents
            </button>
            <button className={styles.quickPromptChip} onClick={() => handleAsk(undefined, "Optimize HVAC for current crowd density")}>
              Optimize HVAC
            </button>
          </div>

          <form onSubmit={handleAsk} className={styles.aiInputWrapper}>
            <button 
              type="button" 
              onClick={isListening ? stopListening : startListening}
              className={styles.iconBtn}
              style={{ color: isListening ? 'var(--danger)' : 'var(--text-secondary)' }}
              title="Voice Input"
            >
              <Mic size={20} className={isListening ? styles.glowPulse : ''} />
            </button>
            <input 
              type="text"
              className={styles.aiInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isListening ? "Listening... Speak now" : "Ask Copilot..."}
            />
            <button type="submit" disabled={isLoading || !query.trim()} className={styles.aiSend}>
              <Send size={18} />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
