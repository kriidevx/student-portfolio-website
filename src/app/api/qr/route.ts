import { NextRequest, NextResponse } from 'next/server';
import { generateQRForShare } from '@/lib/qr-generator';

// POST: create QR for a share URL
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { shareUrl } = body;
  if (!shareUrl) return NextResponse.json({ error: 'shareUrl required' }, { status: 400 });

  const qr = await generateQRForShare(shareUrl);
  // In production: persist qr.id and dataUrl to qr_codes table and storage
  return NextResponse.json({ success: true, qr });
}
