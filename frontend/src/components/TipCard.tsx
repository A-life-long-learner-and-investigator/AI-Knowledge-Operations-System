import { Lightbulb } from 'lucide-react'

export function TipCard() {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-[#6c63ff]/10 border border-[#6c63ff]/20 mt-4">
      <Lightbulb size={16} className="text-[#6c63ff] mt-0.5 flex-shrink-0" />
      <div>
        <span className="text-sm font-semibold text-white">Tip</span>
        <p className="text-sm text-[#9ca3af] mt-0.5">
          The system will automatically extract text, create embeddings, and make your documents searchable.
        </p>
      </div>
    </div>
  )
}
