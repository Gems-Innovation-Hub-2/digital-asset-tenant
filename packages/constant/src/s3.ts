import z from "zod";

export const S3_EXPIRY_SECONDS_MIN = 30;
export const S3_EXPIRY_SECONDS_MAX = 300;

export const S3_FOLDER_SCHEMA = z.union(
  [
    z.literal("user"),
    z.literal("entity"),
    z.literal("feature"),
    z.literal("tenant"),
  ],
  "Folder must be one of user, entity, feature, or tenant",
);

export type S3Folder = z.infer<typeof S3_FOLDER_SCHEMA>;

export const S3_ALLOWED_MIME_TYPES = z.union(
  [z.literal("image/png"), z.literal("image/jpeg"), z.literal("image/webp")],
  "MIME type must be one of 'image/png', 'image/jpeg', or 'image/webp'",
);

export type S3AllowedMimeType = z.infer<typeof S3_ALLOWED_MIME_TYPES>;

export const MIME_TO_EXTENSION = {
  "image/png": "png",
  "image/jpeg": "jpeg",
  "image/webp": "webp",
} as const;

export const generateS3Key = ({
  folder,
  filename,
  mimeType,
}: {
  folder: string;
  filename: string;
  mimeType: S3AllowedMimeType;
}): string => {
  const extension = MIME_TO_EXTENSION[mimeType];
  return `${folder}/${filename}.${extension}`;
};
