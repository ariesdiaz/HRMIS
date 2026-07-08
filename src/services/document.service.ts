
import { 
  EmployeeDocument, 
  DocumentStatus, 
  DocumentStats, 
  DocumentHistory, 
  DocumentVersion 
} from '@/types/document.types';

/**
 * DOCUMENT SERVICE ABSTRACTION
 * Handles document metadata and folder operations using mock data.
 */
export class DocumentService {
  private static MOCK_DOCUMENTS: EmployeeDocument[] = [
    {
      id: 'doc-1',
      employeeId: '1',
      documentTypeId: 'dt-1',
      category: 'Appointment Documents',
      name: 'Appointment Paper (CS Form 33)',
      status: 'Verified',
      isRequired: true,
      version: 1,
      issueDate: '2020-01-15',
      uploadedDate: '2020-01-20',
      verifiedDate: '2020-01-22',
      uploadedBy: 'admin',
      verifiedBy: 'manager',
      lastUpdated: '2020-01-22',
    },
    {
      id: 'doc-2',
      employeeId: '1',
      documentTypeId: 'dt-2',
      category: 'Appointment Documents',
      name: 'Oath of Office',
      status: 'Verified',
      isRequired: true,
      version: 1,
      issueDate: '2020-01-15',
      uploadedDate: '2020-01-20',
      verifiedDate: '2020-01-22',
      lastUpdated: '2020-01-22',
    },
    {
      id: 'doc-3',
      employeeId: '1',
      documentTypeId: 'dt-3',
      category: 'Personal Documents',
      name: 'Personal Data Sheet (PDS)',
      status: 'Expiring_Soon',
      isRequired: true,
      version: 3,
      issueDate: '2023-01-10',
      expirationDate: '2024-12-31',
      uploadedDate: '2023-01-12',
      verifiedDate: '2023-01-15',
      lastUpdated: '2023-01-15',
    },
    {
      id: 'doc-4',
      employeeId: '1',
      documentTypeId: 'dt-4',
      category: 'Government IDs',
      name: 'GSIS ID',
      status: 'Verified',
      isRequired: true,
      version: 1,
      uploadedDate: '2020-02-05',
      verifiedDate: '2020-02-10',
      lastUpdated: '2020-02-10',
    },
    {
      id: 'doc-5',
      employeeId: '1',
      documentTypeId: 'dt-5',
      category: 'Educational Documents',
      name: 'Transcript of Records',
      status: 'Missing',
      isRequired: true,
      version: 0,
      lastUpdated: '2024-10-01',
    }
  ];

  static async getByEmployee(employeeId: string): Promise<EmployeeDocument[]> {
    await new Promise(r => setTimeout(r, 600));
    return this.MOCK_DOCUMENTS.filter(d => d.employeeId === employeeId);
  }

  static getStats(documents: EmployeeDocument[]): DocumentStats {
    const totalRequired = documents.filter(d => d.isRequired).length;
    const verified = documents.filter(d => d.status === 'Verified').length;
    
    return {
      totalRequired,
      uploaded: documents.filter(d => d.status !== 'Missing').length,
      missing: documents.filter(d => d.status === 'Missing').length,
      pendingVerification: documents.filter(d => d.status === 'Pending_Verification').length,
      expired: documents.filter(d => d.status === 'Expired').length,
      expiringSoon: documents.filter(d => d.status === 'Expiring_Soon').length,
      rejected: documents.filter(d => d.status === 'Rejected').length,
      verified,
      completionPercentage: totalRequired > 0 ? Math.round((verified / totalRequired) * 100) : 0,
    };
  }

  static async getHistory(documentId: string): Promise<DocumentHistory[]> {
    return [
      { id: 'h-1', documentId, action: 'Upload', dateTime: '2023-01-12 10:30', username: 'admin', remarks: 'Annual update' },
      { id: 'h-2', documentId, action: 'Verify', dateTime: '2023-01-15 14:20', username: 'manager', remarks: 'Valid and complete' }
    ];
  }

  static getCategories(): string[] {
    return [
      'Appointment Documents',
      'Personal Documents',
      'Government IDs',
      'Educational Documents',
      'Eligibility',
      'Training',
      'Performance Evaluation',
      'Leave Records',
      'Medical Records',
      'Awards',
      'Disciplinary Records',
      'Service Records'
    ];
  }
}
