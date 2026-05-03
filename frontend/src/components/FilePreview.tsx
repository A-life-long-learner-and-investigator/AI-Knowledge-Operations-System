'use client'

import { useEffect, useState } from 'react'
import { UploadingFile } from '@/lib/types'

export function FilePreview({
  selectedFile,
}: {
  selectedFile: UploadingFile | null
}) {
  const [content, setContent] = useState('')

  useEffect(() => {
    if (!selectedFile?.file) {
      setContent('')
      return
    }

    const file = selectedFile.file
    const ext = file.name.split('.').pop()?.toLowerCase()

    if (ext === 'txt' || ext === 'md') {
      const reader = new FileReader()

      reader.onload = () => {
        setContent(reader.result as string)
      }

      reader.readAsText(file)
    } else if (ext === 'pdf') {
      setContent('PDF preview coming soon...')
    } else {
      setContent('No preview available')
    }
  }, [selectedFile])

  return (
    <div className="h-full flex flex-col">
      <div className="text-white font-semibold mb-3">File Preview</div>

      {!selectedFile ? (
        <div className="text-[#6b7280]">Click a file to preview</div>
      ) : (
        <div className="bg-[#1a1d27] p-4 rounded-xl text-sm text-white whitespace-pre-wrap overflow-auto h-full">
          {content || 'Loading...'}
        </div>
      )}
    </div>
  )
}