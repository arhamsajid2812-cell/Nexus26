/**
 * @fileoverview Base Repository Contract following DDD.
 */
import { Result } from '../types/Result';

export interface IRepository<T, ID = string> {
  findById(id: ID): Promise<Result<T>>;
  findAll(): Promise<Result<T[]>>;
  save(entity: T): Promise<Result<T>>;
  delete(id: ID): Promise<Result<boolean>>;
}
