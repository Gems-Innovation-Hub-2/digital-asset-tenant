import { edenHandler } from "@digital-asset/utils";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { client } from "./client";

type UploadPresignedURLInput = Parameters<
  (typeof client.attachment)["upload-url"]["post"]
>[0];

export const useUploadPresignedURL = () => {
  return useMutation({
    mutationFn: (data: UploadPresignedURLInput) =>
      edenHandler(
        client.attachment["upload-url"].post(data),
        "Unable to generate presigned upload URL",
      ),
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

type DownloadPresignedURLInput = Parameters<
  (typeof client.attachment)["download-url"]["post"]
>[0];

export const useDownloadPresignedURL = () => {
  useMutation({
    mutationFn: async (body: DownloadPresignedURLInput) => {
      const response = await client.attachment["download-url"].post(body);

      if (!response.data) {
        throw new Error("Failed to generate presigned download URL");
      }

      return response.data;
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

type UploadAttachmentInput = {
  url: string;
  file: File;
};

export const useUploadAttachment = () => {
  return useMutation({
    mutationFn: async ({ url, file }: UploadAttachmentInput) =>
      await fetch(url, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      }),
    onError: (err: unknown) => {

      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error("Upload failed due to an unknown error");
      }
    },
  });
};
