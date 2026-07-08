
/**
 * TALENT MANAGEMENT & SUCCESSION PLANNING TYPES
 */

export type PotentialLevel = 'High' | 'Medium' | 'Low';
export type PerformanceLevel = 'High' | 'Average' | 'Low';

export interface TalentProfile {
  employeeId: string;
  employeeName: string;
  potential: PotentialLevel;
  performance: PerformanceLevel;
  boxIndex: number; // 1-9 for 9-box grid
  readiness: 'Ready_Now' | 'Ready_1_2_Years' | 'Ready_3_5_Years' | 'Not_Ready';
  riskOfLeaving: 'High' | 'Medium' | 'Low';
  impactOfLoss: 'High' | 'Medium' | 'Low';
}

export interface DevelopmentGoal {
  id: string;
  employeeId: string;
  title: string;
  description: string;
  type: 'Skill' | 'Competency' | 'Certification' | 'Behavioral';
  targetDate: string;
  completionPercentage: number;
  status: 'In_Progress' | 'Completed' | 'Deferred';
  resourcesRequired?: string[];
  mentorId?: string;
}

export interface SuccessionPlan {
  id: string;
  positionId: string;
  positionTitle: string;
  officeId: string;
  currentIncumbentId?: string;
  potentialSuccessors: {
    employeeId: string;
    readiness: string;
    developmentNeeds: string[];
  }[];
  status: 'Critical' | 'Stable' | 'At_Risk';
}

export interface Recognition {
  id: string;
  employeeId: string;
  title: string;
  type: 'Award' | 'Commendation' | 'Milestone';
  issuedBy: string;
  date: string;
  description: string;
}
