'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Header } from '@/components/Header'
import { UploadPage } from '@/components/UploadPage'
import { DocumentList } from '@/components/DocumentList'
import { ChatBox } from '@/components/ChatBox'
import { NavItem } from '@/lib/types'

const pageConfig: Record<NavItem, { title: string; subtitle: string }> = {
  chat: {
    title: 'Chat',
    subtitle: 'Ask questions from your knowledge base',
  },
  upload: {
    title: 'Upload Documents',
    subtitle: 'Add documents to your knowledge base',
  },
  documents: {
    title: 'Documents',
    subtitle: 'Browse your uploaded documents',
  },
  insights: {
    title: 'Insights',
    subtitle: 'Analytics and usage statistics',
  },
  subscriptions: {
    title: 'Subscriptions',
    subtitle: '...',
  },
}

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavItem>('upload')

  const config = pageConfig[activeNav]

  return (
    <div className="flex h-screen overflow-hidden bg-[#13151f]">
      
      {/* Sidebar */}
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

      {/* Main area */}
      <div className="flex flex-col flex-1 ml-[220px] min-w-0 h-screen">
        
        {/* Header */}
        <Header title={config.title} subtitle={config.subtitle} />

        {/* Content */}
        <div className="flex flex-1 overflow-hidden">

          {/* UPLOAD VIEW */}
          {activeNav === 'upload' && (
            <div className="flex-1 border-[#252836] overflow-y-auto">
              <UploadPage />
            </div>
          )}

          {/* DOCUMENTS VIEW */}
          {activeNav === 'documents' && (
            <div className="flex-1 p-6 overflow-hidden">
              <DocumentList />
            </div>
          )}

          {/* CHAT VIEW */}
          {activeNav === 'chat' && (
            <div className="flex-1 overflow-hidden">
              <ChatBox />
            </div>
          )}

          {/* OTHER VIEWS */}
          {activeNav !== 'upload' &&
            activeNav !== 'documents' &&
            activeNav !== 'chat' && (
              <div className="flex-1 flex items-center justify-center text-[#6b7280]">
                {config.title} — coming soon
              </div>
          )}

        </div>
      </div>
    </div>
  )
}