import { notFound } from "next/navigation"
import { getPDFMetadata } from "@/lib/pdf-storage"
import PDFViewer from "@/components/pdf-viewer"

interface PreviewPageProps {
  params: Promise<{ fileId: string }>
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { fileId } = await params
  const pdfMetadata = getPDFMetadata(fileId)

  if (!pdfMetadata) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-foreground">{pdfMetadata.originalName}</h1>
              <p className="text-sm text-muted-foreground">
                Uploaded: {new Date(pdfMetadata.uploadedAt).toLocaleDateString()}
              </p>
            </div>
            <div className="text-sm text-muted-foreground">Size: {Math.round(pdfMetadata.size / 1024)} KB</div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <PDFViewer s3Key={pdfMetadata.s3Key} fileName={pdfMetadata.originalName} />
      </main>
    </div>
  )
}
