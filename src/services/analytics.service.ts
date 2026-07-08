
import { WorkforceAnalytics, ChartDataPoint } from '@/types/dashboard.types';

/**
 * ANALYTICS SERVICE
 * Generates visualization data for workforce trends.
 */
export class AnalyticsService {
  static async getWorkforceAnalytics(): Promise<WorkforceAnalytics> {
    await new Promise(r => setTimeout(r, 600));

    return {
      genderDistribution: [
        { name: 'Female', value: 742, color: '#0369A1' },
        { name: 'Male', value: 506, color: '#1E3A8A' }
      ],
      ageDistribution: [
        { name: '20-30', value: 156 },
        { name: '31-40', value: 412 },
        { name: '41-50', value: 384 },
        { name: '51-60', value: 215 },
        { name: '61+', value: 81 }
      ],
      employmentTypeDistribution: [
        { name: 'Permanent', value: 842 },
        { name: 'COS', value: 215 },
        { name: 'Job Order', value: 156 },
        { name: 'Consultant', value: 35 }
      ],
      officeDistribution: [
        { name: 'ORD', value: 45 },
        { name: 'FAD', value: 124 },
        { name: 'LGMED', value: 210 },
        { name: 'LGCDD', value: 185 },
        { name: 'Provincial', value: 684 }
      ],
      salaryGradeDistribution: [
        { name: 'SG 1-10', value: 312 },
        { name: 'SG 11-15', value: 456 },
        { name: 'SG 16-20', value: 284 },
        { name: 'SG 21-24', value: 152 },
        { name: 'SG 25+', value: 44 }
      ],
      yearsOfServiceDistribution: [
        { name: '< 5 yrs', value: 210 },
        { name: '5-10 yrs', value: 415 },
        { name: '11-20 yrs', value: 384 },
        { name: '> 20 yrs', value: 239 }
      ],
      retirementForecast: [
        { name: '2024', value: 14 },
        { name: '2025', value: 22 },
        { name: '2026', value: 31 },
        { name: '2027', value: 18 },
        { name: '2028', value: 45 }
      ]
    };
  }
}
