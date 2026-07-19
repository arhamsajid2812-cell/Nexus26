'use client';

import React from 'react';
import styles from './page.module.css';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const ZONES = [
  { id: 'North Gate A', density: 85, status: 'warning' },
  { id: 'South Gate B', density: 42, status: 'optimal' },
  { id: 'East Concourse', density: 92, status: 'critical' },
  { id: 'West Concourse', density: 60, status: 'optimal' },
];

export default function CrowdModule() {
  return (
    <div className={styles.container}>
      <div>
        <h2 style={{ marginBottom: '0.5rem' }}>Crowd Intelligence</h2>
        <p style={{ color: 'var(--muted-foreground)' }}>Predictive density tracking and flow optimization.</p>
      </div>

      <div className={styles.zoneGrid}>
        <Card>
          <CardHeader>
            <CardTitle>Global Density</CardTitle>
          </CardHeader>
          <CardContent>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>78%</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>AI Intervention</CardTitle>
          </CardHeader>
          <CardContent style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ fontSize: '0.875rem' }}>AI recommends throttling East Concourse ingress.</p>
            <Button size="sm" variant="outline">Execute Recommendation</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Zone Telemetry</CardTitle>
        </CardHeader>
        <CardContent>
          {ZONES.map(zone => (
            <div key={zone.id} className={styles.zoneItem}>
              <span style={{ fontWeight: 500 }}>{zone.id}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span>{zone.density}%</span>
                <Badge variant={zone.status === 'critical' ? 'destructive' : zone.status === 'warning' ? 'outline' : 'default'}>
                  {zone.status.toUpperCase()}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
