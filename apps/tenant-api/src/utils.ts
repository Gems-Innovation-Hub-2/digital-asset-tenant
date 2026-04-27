const S3_ENDPOINT = Bun.env["S3_ENDPOINT"] ?? "";
const S3_PUBLIC_BUCKET = Bun.env["S3_PUBLIC_BUCKET"] ?? "";

export const getPublicURL = (fileKey: string) => {
  return `${S3_ENDPOINT}/${S3_PUBLIC_BUCKET}/${fileKey}`;
};
