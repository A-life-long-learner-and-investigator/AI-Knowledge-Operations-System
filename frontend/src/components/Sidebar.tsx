'use client'

import {
  Brain,
  Upload,
  MessageSquare,
  FileText,
  BarChart2,
  Crown,
  ChevronRight,
} from 'lucide-react'

import { NavItem } from '@/lib/types'
import { storageUsed, storageTotal, queriesUsed, queriesTotal } from '@/lib/data'
import clsx from 'clsx'

const navItems: { id: NavItem; label: string; icon: React.ReactNode }[] = [
  { id: 'upload', label: 'Upload', icon: <Upload size={18} /> },
  { id: 'chat', label: 'Chat', icon: <MessageSquare size={18} /> },
  { id: 'documents', label: 'Documents', icon: <FileText size={18} /> },
  { id: 'insights', label: 'Insights', icon: <BarChart2 size={18} /> },
  { id: 'subscriptions', label: 'Subscriptions', icon: <Crown size={18} /> },
]

interface SidebarProps {
  activeNav: NavItem
  onNavChange: (nav: NavItem) => void
}

export function Sidebar({ activeNav, onNavChange }: SidebarProps) {
  const storagePercent = (storageUsed / storageTotal) * 100
  const queriesPercent = (queriesUsed / queriesTotal) * 100

  return (
    <aside className="fixed left-0 top-0 h-screen w-[220px] bg-[#0f1117] border-r border-[#252836] flex flex-col z-20">

      {/* LOGO */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-[#252836]">
        <div className="w-9 h-9 rounded-lg bg-[#6c63ff]/20 flex items-center justify-center">
          <Brain size={20} className="text-[#6c63ff]" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white leading-tight">
            Knowledge
          </div>
          <div className="text-sm font-semibold text-white leading-tight">
            System
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavChange(item.id)}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
              activeNav === item.id
                ? 'bg-[#6c63ff] text-white'
                : 'text-[#9ca3af] hover:bg-[#1a1d27] hover:text-white'
            )}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>


      {/* USER */}
      <div className="px-3 py-3 border-t border-[#252836]">
        <div className="flex items-center gap-3">

          <div className="w-8 h-8 rounded-full bg-[#6c63ff] flex items-center justify-center text-xs font-bold text-white">
            AA
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-white truncate">
              Aya Altayeb
            </div>
            <div className="text-[10px] text-[#6b7280] truncate">
              aya@example.com
            </div>
          </div>

          <ChevronRight size={14} className="text-[#6b7280]" />
        </div>
      </div>

    </aside>
  )
}