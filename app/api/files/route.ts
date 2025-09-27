import { NextResponse } from "next/server"
import { getAllPDFs } from "@/lib/pdf-storage"

export async function GET() {
  try {
    const files = getAllPDFs()
    return NextResponse.json({ files })
  } catch (error) {
    console.error("Files list error:", error)
    return NextResponse.json({ error: "Failed to retrieve files" }, { status: 500 })
  }
}
