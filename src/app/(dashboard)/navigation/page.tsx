'use client';

import React from 'react';
import styles from './page.module.css';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function NavigationModule() {
  return (
    <div className={styles.container}>
      <div>
        <h2 style={{ marginBottom: '0.5rem' }}>Navigation & Routing</h2>
        <p style={{ color: 'var(--muted-foreground)' }}>Dynamic pathfinding and accessibility routing.</p>
      </div>

      <div className={styles.cardGrid}>
        <Card>
          <CardHeader>
            <CardTitle>Active Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>1,240</div>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted-foreground)', marginTop: '0.5rem' }}>
              Currently guided fans
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Accessibility Escorts</CardTitle>
          </CardHeader>
          <CardContent>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>14</div>
              <Badge variant="secondary">In Progress</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Live Stadium Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={styles.mapPlaceholder}>
            Interactive Digital Twin Map Integration (Phase 8)
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
