import { NextRequest, NextResponse } from 'next/server';

// GET: fetch single doc metadata, DELETE: remove document
export async function GET(req: NextRequest, { params }: { params: { docId: string } }) {
  const { docId } = params;
  // fetch document from DB using docId
  return NextResponse.json({ id: docId, filename: 'sample.pdf' });
}

export async function DELETE(req: NextRequest, { params }: { params: { docId: string } }) {
  const { docId } = params;
  // remove document rows, storage, metadata, update storage usage
  return NextResponse.json({ success: true, deleted: docId });
}
