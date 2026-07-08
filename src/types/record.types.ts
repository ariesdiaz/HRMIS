
/**
 * ISO 15489 Records Management Type Definitions
 */

export type ConfidentialityLevel = 
  | 'Public' 
  | 'Internal' 
  | 'Confidential' 
  | 'Restricted' 
  | 'Highly_Confidential';

export type DispositionMethod = 
  | 'Destroy' 
  | 'Archive' 
  | 'Permanent' 
  | 'Transfer' 
  | 'Review_Required';

export type RetentionUnit = 'Years' | 'Months' | 'Permanent';

export interface RetentionPolicy {
  retentionPeriod: number;
  retentionUnit: RetentionUnit;
  dispositionMethod: DispositionMethod;
  legalBasis?: string;
}

export interface RecordMetadata {
  recordNumber: string;
  documentCode: string;
  classification: string;
  confidentiality: ConfidentialityLevel;
  retention: RetentionPolicy;
  dispositionDate?: string;
  ownerId: string;
  officeId: string;
}

export interface AuditEntry {
  id: string;
  recordId: string;
  userId: string;
  username: string;
  action: 'Created' | 'Uploaded' | 'Verified' | 'Updated' | 'Replaced' | 'Archived' | 'Viewed' | 'Printed' | 'Restored';
  dateTime: string;
  module: string;
  oldValue?: string;
  newValue?: string;
  remarks?: string;
  ipAddress?: string;
}

export interface RecordVersion {
  id: string;
  recordId: string;
  versionNumber: number;
  isCurrent: boolean;
  uploadedDate: string;
  uploadedBy: string;
  fileSize: number;
  mimeType: string;
  revisionNotes?: string;
  hash?: string; // Digital Fingerprint
}

export interface RecordReminder {
  id: string;
  type: 'Expiration' | 'Retention' | 'Verification' | 'Missing';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  message: string;
  dueDate: string;
  targetId: string;
}
