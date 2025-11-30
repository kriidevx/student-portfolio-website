/**
 * src/types/verification.types.ts
 */

export type VerificationLog = {
  id: string;
  document_id: string;
  verified_by?: string | null;
  status: 'verified' | 'rejected' | 'pending' | string;
  comment?: string | null;
  action_at?: string | null;
};

export type VerificationAction = {
  document_id: string;
  verifier_id: string;
  status: 'verified' | 'rejected';
  comment?: string | null;
};
