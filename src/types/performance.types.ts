
/**
 * PERFORMANCE MANAGEMENT TYPE DEFINITIONS
 * Centrally manages evaluations, KPIs, and OKRs.
 */

export type ReviewPeriod = 'Annual' | 'Semi_Annual' | 'Quarterly' | 'Probationary' | 'Special';
export type ReviewStatus = 'Draft' | 'Self_Assessment' | 'Supervisor_Review' | 'Peer_Review' | 'Approved' | 'Finalized';
export type RatingScale = 1 | 2 | 3 | 4 | 5; // 5 is Outstanding, 1 is Poor

export interface PerformanceReview {
  id: string;
  employeeId: string;
  employeeName: string;
  reviewerId: string;
  reviewerName: string;
  period: ReviewPeriod;
  year: number;
  startDate: string;
  endDate: string;
  status: ReviewStatus;
  overallRating: number;
  numericalRating: number;
  adjectiveRating: 'Outstanding' | 'Very Satisfactory' | 'Satisfactory' | 'Unsatisfactory' | 'Poor';
  comments: string;
  recommendation?: string;
  lastUpdated: string;
}

export interface CompetencyAssessment {
  id: string;
  reviewId: string;
  category: 'Leadership' | 'Communication' | 'Technical' | 'Integrity' | 'Teamwork' | 'Problem_Solving' | 'Innovation';
  competencyName: string;
  description: string;
  weight: number;
  score: RatingScale;
  remarks?: string;
}

export interface KPI {
  id: string;
  employeeId: string;
  name: string;
  description: string;
  weight: number;
  target: string | number;
  actual: string | number;
  achievementPercentage: number;
  status: 'On_Track' | 'Delayed' | 'Completed' | 'Not_Started';
  remarks?: string;
}

export interface OKR {
  id: string;
  objective: string;
  keyResults: {
    id: string;
    description: string;
    target: number;
    current: number;
    weight: number;
  }[];
  totalProgress: number;
  status: 'Active' | 'Completed' | 'At_Risk';
  ownerId: string;
  dueDate: string;
}

export interface CoachingSession {
  id: string;
  employeeId: string;
  coachId: string;
  date: string;
  topic: string;
  actionPlan: string;
  followUpDate?: string;
  status: 'Completed' | 'Scheduled' | 'Pending_Action';
}
