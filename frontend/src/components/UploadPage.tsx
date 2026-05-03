'use client'

import { useState } from 'react'
import { UploadingFile } from '@/lib/types'
import { UploadZone } from './UploadZone'
import { UploadQueue } from './UploadQueue'
import { FilePreview } from './FilePreview'

export function UploadPage() {
  const [files, setFiles] = useState<UploadingFile[]>([])
  const [selectedFile, setSelectedFile] = useState<UploadingFile | null>(null)

  const handleFilesAdded = (newFiles: UploadingFile[]) => {
    setFiles((prev) => [...prev, ...newFiles])
  }

  const handleRemove = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))

    if (selectedFile?.id === id) {
      setSelectedFile(null)
    }
  }

  const handleUpdate = (id: string, updates: Partial<UploadingFile>) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    )
  }

  return (
    <div className="flex h-full gap-4 p-6">

      {/* LEFT */}
      <div className="w-[480px] flex flex-col">
        <UploadZone onFilesAdded={handleFilesAdded} />

        <UploadQueue
          files={files}
          onRemove={handleRemove}
          onUpdate={handleUpdate}
          onSelectFile={setSelectedFile}
        />
      </div>

      {/* RIGHT */}
      <div className="flex-1 border-l border-[#252836] pl-4">
        <FilePreview selectedFile={selectedFile} />
      </div>
    </div>
  )
}