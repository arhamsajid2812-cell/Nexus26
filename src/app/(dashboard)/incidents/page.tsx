'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

const INCIDENTS = [
  { id: 'INC-1042', title: 'Medical Emergency', location: 'Section 112', severity: 'critical', time: '2 mins ago' },
  { id: 'INC-1043', title: 'Spill on Concourse', location: 'Level 2, North', severity: 'low', time: '15 mins ago' },
];

export default function IncidentsModule() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ marginBottom: '0.5rem' }}>Incident Command</h2>
          <p style={{ color: 'var(--muted-foreground)' }}>Real-time emergency protocols and dispatcher.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>Report Incident</Button>
      </div>

      <div className={styles.incidentList}>
        {INCIDENTS.map(inc => (
          <Card key={inc.id} className={`${styles.incidentCard} ${inc.severity === 'critical' ? styles.incidentCritical : ''}`}>
            <CardHeader style={{ paddingBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <CardTitle>{inc.title}</CardTitle>
                <Badge variant={inc.severity === 'critical' ? 'destructive' : 'secondary'}>{inc.severity.toUpperCase()}</Badge>
              </div>
              <CardDescription>{inc.location} • {inc.time}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="sm" variant="outline">View AI Response Protocol</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Report New Incident"
        footer={<Button onClick={() => setIsModalOpen(false)}>Submit Report</Button>}
      >
        <p style={{ marginBottom: '1rem', color: 'var(--muted-foreground)' }}>
          The AI Incident Commander will automatically triage and dispatch the nearest response team.
        </p>
        {/* Placeholder for actual form elements */}
        <div style={{ padding: '2rem', backgroundColor: 'var(--secondary)', borderRadius: '6px', textAlign: 'center' }}>
          Form Configuration Required
        </div>
      </Modal>
    </div>
  );
}
