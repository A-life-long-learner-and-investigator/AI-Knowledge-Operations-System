interface FileIconProps {
  type: 'pdf' | 'txt' | 'md' | 'docx' | string
  size?: 'sm' | 'md'
}

const typeConfig: Record<string, { label: string; bg: string; text: string }> = {
  pdf: { label: 'PDF', bg: '#ef4444', text: 'white' },
  txt: { label: 'TXT', bg: '#3b82f6', text: 'white' },
  md:  { label: 'MD',  bg: '#6b7280', text: 'white' },
  docx:{ label: 'DOC', bg: '#3b82f6', text: 'white' },
}

export function FileIcon({ type, size = 'md' }: FileIconProps) {
  const config = typeConfig[type] || { label: type?.toUpperCase() || 'FILE', bg: '#6b7280', text: 'white' }
  const dim = size === 'sm' ? 'w-8 h-9' : 'w-9 h-10'
  const fontSize = size === 'sm' ? 'text-[8px]' : 'text-[9px]'

  return (
    <div
      className={`${dim} rounded flex flex-col items-center justify-end pb-1 flex-shrink-0`}
      style={{ background: `linear-gradient(135deg, ${config.bg}dd, ${config.bg})` }}
    >
      <span className={`${fontSize} font-bold`} style={{ color: config.text }}>{config.label}</span>
    </div>
  )
}
