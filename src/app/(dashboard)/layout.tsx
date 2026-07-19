'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './layout.module.css';
import { ToastProvider } from '@/components/ui/Toast';
import { NexusProvider } from '@/application/context/NexusProvider';
import { ShieldAlert, LayoutDashboard, Map, Navigation, Users, Activity, Hexagon } from 'lucide-react';
import { TextSelectionToolbar } from '@/components/TextSelectionToolbar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Command Center', icon: <LayoutDashboard size={18} /> },
    { href: '/digital-twin', label: 'Digital Twin', icon: <Map size={18} /> },
    { href: '/navigation', label: 'Navigation AI', icon: <Navigation size={18} /> },
    { href: '/crowd', label: 'Crowd Intelligence', icon: <Users size={18} /> },
    { href: '/incidents', label: 'Incident Commander', icon: <ShieldAlert size={18} /> },
  ];

  return (
    <NexusProvider>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <div className={styles.logo}>
            <Hexagon className={styles.logoIcon} size={28} />
            Nexus26
          </div>
          
          <nav className={styles.nav}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.sidebarFooter}>
            <div className={styles.systemStatus}>
              <div className={styles.pulseGreen}></div>
              <span>System Optimal</span>
            </div>
          </div>
        </aside>
        
        <main className={styles.main}>
          <header className={styles.header}>
            <div className={styles.headerTitle}>
              <Activity size={20} color="var(--ai-accent)" />
              FIFA AI Operations
            </div>
            {/* Header widgets can go here */}
          </header>
          
          <div className={styles.content}>
            {children}
          </div>
        </main>
        
        <ToastProvider />
        <TextSelectionToolbar />
      </div>
    </NexusProvider>
  );
}
