import { toast } from "sonner";
import type { S3AllowedMimeType, S3Folder } from "@digital-asset/constant";
import { useUploadAttachment, useUploadPresignedURL } from "api/attachment";

type UploadFileInput = {
  mimeType: string;
  file: File;
  isPublic?: boolean;
};

export const useUploadFile = () => {
  const { mutateAsync: getPresignedUrl } = useUploadPresignedURL();
  const { mutateAsync: uploadAttachment } = useUploadAttachment();

  const uploadFile = async (inputs: UploadFileInput[]) => {
    const files = inputs.map((input) => input.file);

    const presignedInput = inputs.map((input) => ({
      folder: "entity" as S3Folder,
      mimeType: input.mimeType as S3AllowedMimeType,
      isPublic: input.isPublic ?? false,
    }));

    const presignedURLs = await getPresignedUrl(presignedInput);

    if (!presignedURLs || presignedURLs.length === 0) {
      toast.error("Failed to generate presigned URL");
      return;
    }

    const uploadResults = await Promise.all(
      files.map((file, index) =>
        uploadAttachment({
          url: presignedURLs[index]?.url ?? "",
          file: file,
        }),
      ),
    );

    if (uploadResults.some((res) => !res.ok)) {
      toast.error("Failed to upload one or more files");
      return;
    }

    const fileKeys = presignedURLs.map((url) => url.fileKey);

    return fileKeys;
  };

  return { uploadFile };
};
