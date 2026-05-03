'use client'

import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { fetchDocuments } from '@/lib/api'
import { FileIcon } from './FileIcon'

type DocItem = {
  name: string
  doc_id: string
  version: number
  created_at: string
  num_chunks: number
}

export function DocumentList() {
  const [search, setSearch] = useState('')
  const [docs, setDocs] = useState<DocItem[]>([])

  useEffect(() => {
    loadDocs()
  }, [])

  const loadDocs = async () => {
    try {
      const data = await fetchDocuments()

      console.log('DOCS API:', data)

      // ✅ SAFE FLATTENING (FIXED CRASH)
      const flattened: DocItem[] = Object.entries(data || {}).flatMap(
        ([name, versions]) => {
          const safeVersions = Array.isArray(versions)
            ? versions
            : versions
            ? [versions]
            : []

          return safeVersions.map((v: any) => ({
            name,
            doc_id: v.doc_id,
            version: v.version,
            created_at: v.created_at,
            num_chunks: v.num_chunks,
          }))
        }
      )

      setDocs(flattened)
    } catch (err) {
      console.error('Failed to load docs:', err)
    }
  }

  const filtered = docs.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-white">
          Uploaded Documents
        </h2>

        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280]"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="pl-8 pr-3 py-2 rounded-lg bg-[#1a1d27] border border-[#252836] text-sm text-white w-44"
          />
        </div>
      </div>

      {/* LIST */}
      <div className="flex-1 space-y-2 overflow-y-auto">

        {filtered.map((doc) => (
          <div
            key={doc.doc_id}
            className="flex items-center gap-3 p-3 rounded-xl bg-[#1a1d27] border border-[#252836]"
          >

            <FileIcon type={doc.name.split('.').pop() as any} />

            <div className="flex-1">
              <div className="text-sm text-white">
                {doc.name}
              </div>

              <div className="text-xs text-[#6b7280]">
                {new Date(doc.created_at).toLocaleString()}
              </div>
            </div>

            <div className="text-sm text-[#6c63ff] font-semibold">
              {doc.num_chunks} chunks
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}