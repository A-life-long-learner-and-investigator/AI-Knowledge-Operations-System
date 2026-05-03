'use client'

import { useEffect } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { UploadingFile } from '@/lib/types'
import { FileIcon } from './FileIcon'
import { uploadFile } from '@/lib/api'

interface UploadQueueProps {
  files: UploadingFile[]
  onRemove: (id: string) => void
  onUpdate: (id: string, updates: Partial<UploadingFile>) => void
  onSelectFile?: (file: UploadingFile) => void
}

export function UploadQueue({
  files,
  onRemove,
  onUpdate,
  onSelectFile,
}: UploadQueueProps) {

  useEffect(() => {
    files.forEach(async (file) => {
      if (file.status !== 'uploading' || !file.file) return

      try {
        await uploadFile(file.file)

        onUpdate(file.id, {
          status: 'uploaded',
          progress: 100,
        })

        // 🔥 refresh docs
        window.dispatchEvent(new Event('refresh-docs'))

      } catch (err) {
        console.error(err)
        onUpdate(file.id, { status: 'error' })
      }
    })
  }, [files])

  if (!files.length) return null

  return (
    <div className="space-y-2 mt-4">
      {files.map((file) => (
        <div
          key={file.id}
          onClick={() => onSelectFile?.(file)}
          className="flex items-center gap-3 p-3 rounded-xl bg-[#1a1d27] border border-[#252836]"
        >
          <FileIcon type={file.name.split('.').pop() as any} />

          <div className="flex-1">
            <div className="flex justify-between">
              <span className="text-white text-sm">{file.name}</span>

              {file.status === 'uploading' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onRemove(file.id)
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="text-xs text-[#6b7280]">{file.size}</div>
          </div>

          {file.status === 'uploaded' && (
            <CheckCircle2 className="text-green-500" />
          )}
        </div>
      ))}
    </div>
  )
}