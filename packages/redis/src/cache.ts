import type { ZodType } from "zod";
import { cacheEvents } from "./event";
import { redisJSONString } from "./json-string";
import type { CacheEventsPayload } from "./types";

cacheEvents.on("create", async ({ key, value, ttl }: CacheEventsPayload) => {
  if (!value) {
    return;
  }

  try {
    await redisJSONString.set(key, value, ttl);
  } catch {
    // ignore
  }
});

cacheEvents.on("update", async ({ key, value, ttl }: CacheEventsPayload) => {
  if (!value) {
    return;
  }

  try {
    await redisJSONString.set(key, value, ttl);
  } catch {
    // ignore
  }
});

cacheEvents.on("delete", async ({ key }: CacheEventsPayload) => {
  try {
    await redisJSONString.del(key);
  } catch {
    // ignore
  }
});

export const cache = {
  set: redisJSONString.set,
  delete: (key: string) => cacheEvents.emit("delete", { key }),
  get: async <T>(key: string, schema: ZodType<T>): Promise<T | null> => {
    const raw = await redisJSONString.get<string>(key);
    if (!raw) return null;

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      await redisJSONString.del(key);
      return null;
    }

    try {
      return schema.parse(parsed);
    } catch {
      await redisJSONString.del(key);
      return null;
    }
  },
};
