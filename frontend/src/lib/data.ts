import { Document } from './types'

export const mockDocuments: Document[] = [
  { id: '1', name: 'Machine Learning Basics.pdf', type: 'pdf', size: '2.45 MB', uploadedAt: '2 hours ago', chunks: 124, status: 'processed' },
  { id: '2', name: 'Python Notes.txt', type: 'txt', size: '120 KB', uploadedAt: '5 hours ago', chunks: 45, status: 'processed' },
  { id: '3', name: 'Deep Learning Guide.pdf', type: 'pdf', size: '5.12 MB', uploadedAt: '1 day ago', chunks: 256, status: 'processed' },
  { id: '4', name: 'NLP with Transformers.docx', type: 'docx', size: '3.45 MB', uploadedAt: '1 day ago', chunks: 189, status: 'processed' },
  { id: '5', name: 'System Design Notes.md', type: 'md', size: '85 KB', uploadedAt: '2 days ago', chunks: 32, status: 'processed' },
  { id: '6', name: 'Data Structures.pdf', type: 'pdf', size: '1.75 MB', uploadedAt: '3 days ago', chunks: 98, status: 'processed' },
]

export const storageUsed = 2.4
export const storageTotal = 10
export const queriesUsed = 1248
export const queriesTotal = 10000
export const totalDocuments = 24
export const totalChunks = 1243
