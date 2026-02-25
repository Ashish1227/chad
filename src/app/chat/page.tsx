'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Paperclip, Sparkles, Bot, User, Loader2 } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  sources?: Array<{ title: string; url?: string; type: string }>
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  // Check for query param (from suggested prompts)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const q = params.get('q')
    if (q) {
      setInput(q)
      window.history.replaceState({}, '', '/chat')
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          conversationHistory: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response || 'Sorry, I could not process that request.',
        sources: data.sources,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Sorry, something went wrong. Please check that n8n is running and try again.',
          timestamp: new Date(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <div
        className="flex items-center gap-3 border-b px-6 py-4"
        style={{ borderColor: 'var(--chad-border)' }}
      >
        <div
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ background: 'var(--chad-primary)' }}
        >
          <Sparkles size={16} color="white" />
        </div>
        <div>
          <h1 className="text-base font-semibold" style={{ color: 'var(--chad-text)' }}>
            Chat with Chad
          </h1>
          <p className="text-xs" style={{ color: 'var(--chad-text-muted)' }}>
            Ask anything about your research, studies, or medical topics
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {messages.length === 0 && (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <Bot
                size={48}
                className="mx-auto mb-4"
                style={{ color: 'var(--chad-text-muted)' }}
              />
              <p className="text-lg font-medium" style={{ color: 'var(--chad-text)' }}>
                What can I help you with?
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--chad-text-muted)' }}>
                Try &quot;Search PubMed for...&quot; or &quot;Explain...&quot; or &quot;Summarize this paper...&quot;
              </p>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-4 flex gap-3 animate-fade-in ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.role === 'assistant' && (
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ background: 'var(--chad-primary)', color: 'white' }}
              >
                <Bot size={16} />
              </div>
            )}
            <div
              className={`max-w-2xl rounded-xl px-4 py-3 ${
                msg.role === 'user' ? '' : ''
              }`}
              style={{
                background:
                  msg.role === 'user' ? 'var(--chad-primary)' : 'var(--chad-surface)',
                color: 'var(--chad-text)',
              }}
            >
              {msg.role === 'assistant' ? (
                <div className="prose-chad text-sm">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm">{msg.content}</p>
              )}

              {/* Sources */}
              {msg.sources && msg.sources.length > 0 && (
                <div
                  className="mt-3 border-t pt-2"
                  style={{ borderColor: 'var(--chad-border)' }}
                >
                  <p
                    className="mb-1 text-xs font-medium"
                    style={{ color: 'var(--chad-text-muted)' }}
                  >
                    Sources:
                  </p>
                  {msg.sources.map((source, i) => (
                    <a
                      key={i}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-1 block text-xs hover:underline"
                      style={{ color: 'var(--chad-accent)' }}
                    >
                      [{i + 1}] {source.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {msg.role === 'user' && (
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                style={{ background: 'var(--chad-surface)', color: 'var(--chad-text-muted)' }}
              >
                <User size={16} />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="mb-4 flex gap-3 animate-fade-in">
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
              style={{ background: 'var(--chad-primary)', color: 'white' }}
            >
              <Bot size={16} />
            </div>
            <div
              className="flex items-center gap-2 rounded-xl px-4 py-3"
              style={{ background: 'var(--chad-surface)' }}
            >
              <Loader2 size={16} className="animate-spin" style={{ color: 'var(--chad-primary-light)' }} />
              <span className="text-sm" style={{ color: 'var(--chad-text-muted)' }}>
                Thinking...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t px-6 py-4" style={{ borderColor: 'var(--chad-border)' }}>
        <div
          className="flex items-end gap-2 rounded-xl border px-4 py-3"
          style={{ background: 'var(--chad-surface)', borderColor: 'var(--chad-border)' }}
        >
          <button
            className="mb-0.5 rounded-lg p-1.5 transition-colors hover:bg-white/10"
            title="Attach file"
          >
            <Paperclip size={18} style={{ color: 'var(--chad-text-muted)' }} />
          </button>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Chad anything... (Shift+Enter for new line)"
            rows={1}
            className="flex-1 resize-none bg-transparent text-sm outline-none placeholder:text-gray-500"
            style={{
              color: 'var(--chad-text)',
              maxHeight: '120px',
              minHeight: '24px',
            }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement
              target.style.height = 'auto'
              target.style.height = target.scrollHeight + 'px'
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="mb-0.5 rounded-lg p-1.5 transition-all hover:scale-105 disabled:opacity-40"
            style={{ background: 'var(--chad-primary)' }}
          >
            <Send size={18} color="white" />
          </button>
        </div>
        <p
          className="mt-2 text-center text-xs"
          style={{ color: 'var(--chad-text-muted)' }}
        >
          Chad can make mistakes. Verify important medical information with trusted sources.
        </p>
      </div>
    </div>
  )
}
