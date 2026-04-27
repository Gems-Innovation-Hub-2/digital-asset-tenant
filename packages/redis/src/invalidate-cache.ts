import { redis } from "./client";

export const invalidateCache = async (
  module: string,
  visited = new Set<string>(),
): Promise<void> => {
  if (visited.has(module)) return;
  visited.add(module);

  const keys = await redis.smembers(`rel:${module}`);
  for (const key of keys) await redis.del(key);

  await redis.del(`rel:${module}`);

  const dependents = await redis.smembers(`moduleDeps:${module}`);
  for (const dep of dependents) {
    await invalidateCache(dep, visited);
  }
};
