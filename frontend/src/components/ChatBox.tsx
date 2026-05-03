'use client'

import { useState, useRef, useEffect } from 'react'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export function ChatBox() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const [mode, setMode] = useState<'hybrid' | 'semantic' | 'keyword'>('hybrid')
  const [useRewrite, setUseRewrite] = useState(false)
  const [useRerank, setUseRerank] = useState(false)
  const [useLLM, setUseLLM] = useState(true)

  const bottomRef = useRef<HTMLDivElement | null>(null)

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const clearChat = () => {
    setMessages([])
    setInput('')
    setLoading(false)
  }

  const sendMessage = async () => {
    if (!input.trim()) return

    const userText = input

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: userText },
    ])

    setInput('')
    setLoading(true)

    try {
      const res = await fetch('http://localhost:8001/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: userText,
          mode,
          use_rewrite: useRewrite,
          use_rerank: useRerank,
          use_llm: useLLM,
        }),
      })

      const data = await res.json()

      const botAnswer =
        data?.answer ||
        (data?.results
          ? data.results.map((r: any) => r.text).join('\n\n')
          : 'No response')

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: botAnswer },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Error connecting to server' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full w-full bg-[#0f111a] text-white">

      {/* HEADER / CONTROL BAR */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1f2330]">

        <div className="flex gap-2 items-center text-sm">

          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as any)}
            className="bg-[#1a1d2a] px-2 py-1 rounded"
          >
            <option value="hybrid">Hybrid</option>
            <option value="semantic">Semantic</option>
            <option value="keyword">Keyword</option>
          </select>

          <label className="text-xs flex items-center gap-1">
            <input type="checkbox" checked={useRewrite}
              onChange={(e) => setUseRewrite(e.target.checked)} />
            Rewrite
          </label>

          <label className="text-xs flex items-center gap-1">
            <input type="checkbox" checked={useRerank}
              onChange={(e) => setUseRerank(e.target.checked)} />
            Rerank
          </label>

          <label className="text-xs flex items-center gap-1">
            <input type="checkbox" checked={useLLM}
              onChange={(e) => setUseLLM(e.target.checked)} />
            LLM
          </label>

        </div>

        <button
          onClick={clearChat}
          className="text-xs px-3 py-1 bg-red-600 rounded hover:bg-red-700"
        >
          New Chat
        </button>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl whitespace-pre-wrap text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-[#1f2330] text-gray-200'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {/* loading bubble */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#1f2330] px-4 py-3 rounded-2xl text-gray-400 text-sm animate-pulse">
              Thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* INPUT (sticky style) */}
      <div className="border-t border-[#1f2330] p-3 flex gap-2">

        <input
          className="flex-1 p-3 rounded-lg bg-[#1a1d2a] text-white outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something from your documents..."
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>

      </div>
    </div>
  )
}