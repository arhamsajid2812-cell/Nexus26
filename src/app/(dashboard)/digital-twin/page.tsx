import React from 'react';
import styles from './page.module.css';
import { DigitalTwinService } from '@/application/services/DigitalTwinService';
import { Wind, Battery, Train, Thermometer, AlertTriangle } from 'lucide-react';

export default function DigitalTwinDashboard() {
  const initialState = DigitalTwinService.getState();

  // Helper to convert density score to a color hex
  const getDensityColor = (score: number) => {
    if (score >= 90) return 'var(--danger)';
    if (score >= 75) return 'var(--warning)';
    return 'var(--success)';
  };

  // Helper to place zones abstractly around the stadium map
  const getZonePosition = (index: number, total: number) => {
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    // Radius % from center
    const rx = 40; 
    const ry = 40;
    return {
      left: `calc(50% + ${Math.cos(angle) * rx}% - 30px)`,
      top: `calc(50% + ${Math.sin(angle) * ry}% - 30px)`
    };
  };

  return (
    <div className={styles.grid}>
      {/* Left Sidebar Info Panels */}
      <div className={styles.sidebar}>
        <div className={styles.panelCard}>
          <div className={styles.panelHeader}>
            <Wind size={18} /> Environmental Systems
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Thermometer size={14}/> Core Temp</span>
              <span style={{ color: 'var(--foreground)' }}>{initialState.environment.temperatureC}°C</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Battery size={14}/> HVAC Load</span>
              <span style={{ color: 'var(--foreground)' }}>{initialState.environment.energyUsageKw} kW</span>
            </div>
          </div>
        </div>

        <div className={styles.panelCard}>
          <div className={styles.panelHeader}>
            <Train size={18} /> Transport Flow
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {initialState.transport.map(t => (
              <div key={t.mode} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ textTransform: 'capitalize', color: 'var(--text-secondary)' }}>{t.mode}</span>
                <span style={{ 
                  color: t.status === 'optimal' ? 'var(--success)' : 'var(--danger)',
                  fontSize: '0.85rem',
                  padding: '0.2rem 0.5rem',
                  background: t.status === 'optimal' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  borderRadius: '4px'
                }}>
                  {t.estimatedWaitMinutes}m wait
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Map View */}
      <div className={styles.mapContainer}>
        <div className={styles.mapGrid}></div>
        <div className={styles.stadiumOutline}>
          <div className={styles.pitch}></div>
        </div>

        {/* Dynamic Zone Overlays */}
        {initialState.zones.map((zone, index) => {
          const pos = getZonePosition(index, initialState.zones.length);
          const color = getDensityColor(zone.overallDensityScore);
          
          return (
            <div key={zone.id} className={styles.zoneNode} style={pos}>
              <div 
                className={styles.zonePulse} 
                style={{ 
                  backgroundColor: `color-mix(in srgb, ${color} 80%, transparent)`,
                  color: color 
                }}
              >
                {zone.overallDensityScore}%
                
                {/* Simulated Incident Marker (if density is extremely high) */}
                {zone.overallDensityScore >= 90 && (
                  <AlertTriangle className={styles.incidentMarker} size={24} />
                )}
              </div>
              <div className={styles.zoneLabel}>{zone.id}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
