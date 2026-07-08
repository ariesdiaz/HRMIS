
import { 
  ReportDefinition, 
  ReportModule, 
  ReportCategory, 
  ReportTemplate 
} from '@/types/report.types';

/**
 * REPORT SERVICE
 * Centralized logic for HR system reports.
 */
export class ReportService {
  private static DEFINITIONS: ReportDefinition[] = [
    { id: 'rep-1', code: 'EMP_MASTER', name: 'Employee Master List', module: 'Employees', category: 'Institutional', description: 'Consolidated list of all active plantilla personnel.', usageCount: 154, isFavorite: true },
    { id: 'rep-2', code: 'DOC_COMP', name: '201 Completeness Report', module: 'Records', category: 'Compliance', description: 'Audit of missing mandatory documents per office.', usageCount: 89, isFavorite: true, lastGenerated: '2024-10-15' },
    { id: 'rep-3', code: 'RET_FORECAST', name: 'Retirement Forecast (5 Years)', module: 'Employees', category: 'Operational', description: 'Personnel reaching age 65 within the next 60 months.', usageCount: 42, isFavorite: false },
    { id: 'rep-4', code: 'LEAVE_SUMMARY', name: 'Leave Utilization Summary', module: 'Leave', category: 'Operational', description: 'Summary of used and available leave credits by division.', usageCount: 210, isFavorite: true },
    { id: 'rep-5', code: 'PERF_RANKING', name: 'Performance Rating Distribution', module: 'Performance', category: 'Operational', description: 'Distribution of IPCR ratings across the agency.', usageCount: 33, isFavorite: false },
    { id: 'rep-6', code: 'TRAINING_INVENTORY', name: 'Training Needs Analysis', module: 'Training', category: 'Operational', description: 'Gap analysis of required vs completed training hours.', usageCount: 12, isFavorite: false },
  ];

  static async getDefinitions(): Promise<ReportDefinition[]> {
    await new Promise(r => setTimeout(r, 400));
    return [...this.DEFINITIONS];
  }

  static async getFavorites(): Promise<ReportDefinition[]> {
    return this.DEFINITIONS.filter(d => d.isFavorite);
  }

  static async getByModule(module: ReportModule): Promise<ReportDefinition[]> {
    return this.DEFINITIONS.filter(d => d.module === module);
  }

  static getModules(): ReportModule[] {
    return ['Employees', 'Records', 'Employment', 'Leave', 'Performance', 'Training', 'Organization', 'Audit'];
  }

  static getCategories(): ReportCategory[] {
    return ['Institutional', 'Compliance', 'Operational', 'Statutory'];
  }

  static async generateReport(template: Partial<ReportTemplate>): Promise<boolean> {
    console.log('Generating report with template:', template);
    await new Promise(r => setTimeout(r, 1500));
    return true;
  }
}
