import { describe, it, expect } from 'vitest';
import { 
  FanSchema, 
  IncidentSchema, 
  AIRecommendationSchema 
} from '@/lib/validations/domain.schema';

describe('Domain Schemas', () => {
  describe('FanSchema', () => {
    it('should validate a correct fan object', () => {
      const validFan = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        locationNodeId: 'Gate-A',
      };
      expect(() => FanSchema.parse(validFan)).not.toThrow();
    });

    it('should fail on invalid uuid', () => {
      const invalidFan = { id: 'not-a-uuid', locationNodeId: 'Gate-A' };
      expect(() => FanSchema.parse(invalidFan)).toThrow();
    });
  });

  describe('IncidentSchema', () => {
    it('should validate correct incident payload', () => {
      const incident = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        type: 'medical',
        severity: 'high',
        locationNodeId: 'Zone-B',
        status: 'reported',
        timestamp: new Date().toISOString(),
      };
      expect(() => IncidentSchema.parse(incident)).not.toThrow();
    });

    it('should fail on invalid severity', () => {
      const incident = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        type: 'medical',
        severity: 'world_ending', // Invalid
        locationNodeId: 'Zone-B',
        status: 'reported',
        timestamp: new Date().toISOString(),
      };
      expect(() => IncidentSchema.parse(incident)).toThrow();
    });
  });

  describe('AIRecommendationSchema', () => {
    it('should enforce confidence score bounds', () => {
      const rec = {
        generatedAction: 'Send 2 units to the gate.',
        confidenceScore: 1.5, // Invalid, max 1.0
        reasoning: 'Because there is a crowd surge.',
        targetAudience: 'staff',
      };
      expect(() => AIRecommendationSchema.parse(rec)).toThrow();
    });
  });
});
