/**
 * n8n Workflow Client
 *
 * Sends requests to n8n webhook endpoints.
 * Each "brain" has its own webhook URL configured in the module registry.
 */

const N8N_BASE_URL = process.env.NEXT_PUBLIC_N8N_BASE_URL || ''

export interface N8nRequest {
  action: string
  module: string
  data: Record<string, unknown>
  userId?: string
}

export interface N8nResponse {
  success: boolean
  data?: unknown
  error?: string
}

export async function callN8nWorkflow(
  webhookPath: string,
  payload: N8nRequest
): Promise<N8nResponse> {
  try {
    const url = `${N8N_BASE_URL}/webhook/${webhookPath}`

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`n8n responded with ${response.status}`)
    }

    const result = await response.json()
    return { success: true, data: result }
  } catch (error) {
    console.error('n8n workflow error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

/**
 * Call the orchestrator workflow which routes to the correct brain
 */
export async function callOrchestrator(payload: N8nRequest): Promise<N8nResponse> {
  const webhookId = process.env.N8N_ORCHESTRATOR_WEBHOOK || 'chad-orchestrator'
  return callN8nWorkflow(webhookId, payload)
}

/**
 * Directly call a specific brain workflow
 */
export async function callBrain(
  brain: 'research' | 'chat' | 'doc' | 'notes',
  payload: Omit<N8nRequest, 'module'>
): Promise<N8nResponse> {
  const webhookMap: Record<string, string> = {
    research: process.env.N8N_RESEARCH_WEBHOOK || 'chad-research',
    chat: process.env.N8N_CHAT_WEBHOOK || 'chad-chat',
    doc: process.env.N8N_DOC_WEBHOOK || 'chad-doc',
    notes: process.env.N8N_NOTES_WEBHOOK || 'chad-notes',
  }
  return callN8nWorkflow(webhookMap[brain], { ...payload, module: brain })
}
