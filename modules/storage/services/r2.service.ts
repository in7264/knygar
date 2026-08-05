import { r2 } from "@/modules/storage/r2";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export async function getSignedFileUrl(key: string) {
  return getSignedUrl(
    r2,
    new GetObjectCommand({
      Bucket: process.env.R2_BUCKET!,
      Key: key,
    }),
    {
      expiresIn: 60 * 5, // 5 minutes
    },
  );
}
