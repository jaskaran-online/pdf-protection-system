import { type NextRequest, NextResponse } from "next/server"
import { encryptPDF } from "@/lib/qpdf-utils"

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

    // Return encrypted PDF as download
    return new NextResponse(encryptedBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="encrypted-${file.name}"`,
      },
    })
  } catch (error) {
    console.error("Encryption error:", error)
    return NextResponse.json({ error: "Failed to encrypt PDF" }, { status: 500 })
  }
}
