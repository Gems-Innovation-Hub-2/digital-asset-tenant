import { Worker, Job } from "bullmq";
import {
  emailQueue,
  redisConnection,
  type EmailJobDataUnion,
  type EmailJobPayloadMap,
} from "@digital-asset/queue";
import {
  sendEmail,
  ResetPasswordEmail,
  PasswordChangedEmail,
  InvitationEmail,
  OnboardEmail,
} from "@digital-asset/email";
import { render } from "@react-email/render";
import { EMAIL_TYPE } from "@digital-asset/constant";

console.log("🚀 Email worker started...");

const EMAIL_HANDLERS = {
  [EMAIL_TYPE.FORGOT_PASSWORD]: {
    subject: "Reset your Digital Asset password",
    render: (data: EmailJobPayloadMap[typeof EMAIL_TYPE.FORGOT_PASSWORD]) =>
      render(<ResetPasswordEmail {...data} />),
  },
  [EMAIL_TYPE.PASSWORD_CHANGED]: {
    subject: "Your Digital Asset password has been changed",
    render: (data: EmailJobPayloadMap[typeof EMAIL_TYPE.PASSWORD_CHANGED]) =>
      render(<PasswordChangedEmail {...data} />),
  },
  [EMAIL_TYPE.INVITED]: {
    subject: "You’re invited to join Digital Asset",
    render: (data: EmailJobPayloadMap[typeof EMAIL_TYPE.INVITED]) =>
      render(<InvitationEmail {...data} />),
  },
  [EMAIL_TYPE.ONBOARD]: {
    subject: "Welcome to Digital Asset!",
    render: (data: EmailJobPayloadMap[typeof EMAIL_TYPE.ONBOARD]) =>
      render(<OnboardEmail {...data} />),
  },
} as const;

const emailWorker = new Worker<EmailJobDataUnion>(
  emailQueue.name,
  async (job: Job<EmailJobDataUnion>) => {
    const { to, type, data } = job.data;

    console.log(`📬 Processing email job [${type}] for ${to}`);

    const handler = EMAIL_HANDLERS[type];

    try {
      const html = await handler.render(data as never);
      const subject = handler.subject;
      await sendEmail({ to, subject, html });

      console.log(`✅ Email sent successfully to ${to}`);
    } catch (error) {
      console.error(`❌ Failed to send email to ${to}:`, error);
      throw error;
    }
  },
  {
    connection: redisConnection,
    concurrency: 5,
    limiter: {
      max: 50,
      duration: 1000,
    },
  },
);

emailWorker.on("completed", (job) => {
  console.log(`🎉 Email job [${job.id ?? "Missing job id"}] completed.`);
});

emailWorker.on("failed", (job, err) => {
  console.error(`🚨 Email job [${job?.id ?? "Missing job id"}] failed:`, err);
});
