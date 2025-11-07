'use client'

import { useRef, useState } from 'react'
import { Upload, FileText, X, Loader } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FileUploadProps {
  onTextExtracted: (text: string, filename: string) => void
  label: string
}

export default function FileUpload({ onTextExtracted, label }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file) {
      await uploadFile(file)
    }
  }

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      await uploadFile(file)
    }
  }

  const uploadFile = async (file: File) => {
    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ]

    if (!allowedTypes.includes(file.type)) {
      setError('Please upload a PDF or DOCX file')
      return
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB')
      return
    }

    setError(null)
    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(
        `${process.env.BACKEND_URL || 'http://localhost:4000'}/api/parse-file`,
        {
          method: 'POST',
          body: formData
        }
      )

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to parse file')
      }

      const data = await response.json()
      setUploadedFile(file.name)
      onTextExtracted(data.text, file.name)
    } catch (err: any) {
      setError(err.message || 'Failed to upload file')
      setUploadedFile(null)
    } finally {
      setIsUploading(false)
    }
  }

  const clearFile = () => {
    setUploadedFile(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.doc"
        onChange={handleFileSelect}
        className="hidden"
        id={`file-upload-${label}`}
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          neomorph-card p-6 rounded-xl cursor-pointer transition-all duration-300
          ${isDragging ? 'scale-105 border-accent' : ''}
          ${uploadedFile ? 'bg-pastel-green/30' : ''}
        `}
      >
        <div className="flex flex-col items-center justify-center text-center">
          {isUploading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Loader size={40} style={{ color: '#7B68EE' }} />
              </motion.div>
              <p className="mt-3 font-bold" style={{ color: '#1a1a2e' }}>
                Parsing file...
              </p>
            </>
          ) : uploadedFile ? (
            <>
              <FileText size={40} style={{ color: '#7B68EE' }} />
              <p className="mt-3 font-bold" style={{ color: '#1a1a2e' }}>
                ✅ {uploadedFile}
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  clearFile()
                }}
                className="mt-2 text-sm font-semibold hover:underline"
                style={{ color: '#7B68EE' }}
              >
                Remove file
              </button>
            </>
          ) : (
            <>
              <Upload size={40} style={{ color: '#7B68EE' }} />
              <p className="mt-3 font-bold" style={{ color: '#1a1a2e' }}>
                Drop {label} here or click to browse
              </p>
              <p className="mt-1 text-sm font-semibold opacity-70" style={{ color: '#1a1a2e' }}>
                Supports PDF & DOCX (Max 10MB)
              </p>
            </>
          )}
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="neomorph-card p-3 rounded-lg"
            style={{ backgroundColor: '#FFB6C1' }}
          >
            <div className="flex items-center gap-2">
              <X size={20} style={{ color: '#1a1a2e' }} />
              <p className="text-sm font-semibold" style={{ color: '#1a1a2e' }}>
                {error}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

