import { NextRequest, NextResponse } from 'next/server'

/**
 * Research API Route
 *
 * Handles paper search requests.
 * Routes to n8n research brain or falls back to direct PubMed API.
 */

const N8N_BASE_URL = process.env.NEXT_PUBLIC_N8N_BASE_URL
const N8N_RESEARCH_WEBHOOK = process.env.N8N_RESEARCH_WEBHOOK || 'chad-research'

// Direct PubMed E-utilities base URL (free, no API key needed)
const PUBMED_BASE = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils'

// Map UI filter labels to PubMed query additions
const FILTER_MAP: Record<string, string> = {
  'Clinical Trial': 'Clinical Trial[pt]',
  'Review': 'Review[pt]',
  'Last 5 years': '("last 5 years"[PDat])',
  'Free Full Text': 'free full text[sb]',
  'Nursing': 'Nursing[MeSH Terms]',
}

export async function POST(req: NextRequest) {
  try {
    const {
      query,
      database = 'pubmed',
      maxResults = 10,
      offset = 0,
      filters = [],
    } = await req.json()

    // Build query with active filters appended
    const filterTerms = (filters as string[])
      .map((f) => FILTER_MAP[f])
      .filter(Boolean)
    const fullQuery = filterTerms.length
      ? `${query} AND ${filterTerms.join(' AND ')}`
      : query

    // Try n8n workflow first
    if (N8N_BASE_URL) {
      try {
        const n8nResponse = await fetch(
          `${N8N_BASE_URL}/webhook/${N8N_RESEARCH_WEBHOOK}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'search',
              module: 'research',
              data: { query: fullQuery, database, maxResults, offset },
            }),
          }
        )

        if (n8nResponse.ok) {
          const result = await n8nResponse.json()
          return NextResponse.json(result)
        }
      } catch {
        // Fall through to direct API
      }
    }

    // Fallback: Direct PubMed API search
    if (database === 'pubmed') {
      return await searchPubMedDirect(fullQuery, maxResults, offset)
    }

    // For bioRxiv/medRxiv without n8n, return setup message
    return NextResponse.json({
      papers: [],
      message: `Connect n8n to search ${database}. PubMed direct search is available without n8n.`,
    })
  } catch (error) {
    console.error('Research API error:', error)
    return NextResponse.json({ papers: [], error: 'Search failed' }, { status: 500 })
  }
}

async function searchPubMedDirect(query: string, maxResults: number, offset: number) {
  try {
    // Step 1: Search for IDs with offset for pagination
    const searchUrl = `${PUBMED_BASE}/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
      query
    )}&retmax=${maxResults}&retstart=${offset}&retmode=json`

    const searchResp = await fetch(searchUrl)
    const searchData = await searchResp.json()
    const ids = searchData.esearchresult?.idlist || []
    const total = parseInt(searchData.esearchresult?.count || '0', 10)

    if (ids.length === 0) {
      return NextResponse.json({ papers: [], total, message: 'No results found' })
    }

    // Step 2: Fetch details
    const summaryUrl = `${PUBMED_BASE}/esummary.fcgi?db=pubmed&id=${ids.join(
      ','
    )}&retmode=json`

    const summaryResp = await fetch(summaryUrl)
    const summaryData = await summaryResp.json()

    const papers = ids.map((id: string) => {
      const article = summaryData.result?.[id]
      if (!article) return null

      return {
        id,
        pmid: id,
        title: article.title || 'Untitled',
        authors: (article.authors || []).map(
          (a: { name: string }) => a.name
        ),
        abstract: '',
        journal: article.fulljournalname || article.source || '',
        date: article.pubdate || '',
        doi: (article.elocationid || '').replace('doi: ', ''),
        source: 'pubmed' as const,
      }
    }).filter(Boolean)

    return NextResponse.json({ papers, total })
  } catch (error) {
    console.error('PubMed direct search error:', error)
    return NextResponse.json({ papers: [], error: 'PubMed search failed' }, { status: 500 })
  }
}
