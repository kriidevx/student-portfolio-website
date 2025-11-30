/**
 * src/lib/document-parser.ts
 *
 * Purpose:
 * - Export `parseDocument` which accepts either:
 *    - a file path (string) OR
 *    - a Buffer
 * - It returns ParsedMetadata useful to insert into `document_metadata`.
 *
 * Behavior:
 * - If `pdf-parse` is installed, it will use it to extract pages and text.
 * - Otherwise it uses a lightweight heuristic (count "/Type /Page" in PDF) and returns an excerpt.
 *
 * Optional dependency: npm i pdf-parse
 */

import fs from 'fs';

import { getFileExtension } from './file-utils';

export type ParsedMetadata = {
  title?: string;
  pages?: number;
  text_excerpt?: string | null;
  mime_type?: string | null;
  file_size_bytes?: number | null;
  checksum?: string | null;
  doc_type?: string | null;
};

/**
 * Accepts either a filepath string OR a Buffer.
 */
export async function parseDocument(input: string | Buffer): Promise<ParsedMetadata> {
  // helper to read buffer and stats when given a file path
  let buffer: Buffer;
  let fileSize: number | null = null;
  let mime: string | null = null;

  if (typeof input === 'string') {
    // filepath
    buffer = fs.readFileSync(input);
    try {
      const stat = fs.statSync(input);
      fileSize = stat.size;
    } catch (e) {
      fileSize = null;
    }
    const ext = getFileExtension(input || '');
    mime = ext === 'pdf' ? 'application/pdf' : null;
  } else {
    buffer = input;
    fileSize = buffer.length;
    mime = null;
  }

  const result: ParsedMetadata = {
    file_size_bytes: fileSize,
    mime_type: mime,
    text_excerpt: null,
  };

  // try using pdf-parse if available (better extraction)
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const pdfParse = require('pdf-parse');
    const res = await pdfParse(buffer);
    result.pages = res.numpages ?? (res.numPages ?? undefined);
    // prefer title if present in metadata
    if (res.info && res.info.Title) result.title = res.info.Title;
    // text excerpt (first 2000 chars)
    if (res.text) result.text_excerpt = String(res.text).slice(0, 2000);
    result.mime_type = result.mime_type ?? 'application/pdf';
    // checksum placeholder (you can replace with real sha256)
    result.checksum = `sha256:${buffer.length}:${Date.now()}`;
    return result;
  } catch (e) {
    // pdf-parse not installed or failed -> fallback heuristic for PDFs
  }

  // Fallback: crude PDF page count & small excerpt
  const txt = buffer.toString('utf8', 0, Math.min(buffer.length, 20000));
  const pages = (txt.match(/\/Type\s*\/Page/g) || []).length;
  result.pages = pages || undefined;
  result.text_excerpt = txt.slice(0, 2000);
  result.checksum = `sha256:${buffer.length}:${Date.now()}`;
  // guess mime if looks like pdf
  if (txt.includes('%PDF-')) result.mime_type = result.mime_type ?? 'application/pdf';

  return result;
}
