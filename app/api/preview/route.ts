import { type NextRequest, NextResponse } from "next/server"
import { downloadFromS3 } from "@/lib/s3-utils"
import { decryptPDF } from "@/lib/qpdf-utils"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const key = searchParams.get("key")

    if (!key) {
      return NextResponse.json({ error: "File key is required" }, { status: 400 })
    }

    // Download encrypted PDF from S3
    const encryptedBuffer = await downloadFromS3(key)

    // Decrypt the PDF
    const decryptedBuffer = await decryptPDF(encryptedBuffer)

    // Return the decrypted PDF
    return new NextResponse(decryptedBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline",
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    })
  } catch (error) {
    console.error("Preview error:", error)
    return NextResponse.json({ error: "Failed to preview PDF" }, { status: 500 })
  }
}
