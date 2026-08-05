import { PutObjectCommand } from "@aws-sdk/client-s3";
import { r2 } from "./r2";

export async function uploadFile(
  key: string,
  file: File,
) {
  const bytes = await file.arrayBuffer();

  await r2.send(
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET!,
      Key: key,
      Body: Buffer.from(bytes),
      ContentType: file.type,
    }),
  );

  return key;
}