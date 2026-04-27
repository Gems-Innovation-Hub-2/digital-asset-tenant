import { Queue } from "bullmq";
import { redisConnection } from "./redis";
import type { JsonValue } from "@digital-asset/database/prisma/generated/prisma/internal/prismaNamespace";
import type { ReportType } from "@digital-asset/constant";

export const REPORT_QUEUE_NAME = "generate-report";

export const reportQueue = new Queue(REPORT_QUEUE_NAME, {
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

export type ReportJobData = {
  id: string;
  type: ReportType;
  filters: JsonValue;
};

export const addReportJob = async (data: ReportJobData) => {
  return reportQueue.add(REPORT_QUEUE_NAME, data, {
    attempts: 3,
    backoff: { type: "exponential", delay: 5000 },
    removeOnComplete: true,
    removeOnFail: false,
  });
};
