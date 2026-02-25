'use client'

import Link from 'next/link'
import {
  MessageSquare,
  Search,
  FileText,
  FolderOpen,
  ArrowRight,
  Sparkles,
  BookOpen,
  Pill,
  Stethoscope,
} from 'lucide-react'

const quickActions = [
  {
    title: 'Chat with Chad',
    description: 'Ask questions, get explanations, brainstorm research ideas',
    icon: MessageSquare,
    href: '/chat',
    color: '#6366f1',
  },
  {
    title: 'Search Papers',
    description: 'Search PubMed, bioRxiv, and medical databases',
    icon: Search,
    href: '/research',
    color: '#22d3ee',
  },
  {
    title: 'My Notes',
    description: 'Create and organize AI-enhanced study notes',
    icon: FileText,
    href: '/notes',
    color: '#34d399',
  },
  {
    title: 'File Manager',
    description: 'Upload PDFs, extract text, and manage documents',
    icon: FolderOpen,
    href: '/files',
    color: '#fbbf24',
  },
]

const suggestedPrompts = [
  { icon: BookOpen, text: 'Summarize recent research on CRISPR gene therapy' },
  { icon: Pill, text: 'Explain the mechanism of action of metformin' },
  { icon: Stethoscope, text: 'What are the nursing interventions for heart failure?' },
  { icon: Sparkles, text: 'Help me understand acid-base balance disorders' },
]

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      {/* Hero */}
      <div className="mb-12 text-center">
        <div
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{ background: 'var(--chad-primary)' }}
        >
          <Sparkles size={32} color="white" />
        </div>
        <h1 className="mb-2 text-4xl font-bold" style={{ color: 'var(--chad-text)' }}>
          Hey, I&apos;m Chad
        </h1>
        <p className="text-lg" style={{ color: 'var(--chad-text-muted)' }}>
          Your AI research assistant for medical studies
        </p>
      </div>

      {/* Quick Actions Grid */}
      <div className="mb-12 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Link
              key={action.title}
              href={action.href}
              className="group rounded-xl border p-5 transition-all hover:scale-[1.02] hover:bg-white/5"
              style={{ borderColor: 'var(--chad-border)' }}
            >
              <div className="mb-3 flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ background: `${action.color}20`, color: action.color }}
                >
                  <Icon size={22} />
                </div>
                <ArrowRight
                  size={16}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ color: 'var(--chad-text-muted)' }}
                />
              </div>
              <h3 className="mb-1 font-semibold" style={{ color: 'var(--chad-text)' }}>
                {action.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--chad-text-muted)' }}>
                {action.description}
              </p>
            </Link>
          )
        })}
      </div>

      {/* Suggested Prompts */}
      <div className="w-full max-w-3xl">
        <h2
          className="mb-3 text-sm font-medium uppercase tracking-wider"
          style={{ color: 'var(--chad-text-muted)' }}
        >
          Try asking Chad
        </h2>
        <div className="space-y-2">
          {suggestedPrompts.map((prompt, i) => {
            const Icon = prompt.icon
            return (
              <Link
                key={i}
                href={`/chat?q=${encodeURIComponent(prompt.text)}`}
                className="flex items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-all hover:bg-white/5"
                style={{
                  borderColor: 'var(--chad-border)',
                  color: 'var(--chad-text-muted)',
                }}
              >
                <Icon size={16} style={{ color: 'var(--chad-primary-light)' }} />
                <span>{prompt.text}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
