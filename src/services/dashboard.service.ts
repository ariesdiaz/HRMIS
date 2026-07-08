
import { DashboardMetrics, SmartInsight } from '@/types/dashboard.types';

/**
 * DASHBOARD SERVICE
 * Aggregates data from all system modules for executive reporting.
 */
export class DashboardService {
  static async getMetrics(): Promise<DashboardMetrics> {
    // Artificial delay to simulate cross-module aggregation
    await new Promise(r => setTimeout(r, 800));
    
    return {
      totalEmployees: 1248,
      activeEmployees: 1195,
      inactiveEmployees: 53,
      permanentCount: 842,
      cosCount: 215,
      jobOrderCount: 156,
      consultantCount: 35,
      nearRetirement: 14,
      onLeaveCount: 12,
      pendingApprovals: 8,
      pendingWorkflows: 15,
      incomplete201Files: 42,
      expiredDocuments: 18,
      expiringLicenses: 5,
      trainingDueCount: 24,
      performanceReviewsDue: 12,
      openVacancies: 34
    };
  }

  static async getSmartInsights(): Promise<SmartInsight[]> {
    return [
      {
        id: 'ins-1',
        type: 'Critical',
        title: 'Impending Retirement Risk',
        description: '14 key personnel in technical positions are reaching mandatory retirement age within 6 months.',
        impact: 'Loss of institutional memory in critical divisions.',
        suggestedAction: 'Initiate succession planning for identified successors in LGMED and FAD.',
        module: 'Personnel'
      },
      {
        id: 'ins-2',
        type: 'Warning',
        title: 'Documentation Compliance Drop',
        description: '201 Folder completion rate in LGCDD has dropped to 72%.',
        impact: 'Audit finding risk under MC No. 02 s. 2012.',
        suggestedAction: 'Issue internal memo for document submission deadline.',
        module: 'Records'
      },
      {
        id: 'ins-3',
        type: 'Success',
        title: 'Training Target Met',
        description: '98% of HR staff completed the ISO 15489 Records Management certification.',
        impact: 'Increased data integrity and operational efficiency.',
        suggestedAction: 'Update skills matrix to reflect new competencies.',
        module: 'Learning'
      }
    ];
  }
}
