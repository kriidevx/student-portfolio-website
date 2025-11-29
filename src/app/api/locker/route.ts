import { NextRequest, NextResponse } from 'next/server';
import { parseDocument } from '@/lib/document-parser';
import { safeFileName, getMimeType } from '@/lib/file-utils';
import { Database } from '@/types/database.types'; // assume DB types exist

// GET: list documents, POST: upload document (stub)
export async function GET(req: NextRequest) {
  // Example: return a minimal documents list
  return NextResponse.json({ data: [{ id: 'doc-1', filename: 'sample.pdf' }] });
}

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get('file') as any;
    if (!file) return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });

    const filename = safeFileName(file.name);
    const mime = getMimeType(filename);

    // In production: save file to Supabase storage and create documents row
    // Here: parse metadata locally (stub)
    // const tmpPath = '/tmp/' + filename; // example
    // await file.stream().pipeTo(fs.createWriteStream(tmpPath));
    const metadata = await parseDocument('/path/to/local/file.pdf' /* replace with real path */);

    return NextResponse.json({ success: true, metadata });
  } catch (err:any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
