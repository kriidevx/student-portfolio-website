import { NextRequest, NextResponse } from 'next/server';

// POST: record an audit log
export async function POST(req: NextRequest) {
  const body = await req.json();
  // expected: { document_id, user_id, action, ip, user_agent }
  // insert into audit logs table
  return NextResponse.json({ success: true, log: body });
}

export async function GET() {
  // return recent audit logs (paginated)
  return NextResponse.json({ data: [] });
}
