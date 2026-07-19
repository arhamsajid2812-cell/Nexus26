/**
 * @fileoverview Custom application error classes for the domain layer.
 * Enforces structured error handling across the application.
 */

export class AppError extends Error {
  public readonly code: string;
  public readonly statusCode: number;

  constructor(message: string, code: string, statusCode: number = 500) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    
    // Maintains proper stack trace for where our error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 'VALIDATION_ERROR', 400);
    this.name = 'ValidationError';
  }
}

export class AIProviderError extends AppError {
  constructor(message: string) {
    super(message, 'AI_PROVIDER_ERROR', 502);
    this.name = 'AIProviderError';
  }
}

export class EntityNotFoundError extends AppError {
  constructor(entity: string, id: string) {
    super(`${entity} with ID ${id} not found`, 'NOT_FOUND', 404);
    this.name = 'EntityNotFoundError';
  }
}
