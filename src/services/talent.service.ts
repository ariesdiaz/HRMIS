
import { TalentProfile, DevelopmentGoal, SuccessionPlan, Recognition } from '@/types/talent.types';

/**
 * TALENT & SUCCESSION SERVICE
 * Manages career growth and institutional memory risk.
 */
export class TalentService {
  static async getTalentProfile(employeeId: string): Promise<TalentProfile> {
    await new Promise(r => setTimeout(r, 400));
    return {
      employeeId,
      employeeName: 'Juan Dela Cruz',
      potential: 'High',
      performance: 'High',
      boxIndex: 9, // Star Talent
      readiness: 'Ready_Now',
      riskOfLeaving: 'Low',
      impactOfLoss: 'High'
    };
  }

  static async getGoals(employeeId: string): Promise<DevelopmentGoal[]> {
    return [
      { id: 'g-1', employeeId, title: 'Mastery of GHRMIS Architecture', description: 'Understand full-stack integration for government systems.', type: 'Technical', targetDate: '2024-12-15', completionPercentage: 75, status: 'In_Progress' },
      { id: 'g-2', employeeId, title: 'Leadership Certification', description: 'Complete CSC-accredited management course.', type: 'Competency', targetDate: '2025-03-01', completionPercentage: 20, status: 'In_Progress' }
    ];
  }

  static async getSuccessionPlans(officeId: string): Promise<SuccessionPlan[]> {
    return [
      {
        id: 'sp-1',
        positionId: 'pos-fad-chief',
        positionTitle: 'Chief, Finance & Admin',
        officeId: 'off-fad',
        status: 'At_Risk',
        potentialSuccessors: [
          { employeeId: '1', readiness: 'Ready Now', developmentNeeds: ['Public Speaking', 'Budget Formulation'] }
        ]
      }
    ];
  }

  static async getRecognitions(employeeId: string): Promise<Recognition[]> {
    return [
      { id: 'rec-1', employeeId, title: 'Outstanding Personnel Award', type: 'Award', date: '2023-12-15', issuedBy: 'Regional Director', description: 'For exemplary performance in the 2023 evaluation cycle.' }
    ];
  }

  static getReadinessLabel(readiness: string): string {
    return readiness.replace(/_/g, ' ');
  }
}
