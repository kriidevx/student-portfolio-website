import { NextRequest, NextResponse } from 'next/server';

// GET: get verification status/history for a doc
export async function GET(req: NextRequest, { params }: { params: { docId: string } }) {
  const { docId } = params;
  // fetch verification_logs for document
  return NextResponse.json({ document_id: docId, logs: [] });
}
