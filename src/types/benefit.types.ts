
/**
 * GOVERNMENT BENEFITS & CONTRIBUTIONS TYPES
 */

export type BenefitProvider = 'GSIS' | 'PhilHealth' | 'Pag-IBIG' | 'TIN' | 'PhilSys';

export type BenefitStatus = 'Active' | 'Inactive' | 'Pending' | 'For_Verification';

export interface GovernmentBenefit {
  id: string;
  employeeId: string;
  provider: BenefitProvider;
  membershipNumber: string;
  enrollmentDate: string;
  status: BenefitStatus;
  remarks?: string;
  lastUpdated: string;
}

export interface ContributionRecord {
  id: string;
  employeeId: string;
  provider: BenefitProvider;
  period: string; // YYYY-MM
  employeeShare: number;
  employerShare: number;
  totalAmount: number;
  paymentDate: string;
  referenceNumber: string;
  status: 'Posted' | 'Pending' | 'Error';
}

export interface BenefitsSummary {
  completionRate: number;
  activeProviders: number;
  missingIdentifers: string[];
  totalContributionsMonth: number;
}
