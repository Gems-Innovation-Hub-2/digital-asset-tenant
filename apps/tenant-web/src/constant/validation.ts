import z from "zod";

export const attachmentSchema = z
  .union([
    z.object({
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
      url: z.url("File URL must be a valid URL"),
    }),
    z
      .file("Invalid file")
      .max(3 * 1024 * 1024, "Max file size is 3MB")
      .mime(
        ["image/jpeg", "image/jpg", "image/png"],
        "Only JPEG, JPG, or PNG files are allowed",
      ),
  ])
  .nullish();

export type Attachment = {
  fileName: string;
  fileSize: number;
  mimeType: string;
  fileKey: string;
  isPublic: boolean;
};
