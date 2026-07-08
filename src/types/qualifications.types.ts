
/**
 * QUALIFICATIONS & PROFESSIONAL DEVELOPMENT TYPES
 */

export type EducationLevel = 
  | 'Elementary' 
  | 'Secondary' 
  | 'Vocational' 
  | 'College' 
  | 'Masters_Degree' 
  | 'Doctorate' 
  | 'Post_Doctorate' 
  | 'Other';

export interface Education {
  id: string;
  employeeId: string;
  level: EducationLevel;
  schoolName: string;
  degree: string;
  course: string;
  major?: string;
  fromDate: string;
  toDate: string;
  graduationDate?: string;
  unitsEarned?: number;
  academicHonors?: string;
  scholarship?: string;
  status: 'Completed' | 'Ongoing' | 'Stopped';
  remarks?: string;
}

export interface Eligibility {
  id: string;
  employeeId: string;
  eligibilityType: string; // e.g. Career Service Professional
  rating: number;
  examDate: string;
  examPlace: string;
  licenseNumber?: string;
  licenseDate?: string;
  remarks?: string;
}

export interface ProfessionalLicense {
  id: string;
  employeeId: string;
  licenseType: string;
  licenseNumber: string;
  issuingAgency: string;
  issueDate: string;
  expirationDate: string;
  status: 'Active' | 'Expired' | 'Renewing';
}

export interface Certification {
  id: string;
  employeeId: string;
  certificationName: string;
  issuingOrganization: string;
  certificationNumber: string;
  issueDate: string;
  expirationDate?: string;
  credentialUrl?: string;
}

export interface Training {
  id: string;
  employeeId: string;
  title: string;
  category: string;
  provider: string;
  startDate: string;
  endDate: string;
  hours: number;
  mode: 'Online' | 'Face-to-Face' | 'Hybrid';
  level: 'Mandatory' | 'Optional';
  venue?: string;
}

export interface Skill {
  id: string;
  employeeId: string;
  name: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  yearsOfExperience: number;
}

export interface Language {
  id: string;
  employeeId: string;
  name: string;
  fluencyLevel: 'Basic' | 'Conversational' | 'Fluent' | 'Native';
  canRead: boolean;
  canWrite: boolean;
  canSpeak: boolean;
}

export interface QualificationsSummary {
  highestEducation: string;
  totalTrainings: number;
  totalTrainingHours: number;
  activeLicenses: number;
  activeCertifications: number;
  totalSkills: number;
}
