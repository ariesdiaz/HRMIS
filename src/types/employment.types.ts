
/**
 * EMPLOYMENT & APPOINTMENT TYPE DEFINITIONS
 */

import { EmploymentType, EmploymentStatus, AppointmentStatus } from './employee.types';

export type NatureOfAppointment = 
  | 'Original' 
  | 'Promotion' 
  | 'Transfer' 
  | 'Reassignment' 
  | 'Reemployment' 
  | 'Reinstatement' 
  | 'Renewal' 
  | 'Extension' 
  | 'Demotion';

export interface Appointment {
  id: string;
  employeeId: string;
  appointmentNumber: string;
  appointmentType: AppointmentStatus;
  natureOfAppointment: NatureOfAppointment;
  officeId: string;
  divisionId?: string;
  positionId: string;
  salaryGrade: number;
  step: number;
  itemNumber: string;
  plantillaNumber?: string;
  effectiveDate: string;
  endDate?: string;
  dateAssumed: string;
  status: 'Active' | 'Inactive' | 'Superseded';
  approvedBy?: string;
  remarks?: string;
  documentId?: string; // Reference to Digital 201 Folder
}

export interface Promotion {
  id: string;
  employeeId: string;
  oldPositionId: string;
  newPositionId: string;
  oldSalaryGrade: number;
  newSalaryGrade: number;
  effectiveDate: string;
  approvedBy: string;
  remarks?: string;
}

export interface Transfer {
  id: string;
  employeeId: string;
  fromOfficeId: string;
  toOfficeId: string;
  positionId: string;
  effectiveDate: string;
  reason: string;
  remarks?: string;
}

export interface Designation {
  id: string;
  employeeId: string;
  designationTitle: string;
  officeId: string;
  effectiveDate: string;
  expirationDate?: string;
  status: 'Active' | 'Expired' | 'Revoked';
  documentId?: string;
}

export interface SalaryHistory {
  id: string;
  employeeId: string;
  salaryGrade: number;
  step: number;
  amount: number;
  effectiveDate: string;
  reason: 'Step_Increment' | 'Promotion' | 'Salary_Standardization' | 'Correction';
  remarks?: string;
}

export interface Contract {
  id: string;
  employeeId: string;
  contractNumber: string;
  contractType: string;
  startDate: string;
  endDate: string;
  durationMonths: number;
  status: 'Active' | 'Completed' | 'Terminated';
  remarks?: string;
  documentId?: string;
}

export interface EmploymentSummary {
  currentAppointment: Appointment | null;
  originalHireDate: string;
  totalYearsOfService: number;
  retirementDate: string;
  promotionCount: number;
  transferCount: number;
  appointmentCount: number;
  nextStepIncrementDate?: string;
}
