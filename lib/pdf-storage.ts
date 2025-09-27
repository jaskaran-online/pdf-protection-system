import type { UploadedPDF } from "@/types/pdf"

// Simple in-memory storage for demo purposes
// In production, you'd use a database
const pdfStorage = new Map<string, UploadedPDF>()

export function storePDFMetadata(pdf: UploadedPDF): void {
  pdfStorage.set(pdf.fileId, pdf)
}

export function getPDFMetadata(fileId: string): UploadedPDF | undefined {
  return pdfStorage.get(fileId)
}

export function getAllPDFs(): UploadedPDF[] {
  return Array.from(pdfStorage.values())
}
