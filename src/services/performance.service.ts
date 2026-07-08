
import { PerformanceReview, KPI, OKR, CoachingSession, RatingScale } from '@/types/performance.types';

/**
 * PERFORMANCE SERVICE
 * Manages evaluations and targets using mock data.
 */
export class PerformanceService {
  private static REVIEWS: PerformanceReview[] = [
    {
      id: 'rev-1',
      employeeId: '1',
      employeeName: 'Juan Dela Cruz',
      reviewerId: 'mgr-1',
      reviewerName: 'Maria Santos',
      period: 'Annual',
      year: 2023,
      startDate: '2023-01-01',
      endDate: '2023-12-31',
      status: 'Finalized',
      numericalRating: 4.8,
      overallRating: 4.8,
      adjectiveRating: 'Outstanding',
      comments: 'Consistently exceeds institutional expectations in digital transformation projects.',
      lastUpdated: '2024-01-15'
    }
  ];

  static async getReviews(employeeId: string): Promise<PerformanceReview[]> {
    await new Promise(r => setTimeout(r, 400));
    return this.REVIEWS.filter(r => r.employeeId === employeeId);
  }

  static async getKPIs(employeeId: string): Promise<KPI[]> {
    return [
      { id: 'kpi-1', employeeId, name: '201 Digitalization Rate', weight: 40, target: 100, actual: 95, achievementPercentage: 95, status: 'On_Track' },
      { id: 'kpi-2', employeeId, name: 'Audit Compliance', weight: 30, target: 100, actual: 100, achievementPercentage: 100, status: 'Completed' },
      { id: 'kpi-3', employeeId, name: 'Process Automation', weight: 30, target: 5, actual: 4, achievementPercentage: 80, status: 'On_Track' }
    ];
  }

  static async getOKRs(employeeId: string): Promise<OKR[]> {
    return [
      {
        id: 'okr-1',
        objective: 'Establish Agency-wide Digital Records Compliance',
        keyResults: [
          { id: 'kr-1', description: 'Digitize 10k physical records', target: 10000, current: 8500, weight: 50 },
          { id: 'kr-2', description: 'Train 100% of HR staff on ISO 15489', target: 100, current: 100, weight: 50 }
        ],
        totalProgress: 92.5,
        status: 'Active',
        ownerId: employeeId,
        dueDate: '2024-12-31'
      }
    ];
  }

  static async getCoaching(employeeId: string): Promise<CoachingSession[]> {
    return [
      { id: 'cs-1', employeeId, coachId: 'mgr-1', date: '2024-09-12', topic: 'Career Pathing to Division Chief', actionPlan: 'Enroll in Executive Leadership Program', status: 'Completed' }
    ];
  }

  static getRatingColor(rating: number): string {
    if (rating >= 4.5) return 'text-success';
    if (rating >= 3.5) return 'text-primary';
    if (rating >= 2.5) return 'text-warning';
    return 'text-destructive';
  }
}
