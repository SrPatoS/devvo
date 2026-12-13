import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { environment } from "../../environment.ts";

export class R2Provider {
  private client: S3Client;

  constructor() {
    this.client = new S3Client({
      region: "auto",
      endpoint: `https://${environment.r2AccountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: environment.r2AccessKeyId,
        secretAccessKey: environment.r2SecretAccessKey,
      },
    });
  }

  async getUploadUrl(key: string, contentType: string) {
    const command = new PutObjectCommand({
      Bucket: environment.r2Bucket,
      Key: key,
      ContentType: contentType,
    });

    return await getSignedUrl(this.client, command, { expiresIn: 3600 });
  }

  getPublicUrl(key: string) {
    if (!environment.r2PublicUrl) return key;
    return `${environment.r2PublicUrl}/${key}`;
  }
}
