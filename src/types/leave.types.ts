
/**
 * LEAVE MANAGEMENT TYPE DEFINITIONS
 */

export type LeaveType = 
  | 'Vacation_Leave' 
  | 'Sick_Leave' 
  | 'Mandatory_Leave' 
  | 'Solo_Parent_Leave' 
  | 'Maternity_Leave' 
  | 'Paternity_Leave' 
  | 'Special_Leave' 
  | 'Rehabilitation_Leave' 
  | 'Study_Leave' 
  | 'Terminal_Leave' 
  | 'Forced_Leave' 
  | 'Special_Emergency_Leave' 
  | 'Leave_Without_Pay';

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected' | 'Cancelled' | 'Returned';

export interface LeaveCredit {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  beginningBalance: number;
  earned: number;
  used: number;
  forfeited: number;
  remainingBalance: number;
  carryForward: number;
  year: number;
  lastUpdated: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  durationDays: number;
  isHalfDay: boolean;
  reason: string;
  status: LeaveStatus;
  appliedDate: string;
  approvedDate?: string;
  approvedBy?: string;
  relieverId?: string;
  relieverName?: string;
  remarks?: string;
  documentUrl?: string;
}

export interface LeaveLedgerEntry {
  id: string;
  employeeId: string;
  date: string;
  leaveType: LeaveType;
  particulars: string;
  earned: number;
  used: number;
  balance: number;
  remarks?: string;
}

export interface LeaveStats {
  availableCredits: number;
  pendingRequests: number;
  approvedRequests: number;
  rejectedRequests: number;
  usedThisYear: number;
  expiringSoon: number;
}
