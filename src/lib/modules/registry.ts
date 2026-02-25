import { ChadModule } from './types'

/**
 * Module Registry
 *
 * Central registry of all available modules.
 * Modules can be added/removed dynamically.
 * In production, this would be backed by the Supabase `modules` table.
 */

export const defaultModules: ChadModule[] = [
  {
    id: 'chat',
    name: 'Chat',
    description: 'Conversational AI powered by Claude. Ask questions, get explanations, brainstorm ideas.',
    icon: 'MessageSquare',
    version: '1.0.0',
    enabled: true,
    category: 'utility',
    backend: {
      type: 'n8n',
      webhookUrl: process.env.N8N_CHAT_WEBHOOK || 'chad-chat',
    },
    ui: {
      route: '/chat',
      showInSidebar: true,
      showInChat: false,
    },
    capabilities: ['chat', 'explain', 'brainstorm', 'summarize'],
  },
  {
    id: 'research',
    name: 'Research',
    description: 'Search PubMed, bioRxiv, and medical databases. Find and summarize papers.',
    icon: 'Search',
    version: '1.0.0',
    enabled: true,
    category: 'research',
    backend: {
      type: 'n8n',
      webhookUrl: process.env.N8N_RESEARCH_WEBHOOK || 'chad-research',
    },
    ui: {
      route: '/research',
      showInSidebar: true,
      showInChat: true,
      chatCommands: ['/search', '/pubmed', '/biorxiv'],
    },
    capabilities: ['search', 'summarize', 'cite', 'related-papers'],
  },
  {
    id: 'notes',
    name: 'Notes',
    description: 'Create, organize, and AI-enhance your study notes. Link to papers and sources.',
    icon: 'FileText',
    version: '1.0.0',
    enabled: true,
    category: 'productivity',
    backend: {
      type: 'n8n',
      webhookUrl: process.env.N8N_NOTES_WEBHOOK || 'chad-notes',
    },
    ui: {
      route: '/notes',
      showInSidebar: true,
      showInChat: true,
      chatCommands: ['/note', '/save'],
    },
    capabilities: ['create', 'edit', 'summarize', 'tag', 'export'],
  },
  {
    id: 'files',
    name: 'Files',
    description: 'Upload PDFs, documents, and images. Extract text, tables, and summaries.',
    icon: 'FolderOpen',
    version: '1.0.0',
    enabled: true,
    category: 'productivity',
    backend: {
      type: 'n8n',
      webhookUrl: process.env.N8N_DOC_WEBHOOK || 'chad-doc',
    },
    ui: {
      route: '/files',
      showInSidebar: true,
      showInChat: true,
      chatCommands: ['/upload', '/extract'],
    },
    capabilities: ['upload', 'extract', 'summarize', 'download'],
  },
]

/**
 * Get all enabled modules
 */
export function getEnabledModules(): ChadModule[] {
  return defaultModules.filter(m => m.enabled)
}

/**
 * Get a module by ID
 */
export function getModule(id: string): ChadModule | undefined {
  return defaultModules.find(m => m.id === id)
}

/**
 * Get modules that can be triggered from chat
 */
export function getChatModules(): ChadModule[] {
  return defaultModules.filter(m => m.enabled && m.ui.showInChat)
}

/**
 * Get sidebar modules
 */
export function getSidebarModules(): ChadModule[] {
  return defaultModules.filter(m => m.enabled && m.ui.showInSidebar)
}
