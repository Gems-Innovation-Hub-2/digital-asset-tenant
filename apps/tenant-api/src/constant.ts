import { z } from "zod";

export const attachmentSchema = z.object({
  fileName: z
    .string("File name must be a string")
    .nonempty("File name is required"),
  fileSize: z
    .number("File size must be a number")
    .int("File size must be an integer")
    .positive("File size must be positive"),
  mimeType: z
    .string("MIME type must be a string")
    .nonempty("MIME type is required"),
  fileKey: z
    .string("File key must be a string")
    .nonempty("File key is required"),
  isPublic: z.boolean("isPublic must be a boolean"),
});

export type Attachment = {
  fileName: string;
  fileSize: number;
  mimeType: string;
  fileKey: string;
  isPublic: boolean;
};

export const REDIS_KEY = {
  SESSION: "tenant-session",
} as const;
