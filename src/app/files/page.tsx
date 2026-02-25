'use client'

import { useState, useRef } from 'react'
import {
  Upload,
  FolderOpen,
  FileText,
  Image,
  File,
  Download,
  Sparkles,
  Trash2,
  Eye,
  Loader2,
} from 'lucide-react'

interface UploadedFile {
  id: string
  name: string
  type: string
  size: number
  uploadedAt: string
  aiSummary?: string
  extractedText?: string
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function getFileIcon(type: string) {
  if (type.startsWith('image/')) return Image
  if (type === 'application/pdf') return FileText
  return File
}

export default function FilesPage() {
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<UploadedFile | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUpload = async (fileList: FileList) => {
    setUploading(true)
    const newFiles: UploadedFile[] = []

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i]
      // In production, upload to Supabase Storage via /api/files/upload
      newFiles.push({
        id: Date.now().toString() + i,
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date().toISOString(),
      })
    }

    setFiles((prev) => [...newFiles, ...prev])
    setUploading(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length) {
      handleUpload(e.dataTransfer.files)
    }
  }

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <div
        className="border-b px-6 py-4"
        style={{ borderColor: 'var(--chad-border)' }}
      >
        <h1 className="mb-1 text-xl font-bold" style={{ color: 'var(--chad-text)' }}>
          File Manager
        </h1>
        <p className="text-sm" style={{ color: 'var(--chad-text-muted)' }}>
          Upload documents, extract text, and get AI summaries
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {/* Upload Zone */}
        <div
          className={`mb-6 rounded-xl border-2 border-dashed p-8 text-center transition-all ${
            isDragging ? 'scale-[1.01]' : ''
          }`}
          style={{
            borderColor: isDragging ? 'var(--chad-primary)' : 'var(--chad-border)',
            background: isDragging ? 'var(--chad-primary)' + '10' : 'transparent',
          }}
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            multiple
            accept=".pdf,.doc,.docx,.txt,.csv,.png,.jpg,.jpeg"
            onChange={(e) => e.target.files && handleUpload(e.target.files)}
          />
          {uploading ? (
            <Loader2
              size={40}
              className="mx-auto mb-3 animate-spin"
              style={{ color: 'var(--chad-primary)' }}
            />
          ) : (
            <Upload
              size={40}
              className="mx-auto mb-3"
              style={{ color: 'var(--chad-text-muted)' }}
            />
          )}
          <p className="mb-1 text-sm font-medium" style={{ color: 'var(--chad-text)' }}>
            {isDragging ? 'Drop files here' : 'Drag and drop files here'}
          </p>
          <p className="mb-3 text-xs" style={{ color: 'var(--chad-text-muted)' }}>
            PDF, DOC, DOCX, TXT, CSV, PNG, JPG (max 50MB)
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors"
            style={{ background: 'var(--chad-primary)' }}
          >
            Browse Files
          </button>
        </div>

        {/* Files Grid */}
        {files.length === 0 ? (
          <div className="py-12 text-center">
            <FolderOpen
              size={48}
              className="mx-auto mb-4"
              style={{ color: 'var(--chad-text-muted)' }}
            />
            <p style={{ color: 'var(--chad-text)' }}>No files uploaded yet</p>
            <p className="mt-1 text-sm" style={{ color: 'var(--chad-text-muted)' }}>
              Upload PDFs, documents, or images to get started
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {files.map((file) => {
              const Icon = getFileIcon(file.type)
              return (
                <div
                  key={file.id}
                  className="rounded-xl border p-4 transition-all hover:bg-white/[0.02]"
                  style={{ borderColor: 'var(--chad-border)' }}
                >
                  <div className="mb-3 flex items-start justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{ background: 'var(--chad-primary)' + '20' }}
                    >
                      <Icon size={20} style={{ color: 'var(--chad-primary-light)' }} />
                    </div>
                    <div className="flex gap-1">
                      <button
                        className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
                        title="AI Summary"
                      >
                        <Sparkles size={14} style={{ color: 'var(--chad-primary-light)' }} />
                      </button>
                      <button
                        onClick={() => setSelectedFile(file)}
                        className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
                        title="Preview"
                      >
                        <Eye size={14} style={{ color: 'var(--chad-text-muted)' }} />
                      </button>
                      <button
                        className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
                        title="Download"
                      >
                        <Download size={14} style={{ color: 'var(--chad-text-muted)' }} />
                      </button>
                      <button
                        className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
                        title="Delete"
                        onClick={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
                      >
                        <Trash2 size={14} style={{ color: 'var(--chad-danger)' }} />
                      </button>
                    </div>
                  </div>
                  <h3
                    className="mb-1 truncate text-sm font-medium"
                    style={{ color: 'var(--chad-text)' }}
                  >
                    {file.name}
                  </h3>
                  <p className="text-xs" style={{ color: 'var(--chad-text-muted)' }}>
                    {formatSize(file.size)} · {new Date(file.uploadedAt).toLocaleDateString()}
                  </p>
                  {file.aiSummary && (
                    <p
                      className="mt-2 rounded-lg p-2 text-xs"
                      style={{
                        background: 'var(--chad-primary)' + '10',
                        color: 'var(--chad-text-muted)',
                      }}
                    >
                      <Sparkles size={10} className="mr-1 inline" style={{ color: 'var(--chad-primary-light)' }} />
                      {file.aiSummary}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* File Preview Modal */}
      {selectedFile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setSelectedFile(null)}
        >
          <div
            className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-xl border p-6"
            style={{
              background: 'var(--chad-bg)',
              borderColor: 'var(--chad-border)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-2 text-lg font-bold" style={{ color: 'var(--chad-text)' }}>
              {selectedFile.name}
            </h2>
            <p className="mb-4 text-sm" style={{ color: 'var(--chad-text-muted)' }}>
              {formatSize(selectedFile.size)} · {selectedFile.type}
            </p>
            {selectedFile.extractedText ? (
              <pre
                className="rounded-lg p-4 text-sm whitespace-pre-wrap"
                style={{ background: 'var(--chad-surface)', color: 'var(--chad-text-muted)' }}
              >
                {selectedFile.extractedText}
              </pre>
            ) : (
              <p style={{ color: 'var(--chad-text-muted)' }}>
                Connect n8n to enable text extraction and AI analysis.
              </p>
            )}
            <button
              onClick={() => setSelectedFile(null)}
              className="mt-4 rounded-lg px-4 py-2 text-sm font-medium text-white"
              style={{ background: 'var(--chad-primary)' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
