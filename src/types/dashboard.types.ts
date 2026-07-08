
/**
 * EXECUTIVE DASHBOARD & BI TYPE DEFINITIONS
 */

export interface DashboardMetrics {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  permanentCount: number;
  cosCount: number;
  jobOrderCount: number;
  consultantCount: number;
  nearRetirement: number;
  onLeaveCount: number;
  pendingApprovals: number;
  pendingWorkflows: number;
  incomplete201Files: number;
  expiredDocuments: number;
  expiringLicenses: number;
  trainingDueCount: number;
  performanceReviewsDue: number;
  openVacancies: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface WorkforceAnalytics {
  genderDistribution: ChartDataPoint[];
  ageDistribution: ChartDataPoint[];
  employmentTypeDistribution: ChartDataPoint[];
  officeDistribution: ChartDataPoint[];
  salaryGradeDistribution: ChartDataPoint[];
  yearsOfServiceDistribution: ChartDataPoint[];
  retirementForecast: ChartDataPoint[];
}

export interface SmartInsight {
  id: string;
  type: 'Success' | 'Warning' | 'Info' | 'Critical';
  title: string;
  description: string;
  impact: string;
  suggestedAction: string;
  module: string;
}

export interface DashboardWidget {
  id: string;
  title: string;
  isVisible: boolean;
  order: number;
  size: 'sm' | 'md' | 'lg' | 'full';
}
