'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { DigitalTwinState } from '@/lib/validations/domain.schema';

interface NexusContextType {
  digitalTwin: DigitalTwinState | null;
  updateDigitalTwin: (state: DigitalTwinState) => void;
}

const NexusContext = createContext<NexusContextType | undefined>(undefined);

export function NexusProvider({ children }: { children: ReactNode }) {
  const [digitalTwin, setDigitalTwin] = useState<DigitalTwinState | null>(null);

  const updateDigitalTwin = (state: DigitalTwinState) => {
    setDigitalTwin(state);
  };

  return (
    <NexusContext.Provider value={{ digitalTwin, updateDigitalTwin }}>
      {children}
    </NexusContext.Provider>
  );
}

export function useNexus() {
  const context = useContext(NexusContext);
  if (context === undefined) {
    throw new Error('useNexus must be used within a NexusProvider');
  }
  return context;
}
