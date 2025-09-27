import { PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3"
import { s3Client, AWS_S3_BUCKET_NAME, PDF_FOLDER_PREFIX } from "./aws-config"

export async function uploadToS3(buffer: Buffer, fileName: string): Promise<string> {
  const key = `${PDF_FOLDER_PREFIX}${fileName}`

  const command = new PutObjectCommand({
    Bucket: AWS_S3_BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: "application/pdf",
  })

  await s3Client.send(command)
  return key
}

export async function downloadFromS3(key: string): Promise<Buffer> {
  const command = new GetObjectCommand({
    Bucket: AWS_S3_BUCKET_NAME,
    Key: key,
  })

  const response = await s3Client.send(command)

  if (!response.Body) {
    throw new Error("No file found")
  }

  const chunks: Uint8Array[] = []
  const reader = response.Body.transformToWebStream().getReader()

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
  }

  return Buffer.concat(chunks)
}

export function generateFileName(): string {
  const timestamp = Date.now()
  return `protected-${timestamp}.pdf`
}
