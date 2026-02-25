/**
 * Module System Types
 *
 * Chad's "Brain & Module" architecture allows each capability to be:
 * - Self-contained and independently upgradeable
 * - Connected to n8n workflows or direct APIs
 * - Shared across projects
 * - Extended with community MCP servers
 */

export interface ChadModule {
  id: string
  name: string
  description: string
  icon: string  // Lucide icon name
  version: string
  enabled: boolean
  category: 'research' | 'productivity' | 'clinical' | 'study' | 'utility'

  // How this module connects to its backend
  backend: {
    type: 'n8n' | 'api' | 'local' | 'mcp'
    webhookUrl?: string      // For n8n workflows
    apiEndpoint?: string     // For direct API calls
    mcpServerUrl?: string    // For MCP servers
  }

  // UI configuration
  ui: {
    route: string            // Next.js route path
    showInSidebar: boolean
    showInChat: boolean      // Can be triggered via chat
    chatCommands?: string[]  // e.g., ["/search", "/pubmed"]
  }

  // Module capabilities
  capabilities: string[]     // e.g., ["search", "summarize", "export"]

  config?: Record<string, unknown>
}

export interface ModuleAction {
  moduleId: string
  action: string
  data: Record<string, unknown>
}

export interface ModuleResult {
  moduleId: string
  action: string
  success: boolean
  data?: unknown
  error?: string
  sources?: Array<{
    title: string
    url?: string
    type: string
  }>
}
