import { Inject, Injectable } from '@nestjs/common';
import * as Redis from 'ioredis';

export const RedisClientProvider = Symbol('RedisClientProvider');

@Injectable()
export class CacheService {
  constructor(@Inject(RedisClientProvider) private readonly client: Redis.Redis) {}

  onApplicationShutdown(): void {
    this.client.disconnect();
  }

  getClient(): Redis.Redis {
    return this.client;
  }

  async setWithExpiry(key: string, value: string, ttlSeconds: number): Promise<void> {
    await this.client.set(key, value, 'EX', ttlSeconds);
  }

  get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  getByPattern(pattern: string): Promise<string[]> {
    return this.client.keys(pattern);
  }

  async deleteByPattern(pattern: string): Promise<number> {
    const keys = await this.getByPattern(pattern);

    if (keys.length) {
      return this.delete(...keys);
    }

    return 0;
  }

  delete(...keys: string[]): Promise<number> {
    return this.client.del(keys);
  }

  ttl(key: string): Promise<number> {
    return this.client.ttl(key);
  }

  updateTtl(key: string, ttlSeconds: number): Promise<number> {
    return this.client.expire(key, ttlSeconds);
  }
}
