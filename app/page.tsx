import PDFUploader from "@/components/pdf-uploader"
import PDFList from "@/components/pdf-list"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Eye } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">PDF Protection System</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Securely upload, encrypt, and preview your PDF documents with automatic password protection and AWS S3
              storage.
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Upload & Protect PDF
                </CardTitle>
                <CardDescription>
                  Upload your PDF file to automatically encrypt it with password protection and store it securely in AWS
                  S3.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PDFUploader />
              </CardContent>
            </Card>

            {/* Features */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <Lock className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">Automatic Encryption</h3>
                      <p className="text-sm text-muted-foreground">PDFs encrypted with qpdf using secure passwords</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <Eye className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">Secure Preview</h3>
                      <p className="text-sm text-muted-foreground">Preview documents without downloading</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Files List Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Your Protected PDFs</CardTitle>
                <CardDescription>View and preview your uploaded and encrypted PDF documents.</CardDescription>
              </CardHeader>
              <CardContent>
                <PDFList />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
