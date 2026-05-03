'use client'

import { Moon, Bell } from 'lucide-react'

interface HeaderProps {
  title: string
  subtitle: string
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-8 py-5 border-b border-[#252836] bg-[#13151f]">
      
      {/* LEFT */}
      <div>
        <h1 className="text-xl font-semibold text-white">{title}</h1>
        <p className="text-sm text-[#6b7280]">{subtitle}</p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-[#9ca3af]">System Online</span>
        </div>

        <button className="p-2 rounded-lg hover:bg-[#1a1d27] text-[#6b7280] hover:text-white transition-all">
          <Moon size={18} />
        </button>

        <button className="p-2 rounded-lg hover:bg-[#1a1d27] text-[#6b7280] hover:text-white transition-all relative">
          <Bell size={18} />
        </button>

        {/* USER */}
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-full bg-[#6c63ff] flex items-center justify-center text-xs font-bold text-white"
            title="Aya Altayeb"
          >
            AA
          </div>

          <div className="hidden sm:block">
            <div className="text-sm text-white leading-tight">
              Aya Altayeb
            </div>
            <div className="text-xs text-[#6b7280]">
              Admin
            </div>
          </div>
        </div>

      </div>
    </header>
  )
}