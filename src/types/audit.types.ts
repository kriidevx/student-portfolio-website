/**
 * audit.types.ts
 */

export type AuditLog = {
  id: string;
  document_id: string;
  user_id?: string | null;
  action: 'view'|'download'|'share'|'delete'|'upload'|'move'|'rename';
  ip?: string;
  user_agent?: string;
  created_at?: string;
};
