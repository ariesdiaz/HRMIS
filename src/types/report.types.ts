
/**
 * REPORTING & DOCUMENT GENERATION TYPE DEFINITIONS
 */

export type ReportModule = 
  | 'Employees' 
  | 'Records' 
  | 'Employment' 
  | 'Leave' 
  | 'Performance' 
  | 'Training' 
  | 'Organization' 
  | 'Audit';

export type ReportCategory = 'Institutional' | 'Compliance' | 'Operational' | 'Statutory';

export type OutputFormat = 'PDF' | 'Excel' | 'CSV' | 'JSON' | 'Print';

export interface ReportColumn {
  id: string;
  header: string;
  field: string;
  isVisible: boolean;
}

export interface ReportFilter {
  field: string;
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'between';
  value: any;
}

export interface ReportDefinition {
  id: string;
  code: string;
  name: string;
  module: ReportModule;
  category: ReportCategory;
  description: string;
  lastGenerated?: string;
  usageCount: number;
  isFavorite: boolean;
}

export interface ReportTemplate {
  id: string;
  name: string;
  module: ReportModule;
  columns: ReportColumn[];
  filters: ReportFilter[];
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export interface GovernmentFormTemplate {
  id: string;
  code: string;
  name: string;
  agency: string;
  description: string;
  requiredModule: ReportModule;
}

export interface GeneratedDocument {
  id: string;
  templateId: string;
  employeeId?: string;
  generatedDate: string;
  generatedBy: string;
  fileName: string;
  fileSize: number;
}
