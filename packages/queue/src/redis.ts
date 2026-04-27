import type { RedisOptions } from "bullmq";

const { REDIS_HOST, REDIS_PORT, REDIS_PASSWORD, REDIS_USERNAME } = Bun.env;

export const redisConnection: RedisOptions = {
  host: REDIS_HOST ?? "",
  port: Number(REDIS_PORT ?? 6379),
  password: REDIS_PASSWORD ?? "",
  username: REDIS_USERNAME ?? "",
};
