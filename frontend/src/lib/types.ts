export type FileStatus = 'uploading' | 'uploaded' | 'error'

export interface UploadingFile {
  id: string
  name: string
  size: string
  pages: number
  status: FileStatus
  progress: number

  // 🔥 REQUIRED for preview + upload
  file?: File
}