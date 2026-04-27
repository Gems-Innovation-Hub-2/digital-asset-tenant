import { redisJSONString } from "./json-string";
import { cacheEvents } from "./event";
import { redis } from "./client";

export const registerDependency = async (
  parentKey: string,
  childKey: string,
) => {
  await redis.sadd(`dependents:${parentKey}`, childKey);
};

export const deleteWithDependencies = async (key: string) => {
  await redisJSONString.del(key);
  const dependents = await redis.smembers(`dependents:${key}`);
  for (const depKey of dependents) {
    await deleteWithDependencies(depKey);
  }
  await redis.del(`dependents:${key}`);
};

cacheEvents.on("delete", ({ key }: { key: string }) => {
  deleteWithDependencies(key).catch(console.error);
});
