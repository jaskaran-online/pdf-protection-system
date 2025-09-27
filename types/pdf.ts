export interface UploadedPDF {
  fileId: string
  s3Key: string
  originalName: string
  size: number
  uploadedAt: string
}

export interface UploadResponse {
  success: boolean
  fileId?: string
  s3Key?: string
  originalName?: string
  size?: number
  uploadedAt?: string
  error?: string
}
