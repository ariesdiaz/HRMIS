
/**
 * DOCUMENT MANAGEMENT TYPE DEFINITIONS
 */

export type DocumentStatus = 
  | 'Missing' 
  | 'Pending_Upload' 
  | 'Uploaded' 
  | 'Pending_Verification' 
  | 'Verified' 
  | 'Expired' 
  | 'Expiring_Soon' 
  | 'Rejected' 
  | 'Archived';

export interface DocumentCategory {
  id: string;
  name: string;
  description?: string;
  sortOrder: number;
}

export interface EmployeeDocument {
  id: string;
  employeeId: string;
  documentTypeId: string;
  category: string;
  name: string;
  status: DocumentStatus;
  isRequired: boolean;
  version: number;
  issueDate?: string;
  expirationDate?: string;
  uploadedDate?: string;
  verifiedDate?: string;
  uploadedBy?: string;
  verifiedBy?: string;
  remarks?: string;
  tags?: string[];
  lastUpdated: string;
}

export interface DocumentVersion {
  id: string;
  documentId: string;
  version: number;
  fileName: string;
  fileSize: number;
  mimeType: string;
  uploadedDate: string;
  uploadedBy: string;
}

export interface DocumentHistory {
  id: string;
  documentId: string;
  action: string; // 'Upload', 'Verify', 'Reject', 'Replace', 'Delete'
  dateTime: string;
  username: string;
  remarks?: string;
}

export interface DocumentStats {
  totalRequired: number;
  uploaded: number;
  missing: number;
  pendingVerification: number;
  expired: number;
  expiringSoon: number;
  rejected: number;
  verified: number;
  completionPercentage: number;
}
