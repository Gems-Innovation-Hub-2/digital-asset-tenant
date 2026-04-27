import { EMAIL_TYPE } from "@digital-asset/constant";
import { Queue } from "bullmq";
import { redisConnection } from "./redis";

export interface ForgotPasswordData {
  name: string;
  resetURL: string;
}

export interface PasswordChangedData {
  name: string;
  loginURL: string;
}

export interface OnboardData {
  name: string;
  dashboardURL: string;
}

export interface InvitationData {
  name: string;
  activateURL: string;
}

export interface EmailJobPayloadMap {
  [EMAIL_TYPE.FORGOT_PASSWORD]: ForgotPasswordData;
  [EMAIL_TYPE.PASSWORD_CHANGED]: PasswordChangedData;
  [EMAIL_TYPE.INVITED]: InvitationData;
  [EMAIL_TYPE.ONBOARD]: OnboardData;
}

export type EmailJobData<T extends keyof EmailJobPayloadMap> = {
  to: string;
  data: EmailJobPayloadMap[T];
};

export const emailQueue = new Queue("emails", {
  connection: redisConnection,
});

/**
 * Type-safe helper to enqueue email jobs.
 */
export async function addEmailJob<T extends keyof EmailJobPayloadMap>(
  type: T,
  payload: EmailJobData<T>,
) {
  return emailQueue.add(
    type,
    { ...payload, type },
    {
      attempts: 3,
      backoff: { type: "exponential", delay: 5000 },
      removeOnComplete: true,
      removeOnFail: false,
    },
  );
}

export type EmailJobDataUnion = {
  [K in keyof EmailJobPayloadMap]: {
    to: string;
    type: K;
    data: EmailJobPayloadMap[K];
  };
}[keyof EmailJobPayloadMap];
