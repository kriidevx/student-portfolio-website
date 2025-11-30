/**
 * src/types/share.types.ts
 */

export type ShareLink = {
  id: string;
  document_id?: string | null;
  owner_id: string;
  url: string;
  short_code?: string | null;
  expires_at?: string | null;
  permissions?: 'view' | 'download' | string;
  created_at?: string | null;
};

export type QRCodeRecord = {
  id: string;
  share_id: string;
  qr_data?: string | null; // data URL or storage path
  short_code?: string | null;
  scan_count?: number | null;
  created_at?: string | null;
  expires_at?: string | null;
};
