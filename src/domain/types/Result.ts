/**
 * @fileoverview Generic Result type for predictable error handling without try/catch hell.
 */

export type Success<T> = { success: true; data: T };
export type Failure<E = Error> = { success: false; error: E };

export type Result<T, E = Error> = Success<T> | Failure<E>;

export const success = <T>(data: T): Success<T> => ({ success: true, data });
export const failure = <E = Error>(error: E): Failure<E> => ({ success: false, error });
