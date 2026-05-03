'use client'

import { useRef, useState } from 'react'
import { CloudUpload, Folder } from 'lucide-react'
import { UploadingFile } from '@/lib/types'

interface UploadZoneProps {
  onFilesAdded: (files: UploadingFile[]) => void
}

export function UploadZone({ onFilesAdded }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const processFiles = (fileList: FileList) => {
    const newFiles: UploadingFile[] = Array.from(fileList).map((file) => ({
      id: Math.random().toString(36).slice(2),
      name: file.name,
      size: formatSize(file.size),
      pages: Math.floor(Math.random() * 200) + 10,
      status: 'uploading',
      progress: 0,
      file, // 🔥 IMPORTANT
    }))

    onFilesAdded(newFiles)
  }

  return (
    <div
      onDrop={(e) => {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files) processFiles(e.dataTransfer.files)
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setIsDragging(true)
      }}
      onDragLeave={() => setIsDragging(false)}
      onClick={() => inputRef.current?.click()}
      className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all
        ${isDragging ? 'border-[#6c63ff] bg-[#6c63ff]/5' : 'border-[#252836]'}`}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.txt,.md,.docx"
        className="hidden"
        onChange={(e) => {
          if (e.target.files) processFiles(e.target.files)
        }}
      />

      <div className="flex flex-col items-center gap-3">
        <CloudUpload size={28} className="text-[#6b7280]" />
        <p className="text-white font-semibold">Upload your documents</p>
        <p className="text-sm text-[#6b7280]">Drag & drop or click</p>

        <button
          onClick={(e) => {
            e.stopPropagation()
            inputRef.current?.click()
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6c63ff] text-white text-sm"
        >
          <Folder size={15} />
          Choose Files
        </button>
      </div>
    </div>
  )
}