'use client'

import { useCallback, useState } from 'react'
import { UploadCloud, FileImage, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DropzoneUploaderProps {
  onFileSelect: (file: File) => void
  isLoading: boolean
  className?: string
}

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp']

export function DropzoneUploader({ onFileSelect, isLoading, className }: DropzoneUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isLoading) setIsDragging(true)
  }, [isLoading])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const processFile = useCallback((file: File) => {
    setError(null)

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Please upload a PNG, JPEG, or WEBP image.')
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('File must be smaller than 10MB.')
      return
    }

    onFileSelect(file)
  }, [onFileSelect])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    
    if (isLoading) return

    const file = e.dataTransfer.files?.[0]
    if (file) processFile(file)
  }, [isLoading, processFile])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (isLoading) return
    const file = e.target.files?.[0]
    if (file) processFile(file)
    // Reset input so the same file can be selected again if needed
    e.target.value = ''
  }, [isLoading, processFile])

  return (
    <div className={cn('w-full', className)}>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'relative w-full rounded-[var(--radius-lg)] border-2 border-dashed transition-all duration-200 flex flex-col items-center justify-center p-8 text-center bg-[var(--glass-bg)]',
          isDragging
            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/5 scale-[1.02]'
            : 'border-[var(--border-strong)] hover:border-[var(--text-muted)] hover:bg-[var(--glass-hover)]',
          isLoading && 'opacity-50 pointer-events-none'
        )}
      >
        <input
          type="file"
          accept={ALLOWED_TYPES.join(',')}
          onChange={handleFileInput}
          disabled={isLoading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          aria-label="Upload screenshot"
        />

        <div className={cn(
          'w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors',
          isDragging ? 'bg-[var(--accent-primary)] text-white' : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
        )}>
          {isDragging ? <UploadCloud size={28} /> : <FileImage size={28} />}
        </div>

        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
          {isDragging ? 'Drop image here' : 'Drag & drop your screenshot'}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] mb-4">
          or click to browse from your computer
        </p>

        <div className="flex items-center gap-4 text-xs font-medium text-[var(--text-muted)]">
          <span className="px-2 py-1 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">PNG, JPG, WEBP</span>
          <span className="px-2 py-1 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">Up to 10MB</span>
        </div>
      </div>

      {error && (
        <div className="mt-3 p-3 rounded-md bg-red-500/10 border border-red-500/20 flex items-start gap-2 text-red-400 text-sm">
          <X size={16} className="shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}
    </div>
  )
}
