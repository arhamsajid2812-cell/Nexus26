/**
 * @fileoverview Telemetry service to track application events.
 */
import { Logger } from '../logger';

export const Telemetry = {
  trackEvent: (eventName: string, properties?: Record<string, unknown>) => {
    // In a real app, this would push to DataDog / PostHog / AppInsights
    Logger.info(`[TELEMETRY] Event: ${eventName}`, properties);
  },
  trackError: (error: Error, context?: Record<string, unknown>) => {
    Logger.error(`[TELEMETRY] Exception Tracked`, { message: error.message, stack: error.stack, ...context });
  }
};
