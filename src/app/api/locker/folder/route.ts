import { NextRequest, NextResponse } from 'next/server';

// Basic folder CRUD: GET list, POST create
export async function GET() {
  return NextResponse.json({ data: [{ id: 'folder-1', name: 'Certificates' }] });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { owner_id, name, parent_id } = body;
  // create folder in DB
  return NextResponse.json({ success: true, folder: { id: 'new-folder', owner_id, name, parent_id } });
}
