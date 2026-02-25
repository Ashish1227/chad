import { NextRequest, NextResponse } from 'next/server'

/**
 * Chat API Route
 *
 * Forwards chat messages to the n8n chat brain workflow.
 * Falls back to a local demo response if n8n is not configured.
 */

const N8N_BASE_URL = process.env.NEXT_PUBLIC_N8N_BASE_URL
const N8N_CHAT_WEBHOOK = process.env.N8N_CHAT_WEBHOOK || 'chad-chat'

export async function POST(req: NextRequest) {
  try {
    const { message, conversationHistory } = await req.json()

    // If n8n is configured, forward to workflow
    if (N8N_BASE_URL) {
      const n8nResponse = await fetch(`${N8N_BASE_URL}/webhook/${N8N_CHAT_WEBHOOK}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          module: 'chat',
          data: {
            message,
            conversationHistory,
          },
        }),
      })

      if (n8nResponse.ok) {
        const result = await n8nResponse.json()
        return NextResponse.json({
          response: result.response || result.output || result.message,
          sources: result.sources || [],
        })
      }
    }

    // Fallback: Demo response when n8n is not connected
    return NextResponse.json({
      response: getDemoResponse(message),
      sources: [],
    })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { response: 'Sorry, something went wrong. Please try again.', sources: [] },
      { status: 500 }
    )
  }
}

function getDemoResponse(message: string): string {
  const lower = message.toLowerCase()

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return `Hey! I'm Chad, your AI research assistant. I'm currently running in demo mode.\n\nTo unlock my full capabilities, you'll need to:\n1. Set up your **Supabase** project (database + auth)\n2. Deploy **n8n** workflows (my brain!)\n3. Add your **Anthropic API key** to n8n\n\nCheck the ARCHITECTURE.md file for the complete setup guide.\n\nIn the meantime, try exploring the **Research**, **Notes**, and **Files** sections!`
  }

  if (lower.includes('pubmed') || lower.includes('search') || lower.includes('paper')) {
    return `I can search PubMed, bioRxiv, and medRxiv for you once my research brain is connected via n8n.\n\nHere's what I'll be able to do:\n- Search 36M+ citations on PubMed\n- Find preprints on bioRxiv/medRxiv\n- Summarize papers using Claude AI\n- Find related papers\n- Extract key findings\n\nHead over to the **Research** tab to try the search interface, or set up the n8n research brain workflow.`
  }

  if (lower.includes('nursing') || lower.includes('bsc') || lower.includes('cmc')) {
    return `I'm designed to help medical and nursing students at institutions like CMC Chittoor!\n\nOnce fully set up, I can help with:\n- **Nursing research**: Search nursing journals and clinical studies\n- **NCLEX prep**: Generate practice questions\n- **Care planning**: Help with nursing diagnoses (NANDA)\n- **Drug references**: Check dosages and interactions\n- **Study notes**: AI-enhanced note-taking with paper links\n\nAll your study materials will be shareable between accounts.`
  }

  return `Thanks for your message! I'm running in **demo mode** right now.\n\nTo connect my AI brain, set up the n8n workflows described in ARCHITECTURE.md. Once connected, I can:\n\n- **Chat** about any medical/nursing topic\n- **Search** PubMed and research databases\n- **Summarize** papers and documents\n- **Process** uploaded PDFs and documents\n- **Create** study notes linked to research\n\nYour message: "${message}"\n\n*I'll be able to respond intelligently once the n8n chat brain workflow is active!*`
}
