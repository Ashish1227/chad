'use client'

import { useState } from 'react'
import {
  Search,
  Filter,
  BookOpen,
  ExternalLink,
  Clock,
  Users,
  Loader2,
  Sparkles,
  ChevronDown,
} from 'lucide-react'

interface Paper {
  id: string
  title: string
  authors: string[]
  abstract: string
  journal: string
  date: string
  doi?: string
  pmid?: string
  source: 'pubmed' | 'biorxiv' | 'medrxiv'
  aiSummary?: string
}

const databases = [
  { id: 'pubmed', label: 'PubMed', color: '#22d3ee' },
  { id: 'biorxiv', label: 'bioRxiv', color: '#34d399' },
  { id: 'medrxiv', label: 'medRxiv', color: '#fbbf24' },
]

export default function ResearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Paper[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedDb, setSelectedDb] = useState('pubmed')
  const [expandedPaper, setExpandedPaper] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!query.trim()) return
    setIsSearching(true)

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, database: selectedDb }),
      })

      const data = await response.json()
      setResults(data.papers || [])
    } catch {
      // Demo mode: show placeholder
      setResults([
        {
          id: '1',
          title: 'Connect n8n and PubMed to enable live search results',
          authors: ['Setup Required'],
          abstract: 'To see real search results, connect your n8n instance and configure the research brain workflow. See the ARCHITECTURE.md file for setup instructions.',
          journal: 'Chad Setup Guide',
          date: new Date().toISOString().split('T')[0],
          source: 'pubmed',
        },
      ])
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <div
        className="border-b px-6 py-4"
        style={{ borderColor: 'var(--chad-border)' }}
      >
        <h1 className="mb-1 text-xl font-bold" style={{ color: 'var(--chad-text)' }}>
          Research Search
        </h1>
        <p className="text-sm" style={{ color: 'var(--chad-text-muted)' }}>
          Search PubMed, bioRxiv, and medRxiv for medical research papers
        </p>
      </div>

      {/* Search Bar */}
      <div className="border-b px-6 py-4" style={{ borderColor: 'var(--chad-border)' }}>
        <div className="flex gap-3">
          {/* Database Selector */}
          <div className="relative">
            <select
              value={selectedDb}
              onChange={(e) => setSelectedDb(e.target.value)}
              className="h-full appearance-none rounded-lg border px-4 pr-8 text-sm outline-none"
              style={{
                background: 'var(--chad-surface)',
                borderColor: 'var(--chad-border)',
                color: 'var(--chad-text)',
              }}
            >
              {databases.map((db) => (
                <option key={db.id} value={db.id}>
                  {db.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--chad-text-muted)' }}
            />
          </div>

          {/* Search Input */}
          <div
            className="flex flex-1 items-center gap-2 rounded-lg border px-4"
            style={{
              background: 'var(--chad-surface)',
              borderColor: 'var(--chad-border)',
            }}
          >
            <Search size={18} style={{ color: 'var(--chad-text-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search for papers, topics, authors..."
              className="flex-1 bg-transparent py-2.5 text-sm outline-none"
              style={{ color: 'var(--chad-text)' }}
            />
          </div>

          <button
            onClick={handleSearch}
            disabled={isSearching || !query.trim()}
            className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white transition-all hover:scale-[1.02] disabled:opacity-50"
            style={{ background: 'var(--chad-primary)' }}
          >
            {isSearching ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Search size={16} />
            )}
            Search
          </button>
        </div>

        {/* Quick Filters */}
        <div className="mt-3 flex flex-wrap gap-2">
          {['Clinical Trial', 'Review', 'Last 5 years', 'Free Full Text', 'Nursing'].map(
            (filter) => (
              <button
                key={filter}
                className="flex items-center gap-1 rounded-full border px-3 py-1 text-xs transition-colors hover:bg-white/5"
                style={{
                  borderColor: 'var(--chad-border)',
                  color: 'var(--chad-text-muted)',
                }}
              >
                <Filter size={10} />
                {filter}
              </button>
            )
          )}
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {results.length === 0 && !isSearching && (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <BookOpen
                size={48}
                className="mx-auto mb-4"
                style={{ color: 'var(--chad-text-muted)' }}
              />
              <p className="text-lg font-medium" style={{ color: 'var(--chad-text)' }}>
                Search medical literature
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--chad-text-muted)' }}>
                Enter a topic, keyword, or author to find relevant papers
              </p>
            </div>
          </div>
        )}

        {results.map((paper) => (
          <div
            key={paper.id}
            className="mb-4 rounded-xl border p-5 transition-all hover:bg-white/[0.02] animate-fade-in"
            style={{ borderColor: 'var(--chad-border)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="rounded-full px-2 py-0.5 text-xs font-medium"
                    style={{
                      background:
                        databases.find((d) => d.id === paper.source)?.color + '20',
                      color: databases.find((d) => d.id === paper.source)?.color,
                    }}
                  >
                    {paper.source}
                  </span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--chad-text-muted)' }}>
                    <Clock size={10} />
                    {paper.date}
                  </span>
                </div>

                <h3
                  className="mb-1 text-base font-semibold leading-snug cursor-pointer hover:underline"
                  style={{ color: 'var(--chad-text)' }}
                  onClick={() =>
                    setExpandedPaper(expandedPaper === paper.id ? null : paper.id)
                  }
                >
                  {paper.title}
                </h3>

                <div className="mb-2 flex items-center gap-1 text-xs" style={{ color: 'var(--chad-text-muted)' }}>
                  <Users size={10} />
                  {paper.authors.slice(0, 3).join(', ')}
                  {paper.authors.length > 3 && ` +${paper.authors.length - 3} more`}
                  {paper.journal && (
                    <>
                      <span className="mx-1">·</span>
                      <span style={{ color: 'var(--chad-accent)' }}>{paper.journal}</span>
                    </>
                  )}
                </div>

                {expandedPaper === paper.id && (
                  <div className="animate-fade-in">
                    <p className="mb-3 text-sm leading-relaxed" style={{ color: 'var(--chad-text-muted)' }}>
                      {paper.abstract}
                    </p>
                    {paper.aiSummary && (
                      <div
                        className="rounded-lg border p-3"
                        style={{
                          borderColor: 'var(--chad-primary)',
                          background: 'var(--chad-primary)' + '10',
                        }}
                      >
                        <div className="mb-1 flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--chad-primary-light)' }}>
                          <Sparkles size={12} />
                          AI Summary
                        </div>
                        <p className="text-sm" style={{ color: 'var(--chad-text-muted)' }}>
                          {paper.aiSummary}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  className="rounded-lg border px-3 py-1.5 text-xs transition-colors hover:bg-white/5"
                  style={{
                    borderColor: 'var(--chad-border)',
                    color: 'var(--chad-text-muted)',
                  }}
                >
                  <Sparkles size={12} className="inline mr-1" />
                  Summarize
                </button>
                {paper.doi && (
                  <a
                    href={`https://doi.org/${paper.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border px-3 py-1.5 text-xs transition-colors hover:bg-white/5"
                    style={{
                      borderColor: 'var(--chad-border)',
                      color: 'var(--chad-accent)',
                    }}
                  >
                    <ExternalLink size={12} className="inline mr-1" />
                    View
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
