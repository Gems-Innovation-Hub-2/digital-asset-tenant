import nodemailer, {
  type SendMailOptions,
  type SentMessageInfo,
} from "nodemailer";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = Bun.env;

/**
 * Configure reusable NodeMailer transporter
 */
export const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: Number(SMTP_PORT) || 587,
  secure: Number(SMTP_PORT) === 465, // true for 465, false for other ports
  auth: {
    user: SMTP_USER,
    pass: SMTP_PASS,
  },
});

/**
 * Send an email using the transporter
 */

export const sendEmail = async (
  options: SendMailOptions,
): Promise<SentMessageInfo> => {
  try {
    const info = await transporter.sendMail({
      from: options.from || SMTP_FROM,
      ...options,
    });

    console.log(`📨 Email sent: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error("❌ Failed to send email:", error);
    throw new Error("Failed to send email", { cause: error });
  }
};
