"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Upload, FileText, Loader2, CheckCircle, AlertCircle } from "lucide-react"
import type { UploadResponse } from "@/types/pdf"
import { storePDFMetadata } from "@/lib/pdf-storage"

export default function PDFUploader() {
  const [uploading, setUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<UploadResponse | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (file: File) => {
    if (file.type !== "application/pdf") {
      setUploadResult({ success: false, error: "Please select a PDF file" })
      return
    }

    setUploading(true)
    setUploadResult(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      const result: UploadResponse = await response.json()
      setUploadResult(result)

      // Store metadata if successful
      if (result.success && result.fileId && result.s3Key && result.originalName && result.size && result.uploadedAt) {
        storePDFMetadata({
          fileId: result.fileId,
          s3Key: result.s3Key,
          originalName: result.originalName,
          size: result.size,
          uploadedAt: result.uploadedAt,
        })
      }
    } catch (error) {
      setUploadResult({ success: false, error: "Upload failed. Please try again." })
    } finally {
      setUploading(false)
    }
  }

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      handleFileUpload(file)
    }
  }

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    setDragOver(false)

    const file = event.dataTransfer.files[0]
    if (file) {
      handleFileUpload(file)
    }
  }

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = () => {
    setDragOver(false)
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-4">
      {/* Password Display */}
      <div className="space-y-2">
        <Label htmlFor="password">Encryption Password (Fixed)</Label>
        <Input id="password" type="text" value="1234567" disabled className="bg-muted" />
        <p className="text-xs text-muted-foreground">
          All PDFs are automatically encrypted with this password for security.
        </p>
      </div>

      {/* File Upload Area */}
      <Card
        className={`border-2 border-dashed transition-colors cursor-pointer ${
          dragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={openFileDialog}
      >
        <div className="p-8 text-center">
          {uploading ? (
            <div className="space-y-2">
              <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Encrypting and uploading PDF...</p>
            </div>
          ) : (
            <div className="space-y-2">
              <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground">PDF files only</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileSelect} className="hidden" />

      {/* Upload Result */}
      {uploadResult && (
        <Card className={`p-4 ${uploadResult.success ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
          <div className="flex items-start gap-3">
            {uploadResult.success ? (
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
            )}
            <div className="flex-1">
              {uploadResult.success ? (
                <div>
                  <p className="font-medium text-green-800">Upload Successful!</p>
                  <p className="text-sm text-green-700">
                    {uploadResult.originalName} has been encrypted and stored securely.
                  </p>
                  {uploadResult.fileId && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 bg-transparent"
                      onClick={() => window.open(`/preview/${uploadResult.fileId}`, "_blank")}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      Preview PDF
                    </Button>
                  )}
                </div>
              ) : (
                <div>
                  <p className="font-medium text-red-800">Upload Failed</p>
                  <p className="text-sm text-red-700">{uploadResult.error}</p>
                </div>
              )}
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
