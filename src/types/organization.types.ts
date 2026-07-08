/**
 * ORGANIZATION MANAGEMENT TYPE DEFINITIONS
 */

export interface OrganizationProfile {
  name: string;
  code: string;
  department: string;
  logoUrl?: string;
  vision: string;
  mission: string;
  coreValues: string[];
  address: string;
  telephone: string;
  email: string;
  website?: string;
}

export interface OrgOffice {
  id: string;
  code: string;
  name: string;
  headName: string;
  description?: string;
  parentOfficeId?: string;
  displayOrder: number;
  status: 'Active' | 'Inactive';
}

export interface OrgDivision {
  id: string;
  officeId: string;
  code: string;
  name: string;
  headName: string;
  description?: string;
}

export interface OrgSection {
  id: string;
  divisionId: string;
  code: string;
  name: string;
  headName: string;
}

export interface OrgUnit {
  id: string;
  sectionId: string;
  code: string;
  name: string;
  headName: string;
}

export type PositionCategory = 'Key_Position' | 'Technical' | 'Administrative' | 'Support';

export interface OrgPosition {
  id: string;
  code: string;
  title: string;
  salaryGrade: number;
  category: PositionCategory;
  employmentType: string;
  reportsToPositionId?: string;
  jobDescription?: string;
  competencies?: string[];
}

export type PlantillaStatus = 'Vacant' | 'Occupied' | 'Reserved';
export type BudgetStatus = 'Funded' | 'Unfunded';

export interface PlantillaPosition {
  id: string;
  plantillaNumber: string;
  positionId: string;
  itemNumber: string;
  salaryGrade: number;
  budgetStatus: BudgetStatus;
  occupancyStatus: PlantillaStatus;
  officeId: string;
  incumbentId?: string; // Employee ID if occupied
}

export interface WorkforceStats {
  totalOffices: number;
  totalDivisions: number;
  totalPositions: number;
  filledPositions: number;
  vacantPositions: number;
  vacancyRate: number;
  upcomingRetirements: number;
  reservedPositions: number;
}

export interface OrgNode {
  id: string;
  name: string;
  title: string;
  role: string;
  children?: OrgNode[];
  photoUrl?: string;
}
