import { Upload, FileText, Cpu, MessageSquare } from 'lucide-react'

const steps = [
  {
    step: 'Step 1',
    title: 'Upload',
    desc: 'Add your documents in any supported format',
    icon: <Upload size={20} />,
    color: '#6c63ff',
  },
  {
    step: 'Step 2',
    title: 'Process',
    desc: 'We extract text and split into chunks',
    icon: <FileText size={20} />,
    color: '#22c55e',
  },
  {
    step: 'Step 3',
    title: 'Embed',
    desc: 'AI creates embeddings and stores in vector database',
    icon: <Cpu size={20} />,
    color: '#f59e0b',
  },
  {
    step: 'Step 4',
    title: 'Query',
    desc: 'Ask questions and get accurate answers',
    icon: <MessageSquare size={20} />,
    color: '#06b6d4',
  },
]

export function HowItWorks() {
  return (
    <div className="mt-6">
      <h3 className="text-sm font-semibold text-white mb-4">How it works</h3>
      <div className="grid grid-cols-4 gap-3">
        {steps.map((step, i) => (
          <div key={i} className="p-4 rounded-xl bg-[#1a1d27] border border-[#252836]">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ background: `${step.color}20`, color: step.color }}
            >
              {step.icon}
            </div>
            <div className="text-[10px] font-medium mb-0.5" style={{ color: step.color }}>{step.step}</div>
            <div className="text-xs font-semibold text-white mb-1">{step.title}</div>
            <div className="text-[11px] text-[#6b7280] leading-relaxed">{step.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
