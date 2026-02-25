'use client'

import { useState } from 'react'
import {
  Plus,
  Search,
  FileText,
  Clock,
  Tag,
  Sparkles,
  Save,
  Trash2,
  Share2,
} from 'lucide-react'

interface Note {
  id: string
  title: string
  content: string
  tags: string[]
  isShared: boolean
  createdAt: string
  updatedAt: string
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Welcome to Chad Notes',
      content:
        'This is your note-taking space. Create notes, link them to research papers, and use AI to summarize and enhance your study materials.\n\n## Features\n- Rich text editing\n- AI summarization\n- Tag organization\n- Share notes with study partners\n- Link notes to PubMed papers',
      tags: ['getting-started'],
      isShared: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ])
  const [selectedNote, setSelectedNote] = useState<Note | null>(notes[0])
  const [searchQuery, setSearchQuery] = useState('')
  const [editingContent, setEditingContent] = useState(notes[0]?.content || '')

  const createNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      tags: [],
      isShared: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setNotes((prev) => [newNote, ...prev])
    setSelectedNote(newNote)
    setEditingContent('')
  }

  const saveNote = () => {
    if (!selectedNote) return
    setNotes((prev) =>
      prev.map((n) =>
        n.id === selectedNote.id
          ? { ...n, content: editingContent, updatedAt: new Date().toISOString() }
          : n
      )
    )
  }

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex h-screen">
      {/* Notes List */}
      <div
        className="flex w-80 flex-col border-r"
        style={{ borderColor: 'var(--chad-border)', background: 'var(--chad-surface)' }}
      >
        {/* List Header */}
        <div className="border-b p-4" style={{ borderColor: 'var(--chad-border)' }}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold" style={{ color: 'var(--chad-text)' }}>
              Notes
            </h2>
            <button
              onClick={createNote}
              className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
              style={{ color: 'var(--chad-primary-light)' }}
              title="New note"
            >
              <Plus size={20} />
            </button>
          </div>
          <div
            className="flex items-center gap-2 rounded-lg border px-3 py-2"
            style={{ borderColor: 'var(--chad-border)' }}
          >
            <Search size={14} style={{ color: 'var(--chad-text-muted)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes..."
              className="flex-1 bg-transparent text-sm outline-none"
              style={{ color: 'var(--chad-text)' }}
            />
          </div>
        </div>

        {/* Notes List */}
        <div className="flex-1 overflow-y-auto p-2">
          {filteredNotes.map((note) => (
            <button
              key={note.id}
              onClick={() => {
                setSelectedNote(note)
                setEditingContent(note.content)
              }}
              className={`mb-1 w-full rounded-lg p-3 text-left transition-colors ${
                selectedNote?.id === note.id ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileText size={14} style={{ color: 'var(--chad-primary-light)' }} />
                <span
                  className="truncate text-sm font-medium"
                  style={{ color: 'var(--chad-text)' }}
                >
                  {note.title}
                </span>
              </div>
              <p
                className="mt-1 truncate text-xs"
                style={{ color: 'var(--chad-text-muted)' }}
              >
                {note.content.substring(0, 80)}...
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--chad-text-muted)' }}>
                  <Clock size={10} />
                  {new Date(note.updatedAt).toLocaleDateString()}
                </span>
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs"
                    style={{
                      background: 'var(--chad-primary)' + '20',
                      color: 'var(--chad-primary-light)',
                    }}
                  >
                    <Tag size={8} />
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="flex flex-1 flex-col">
        {selectedNote ? (
          <>
            {/* Editor Toolbar */}
            <div
              className="flex items-center justify-between border-b px-6 py-3"
              style={{ borderColor: 'var(--chad-border)' }}
            >
              <input
                type="text"
                value={selectedNote.title}
                onChange={(e) => {
                  const newTitle = e.target.value
                  setSelectedNote((prev) => (prev ? { ...prev, title: newTitle } : null))
                  setNotes((prev) =>
                    prev.map((n) =>
                      n.id === selectedNote.id ? { ...n, title: newTitle } : n
                    )
                  )
                }}
                className="bg-transparent text-xl font-bold outline-none"
                style={{ color: 'var(--chad-text)' }}
              />
              <div className="flex items-center gap-2">
                <button
                  className="flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs transition-colors hover:bg-white/5"
                  style={{
                    borderColor: 'var(--chad-border)',
                    color: 'var(--chad-primary-light)',
                  }}
                >
                  <Sparkles size={12} />
                  AI Enhance
                </button>
                <button
                  className="flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs transition-colors hover:bg-white/5"
                  style={{
                    borderColor: 'var(--chad-border)',
                    color: 'var(--chad-text-muted)',
                  }}
                >
                  <Share2 size={12} />
                  Share
                </button>
                <button
                  onClick={saveNote}
                  className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs text-white transition-colors"
                  style={{ background: 'var(--chad-primary)' }}
                >
                  <Save size={12} />
                  Save
                </button>
                <button
                  className="rounded-lg p-1.5 text-xs transition-colors hover:bg-white/5"
                  style={{ color: 'var(--chad-danger)' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Editor Content */}
            <div className="flex-1 p-6">
              <textarea
                value={editingContent}
                onChange={(e) => setEditingContent(e.target.value)}
                className="h-full w-full resize-none bg-transparent text-sm leading-relaxed outline-none"
                style={{ color: 'var(--chad-text)' }}
                placeholder="Start writing your note... (Supports Markdown)"
              />
            </div>
          </>
        ) : (
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <FileText
                size={48}
                className="mx-auto mb-4"
                style={{ color: 'var(--chad-text-muted)' }}
              />
              <p style={{ color: 'var(--chad-text)' }}>Select or create a note</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
