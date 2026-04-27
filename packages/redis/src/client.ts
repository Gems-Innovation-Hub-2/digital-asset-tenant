import { RedisClient } from "bun";

const REDIS_URL = Bun.env["REDIS_URL"] ?? "";

export const redis = new RedisClient(REDIS_URL);
