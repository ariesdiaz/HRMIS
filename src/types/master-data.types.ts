
/**
 * MASTER DATA TYPE DEFINITIONS
 * Centrally defines the structure for all reference/lookup data.
 */

export type MasterDataStatus = 'Active' | 'Inactive';

export interface MasterDataRecord {
  id: string;
  code: string;
  name: string;
  description?: string;
  category?: string;
  sortOrder: number;
  status: MasterDataStatus;
  remarks?: string;
  createdAt: string;
  modifiedAt: string;
}

export interface MasterDataFilter {
  query?: string;
  status?: MasterDataStatus;
  category?: string;
}

// Specific lookup interfaces extending the base record
export interface Office extends MasterDataRecord {
  address?: string;
  headName?: string;
}

export interface Position extends MasterDataRecord {
  salaryGrade: number;
}

export interface SalaryGrade extends MasterDataRecord {
  amount: number;
  step: number;
}

export interface SystemConfig {
  appName: string;
  officeName: string;
  officeAddress: string;
  logoUrl?: string;
  defaultTheme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
  empNoPrefix: string;
  retirementAge: number;
  dateFormat: string;
}
