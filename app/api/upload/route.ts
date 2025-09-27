import { type NextRequest, NextResponse } from "next/server"
import { encryptPDF } from "@/lib/qpdf-utils"
import { uploadToS3, generateFileName } from "@/lib/s3-utils"
import { storePDFMetadata } from "@/lib/pdf-storage"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are allowed" }, { status: 400 })
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const inputBuffer = Buffer.from(arrayBuffer)

    // Encrypt the PDF
    const encryptedBuffer = await encryptPDF(inputBuffer)

    // Generate unique filename
    const fileName = generateFileName()

    // Upload to S3
    const s3Key = await uploadToS3(encryptedBuffer, fileName)

    const pdfMetadata = {
      fileId: fileName,
      s3Key,
      originalName: file.name,
      size: encryptedBuffer.length,
      uploadedAt: new Date().toISOString(),
    }

    storePDFMetadata(pdfMetadata)

    return NextResponse.json({
      success: true,
      ...pdfMetadata,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Failed to upload and encrypt PDF" }, { status: 500 })
  }
}
