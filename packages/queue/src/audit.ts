import { Queue } from "bullmq";
import { redisConnection } from "./redis";

export const AUDIT_QUEUE_NAME = "audit-logs";

export const auditQueue = new Queue(AUDIT_QUEUE_NAME, {
  connection: redisConnection,
  defaultJobOptions: {
    removeOnComplete: true,
    attempts: 5,
    backoff: {
      type: "exponential",
      delay: 1000,
    },
  },
});
