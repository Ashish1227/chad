'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  MessageSquare,
  Search,
  FileText,
  FolderOpen,
  Settings,
  Menu,
  X,
  Brain,
  Zap,
} from 'lucide-react'

const navItems = [
  { id: 'chat', label: 'Chat', icon: MessageSquare, href: '/chat' },
  { id: 'research', label: 'Research', icon: Search, href: '/research' },
  { id: 'notes', label: 'Notes', icon: FileText, href: '/notes' },
  { id: 'files', label: 'Files', icon: FolderOpen, href: '/files' },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`flex flex-col border-r transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
      style={{ borderColor: 'var(--chad-border)', background: 'var(--chad-surface)' }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ background: 'var(--chad-primary)' }}
            >
              <Brain size={18} color="white" />
            </div>
            <span className="text-lg font-bold" style={{ color: 'var(--chad-text)' }}>
              Chad
            </span>
            <span
              className="rounded-full px-2 py-0.5 text-xs"
              style={{ background: 'var(--chad-primary)', color: 'white' }}
            >
              v1
            </span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-lg p-1.5 transition-colors hover:bg-white/10"
        >
          {collapsed ? <Menu size={18} /> : <X size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
          const Icon = item.icon
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                isActive ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
              style={{
                color: isActive ? 'var(--chad-primary-light)' : 'var(--chad-text-muted)',
              }}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Module Status */}
      {!collapsed && (
        <div className="border-t p-4" style={{ borderColor: 'var(--chad-border)' }}>
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--chad-text-muted)' }}>
            <Zap size={14} style={{ color: 'var(--chad-success)' }} />
            <span>4 modules active</span>
          </div>
        </div>
      )}

      {/* Settings */}
      <div className="border-t p-2" style={{ borderColor: 'var(--chad-border)' }}>
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-white/5"
          style={{ color: 'var(--chad-text-muted)' }}
        >
          <Settings size={20} />
          {!collapsed && <span>Settings</span>}
        </Link>
      </div>
    </aside>
  )
}
