import { NextRequest, NextResponse } from 'next/server';
import type { VerificationAction } from '@/types/verification.types';

// POST: create a verification action (faculty/admin)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as VerificationAction;
    // validate and insert into verification_logs table
    return NextResponse.json({ success: true, action: body });
  } catch (err:any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
