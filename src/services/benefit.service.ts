
import { GovernmentBenefit, ContributionRecord, BenefitsSummary } from '@/types/benefit.types';

/**
 * BENEFIT SERVICE ABSTRACTION
 * Manages government membership and contributions.
 */
export class BenefitService {
  private static MOCK_BENEFITS: GovernmentBenefit[] = [
    { id: 'gb-1', employeeId: '1', provider: 'GSIS', membershipNumber: '2000123456', enrollmentDate: '2010-01-15', status: 'Active', lastUpdated: '2024-01-01' },
    { id: 'gb-2', employeeId: '1', provider: 'PhilHealth', membershipNumber: '12-000000000-1', enrollmentDate: '2010-01-15', status: 'Active', lastUpdated: '2024-01-01' },
    { id: 'gb-3', employeeId: '1', provider: 'Pag-IBIG', membershipNumber: '1210-0000-0001', enrollmentDate: '2010-01-15', status: 'Active', lastUpdated: '2024-01-01' },
    { id: 'gb-4', employeeId: '1', provider: 'TIN', membershipNumber: '123-456-789-000', enrollmentDate: '2010-01-15', status: 'Active', lastUpdated: '2024-01-01' },
  ];

  static async getByEmployee(employeeId: string): Promise<GovernmentBenefit[]> {
    await new Promise(r => setTimeout(r, 400));
    return this.MOCK_BENEFITS.filter(b => b.employeeId === employeeId);
  }

  static async getContributions(employeeId: string): Promise<ContributionRecord[]> {
    return [
      { id: 'cr-1', employeeId, provider: 'GSIS', period: '2024-09', employeeShare: 1200, employerShare: 1500, totalAmount: 2700, paymentDate: '2024-10-05', referenceNumber: 'REF-9921', status: 'Posted' },
      { id: 'cr-2', employeeId, provider: 'PhilHealth', period: '2024-09', employeeShare: 500, employerShare: 500, totalAmount: 1000, paymentDate: '2024-10-05', referenceNumber: 'REF-9922', status: 'Posted' },
    ];
  }

  static async getSummary(employeeId: string): Promise<BenefitsSummary> {
    return {
      completionRate: 100,
      activeProviders: 4,
      missingIdentifers: [],
      totalContributionsMonth: 3700
    };
  }
}
