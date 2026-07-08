
export type EmploymentType = 
  | 'Permanent' 
  | 'Contract_of_Service' 
  | 'Job_Order' 
  | 'Casual' 
  | 'Temporary' 
  | 'Consultant' 
  | 'Part_Time';

export type EmploymentStatus = 
  | 'Active' 
  | 'Inactive' 
  | 'Resigned' 
  | 'Retired' 
  | 'Separated' 
  | 'Suspended';

export type AppointmentStatus = 'Original' | 'Promotion' | 'Transfer' | 'Reemployment' | 'Reinstatement';

export interface Office {
  id: string;
  name: string;
  code: string;
}

export interface Division {
  id: string;
  officeId: string;
  name: string;
}

export interface Position {
  id: string;
  title: string;
  salaryGrade: number;
}

export interface Employee {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  suffix?: string;
  preferredName?: string;
  photoUrl?: string;
  
  // Employment Details
  officeId: string;
  divisionId?: string;
  sectionId?: string;
  positionId: string;
  employmentType: EmploymentType;
  employmentStatus: EmploymentStatus;
  appointmentStatus: AppointmentStatus;
  salaryGrade: number;
  step: number;
  dateHired: string;
  
  // Metadata
  completionRate: number; // 0-100%
  lastUpdated: string;
}

export interface EmployeeFilter {
  query?: string;
  officeId?: string;
  positionId?: string;
  status?: EmploymentStatus;
  type?: EmploymentType;
}
