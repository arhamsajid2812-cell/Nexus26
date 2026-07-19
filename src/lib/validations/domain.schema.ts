import { z } from 'zod';

/**
 * @fileoverview Domain model Zod schemas.
 * These schemas act as the single source of truth for entity shapes,
 * used for both TypeScript type inference and runtime AI output validation.
 */

// --- 1. Accessibility ---

export const AccessibilityProfileSchema = z.object({
  requiresWheelchair: z.boolean(),
  sensoryPreferences: z.enum(['standard', 'quiet-zone']),
  language: z.string().length(2).describe('ISO 639-1 language code (e.g., en, es)'),
});

// --- 2. Fans & Users ---

export const FanSchema = z.object({
  id: z.string().uuid(),
  locationNodeId: z.string().min(1),
  accessibilityProfile: AccessibilityProfileSchema.optional(),
});

// --- 3. Venue & Infrastructure ---

export const GateStatusSchema = z.enum(['open', 'closed', 'restricted']);

export const GateSchema = z.object({
  id: z.string().min(1),
  status: GateStatusSchema,
  currentDensitySqM: z.number().min(0).max(10).describe('Crowd density in people per square meter'),
  throughputRate: z.number().min(0).describe('People passing through per minute'),
});

export const ZoneSchema = z.object({
  id: z.string().min(1),
  gates: z.array(GateSchema),
  overallDensityScore: z.number().min(0).max(100),
});

export const VenueSchema = z.object({
  id: z.string().min(1),
  zones: z.array(ZoneSchema),
  totalCapacity: z.number().positive(),
});

// --- 4. Incidents & Operations ---

export const IncidentSeveritySchema = z.enum(['low', 'medium', 'high', 'critical']);
export const IncidentTypeSchema = z.enum(['medical', 'fire', 'queue_surge', 'weather', 'lost_child', 'suspicious_object', 'power_failure', 'blocked_exit']);
export const IncidentStatusSchema = z.enum(['reported', 'investigating', 'resolved']);

export const IncidentSchema = z.object({
  id: z.string().uuid(),
  type: IncidentTypeSchema,
  severity: IncidentSeveritySchema,
  locationNodeId: z.string().min(1),
  status: IncidentStatusSchema,
  timestamp: z.string().datetime(),
});

export const TransportStateSchema = z.object({
  mode: z.enum(['subway', 'bus', 'rideshare']),
  status: z.enum(['optimal', 'delayed', 'offline']),
  estimatedWaitMinutes: z.number().min(0),
});

export const EnvironmentalStateSchema = z.object({
  temperatureC: z.number(),
  airQualityIndex: z.number().min(0).max(500),
  energyUsageKw: z.number().min(0),
  wasteLevelPercent: z.number().min(0).max(100),
});

export const DigitalTwinStateSchema = z.object({
  timestamp: z.string().datetime(),
  zones: z.array(ZoneSchema),
  activeIncidents: z.array(IncidentSchema),
  transport: z.array(TransportStateSchema),
  environment: EnvironmentalStateSchema,
});

// --- 5. AI Recommendations ---

export const AIRecommendationSchema = z.object({
  generatedAction: z.string().min(10).describe('Human-readable instruction or narrative.'),
  confidenceScore: z.number().min(0).max(1).describe('AI confidence level in this recommendation.'),
  reasoning: z.string().min(10).describe('Explanation of why this action was generated based on context.'),
  targetAudience: z.enum(['fan', 'staff', 'emergency']).default('staff'),
});

// --- Type Exports ---

export type AccessibilityProfile = z.infer<typeof AccessibilityProfileSchema>;
export type Fan = z.infer<typeof FanSchema>;
export type Gate = z.infer<typeof GateSchema>;
export type Zone = z.infer<typeof ZoneSchema>;
export type Venue = z.infer<typeof VenueSchema>;
export type Incident = z.infer<typeof IncidentSchema>;
export type TransportState = z.infer<typeof TransportStateSchema>;
export type EnvironmentalState = z.infer<typeof EnvironmentalStateSchema>;
export type DigitalTwinState = z.infer<typeof DigitalTwinStateSchema>;
export type AIRecommendation = z.infer<typeof AIRecommendationSchema>;
