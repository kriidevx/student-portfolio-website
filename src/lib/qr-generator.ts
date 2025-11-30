/**
 * src/lib/qr-generator.ts
 * Lightweight QR generator wrapper.
 *
 * Installs: npm i qrcode
 *
 * Exports generateQRForShare(shareUrl) that returns an object with id and dataUrl.
 */

import { v4 as uuidv4 } from 'uuid';

export type QRCreateResult = {
  id: string;
  dataUrl: string; // base64 png data URL or storage path
  shortCode?: string | null;
};

export async function generateQRForShare(shareUrl: string): Promise<QRCreateResult> {
  // Prefer 'qrcode' package if available.
  try {
    // dynamic import so the app doesn't crash if the package is missing
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const QRCode = require('qrcode');
    const dataUrl = await QRCode.toDataURL(shareUrl, { errorCorrectionLevel: 'M' });
    return { id: uuidv4(), dataUrl, shortCode: null };
  } catch (err) {
    // fallback: tiny transparent PNG (placeholder)
    const placeholder =
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=';
    return { id: uuidv4(), dataUrl: placeholder, shortCode: null };
  }
}
