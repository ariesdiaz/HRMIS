
/**
 * EMPLOYEE PROFILE TYPE DEFINITIONS
 */

import { EmploymentType, EmploymentStatus, AppointmentStatus } from './employee.types';

export interface Address {
  line1: string;
  line2?: string;
  barangay: string;
  city: string;
  province: string;
  region: string;
  zipCode: string;
  country: string;
}

export interface EmergencyContact {
  fullName: string;
  relationship: string;
  contactNumber: string;
  alternateNumber?: string;
  address: string;
}

export interface GovernmentIdRecord {
  type: string;
  idNumber: string;
  issueDate?: string;
  expiryDate?: string;
  remarks?: string;
}

export interface FamilyMember {
  id: string;
  fullName: string;
  relationship: 'Father' | 'Mother' | 'Spouse' | 'Child' | 'Dependent';
  birthDate?: string;
  occupation?: string;
  employer?: string;
  isDependent: boolean;
}

export interface EmployeeProfile {
  id: string;
  employeeNumber: string;
  
  // Basic Info
  photoUrl?: string;
  lastName: string;
  firstName: string;
  middleName?: string;
  suffix?: string;
  preferredName?: string;
  title?: string;
  sex: 'Male' | 'Female';
  birthDate: string;
  birthPlace: string;
  civilStatus: string;
  nationality: string;
  religion: string;
  bloodType: string;
  heightCm?: number;
  weightKg?: number;

  // Contact
  mobileNumber: string;
  telephoneNumber?: string;
  personalEmail: string;
  governmentEmail: string;
  socialMediaUrl?: string;
  permanentAddress: Address;
  residentialAddress: Address;

  // IDs
  governmentIds: GovernmentIdRecord[];

  // Emergency
  emergencyContact: EmergencyContact;

  // Family
  familyMembers: FamilyMember[];

  // Employment (Summary)
  officeId: string;
  divisionId?: string;
  positionId: string;
  salaryGrade: number;
  step: number;
  employmentType: EmploymentType;
  employmentStatus: EmploymentStatus;
  appointmentStatus: AppointmentStatus;
  dateHired: string;

  // Metadata
  completionPercentage: number;
  lastUpdated: string;
}

export interface ProfileSectionProgress {
  section: string;
  percentage: number;
  missingFields: string[];
}
