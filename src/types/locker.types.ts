/**
 * src/types/locker.types.ts
 */

export type Folder = {
  id: string;
  owner_id: string;
  name: string;
  description?: string | null;
  parent_id?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

export type DocumentMetadata = {
  id: string;
  document_id: string;
  title?: string | null;
  doc_type?: string | null;
  pages?: number | null;
  text_excerpt?: string | null;
  checksum?: string | null;
  mime_type?: string | null;
  file_size_bytes?: number | null;
  extracted_at?: string | null;
};

export type Document = {
  id: string;
  owner_id: string;
  folder_id?: string | null;
  filename: string;
  storage_path: string;
  file_size_bytes?: number | null;
  status?: 'pending' | 'verified' | 'rejected' | 'archived' | string;
  uploaded_at?: string | null;
  metadata?: DocumentMetadata | null;
};
