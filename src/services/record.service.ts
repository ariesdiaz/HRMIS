
import { 
  RecordMetadata, 
  AuditEntry, 
  RecordVersion, 
  ConfidentialityLevel,
  DispositionMethod
} from '@/types/record.types';
import { EmployeeDocument } from '@/types/document.types';

/**
 * HRRMS SERVICE ABSTRACTION
 * Handles enterprise record management operations using mock data.
 */
export class RecordService {
  static generateRecordNumber(): string {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    return `${year}-REC-${random}`;
  }

  static getMockMetadata(docId: string): RecordMetadata {
    return {
      recordNumber: this.generateRecordNumber(),
      documentCode: 'HR-201-FORM',
      classification: 'Personnel Record',
      confidentiality: 'Confidential',
      retention: {
        retentionPeriod: 15,
        retentionUnit: 'Years',
        dispositionMethod: 'Archive',
        legalBasis: 'NAP General Circular No. 1'
      },
      dispositionDate: '2039-01-01',
      ownerId: 'emp-1',
      officeId: 'off-2'
    };
  }

  static async getAuditHistory(recordId: string): Promise<AuditEntry[]> {
    await new Promise(r => setTimeout(r, 400));
    return [
      {
        id: 'a-1',
        recordId,
        userId: 'u-1',
        username: 'admin',
        action: 'Uploaded',
        dateTime: '2024-10-01 09:00',
        module: 'Records Management',
        newValue: 'Initial Version (v1)',
        remarks: 'System migration upload'
      },
      {
        id: 'a-2',
        recordId,
        userId: 'u-2',
        username: 'manager_01',
        action: 'Verified',
        dateTime: '2024-10-02 14:30',
        module: 'Records Management',
        oldValue: 'Pending_Verification',
        newValue: 'Verified',
        remarks: 'Documents authenticated'
      }
    ];
  }

  static async getVersions(recordId: string): Promise<RecordVersion[]> {
    return [
      {
        id: 'v-2',
        recordId,
        versionNumber: 2,
        isCurrent: true,
        uploadedDate: '2024-10-15',
        uploadedBy: 'staff_user',
        fileSize: 1024 * 450,
        mimeType: 'application/pdf',
        revisionNotes: 'Updated with latest signature'
      },
      {
        id: 'v-1',
        recordId,
        versionNumber: 1,
        isCurrent: false,
        uploadedDate: '2024-01-10',
        uploadedBy: 'admin',
        fileSize: 1024 * 420,
        mimeType: 'application/pdf',
        revisionNotes: 'Initial scan'
      }
    ];
  }

  static getConfidentialityColor(level: ConfidentialityLevel): string {
    switch (level) {
      case 'Public': return 'bg-slate-100 text-slate-600';
      case 'Internal': return 'bg-blue-100 text-blue-700';
      case 'Confidential': return 'bg-amber-100 text-amber-700';
      case 'Restricted': return 'bg-orange-100 text-orange-700';
      case 'Highly_Confidential': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  }
}
