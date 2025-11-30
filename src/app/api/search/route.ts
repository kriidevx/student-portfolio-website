import { NextRequest, NextResponse } from 'next/server';

// POST: full-text search over documents (title, metadata, text_excerpt)
export async function POST(req: NextRequest) {
  const { query } = await req.json();
  if (!query) return NextResponse.json({ error: 'query required' }, { status: 400 });

  // perform search in document_metadata or a text index
  return NextResponse.json({ query, results: [] });
}
