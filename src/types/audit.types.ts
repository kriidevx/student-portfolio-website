/**
 * src/types/audit.types.ts
 */

export type AuditLog = {
  id: string;
  document_id?: string | null;
  user_id?: string | null;
  action: 'view' | 'download' | 'share' | 'delete' | 'upload' | 'move' | 'rename' | string;
  ip?: string | null;
  user_agent?: string | null;
  metadata?: Record<string, any> | null; // extra info like referer, device, etc.
  created_at?: string | null;
};
