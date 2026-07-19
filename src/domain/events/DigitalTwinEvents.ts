import { Incident } from '@/lib/validations/domain.schema';

export enum DigitalTwinEventTypes {
  CROWD_DENSITY_CHANGED = 'CROWD_DENSITY_CHANGED',
  INCIDENT_CREATED = 'INCIDENT_CREATED',
  INCIDENT_RESOLVED = 'INCIDENT_RESOLVED',
  GATE_STATUS_CHANGED = 'GATE_STATUS_CHANGED',
  TRANSPORT_DELAYED = 'TRANSPORT_DELAYED',
  WEATHER_ALERT = 'WEATHER_ALERT',
}

export interface CrowdDensityChangedPayload {
  zoneId: string;
  newDensity: number;
}

export interface IncidentCreatedPayload {
  incident: Incident;
}

export interface GateStatusChangedPayload {
  gateId: string;
  newStatus: 'open' | 'closed' | 'restricted';
}

export type DigitalTwinEvent = 
  | CrowdDensityChangedPayload 
  | IncidentCreatedPayload 
  | GateStatusChangedPayload;
