
import { GovernmentFormTemplate, GeneratedDocument } from '@/types/report.types';

/**
 * DOCUMENT GENERATOR SERVICE
 * Handles generation of official government forms and certificates.
 */
export class DocumentGeneratorService {
  private static FORM_TEMPLATES: GovernmentFormTemplate[] = [
    { id: 'form-1', code: 'CS_PDS_2017', name: 'Personal Data Sheet', agency: 'CSC', description: 'Revised 2017 Personal Data Sheet (CS Form 212).', requiredModule: 'Employees' },
    { id: 'form-2', code: 'SR_GENERIC', name: 'Service Record', agency: 'Institutional', description: 'Chronological history of government service.', requiredModule: 'Employment' },
    { id: 'form-3', code: 'COE_GENERIC', name: 'Certificate of Employment', agency: 'Institutional', description: 'Standard COE with salary and position details.', requiredModule: 'Employment' },
    { id: 'form-4', code: 'LEAVE_FORM_6', name: 'Application for Leave', agency: 'CSC', description: 'CSC Form No. 6 (Revised 2020).', requiredModule: 'Leave' },
    { id: 'form-5', code: 'NOSI_GENERIC', name: 'Notice of Step Increment', agency: 'DBM', description: 'Official notice for salary step adjustment.', requiredModule: 'Employment' },
  ];

  static async getTemplates(): Promise<GovernmentFormTemplate[]> {
    return [...this.FORM_TEMPLATES];
  }

  static async generateDocument(templateId: string, employeeId: string): Promise<GeneratedDocument> {
    console.log(`Generating document ${templateId} for employee ${employeeId}`);
    await new Promise(r => setTimeout(r, 2000));
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      templateId,
      employeeId,
      generatedDate: new Date().toLocaleString(),
      generatedBy: 'Current User',
      fileName: 'Generated_Document.pdf',
      fileSize: 1024 * 350 // 350KB
    };
  }
}
