import { redis } from "./client";

export const redisJSONString = {
  set: async <T>(key: string, value: T, ttl?: number) => {
    await redis.set(key, JSON.stringify(value));
    if (ttl) await redis.expire(key, ttl);
  },

  get: async <T>(key: string): Promise<T | null> => {
    const data = await redis.get(key);
    if (!data) return null;
    return JSON.parse(data) as T;
  },

  del: async (key: string) => {
    await redis.del(key);
  },

  sadd: async (setKey: string, member: string) => redis.sadd(setKey, member),
  smembers: async (setKey: string) => redis.smembers(setKey),
};
