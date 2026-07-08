
import { 
  LeaveRequest, 
  LeaveCredit, 
  LeaveLedgerEntry, 
  LeaveStats, 
  LeaveType 
} from '@/types/leave.types';

/**
 * LEAVE SERVICE ABSTRACTION
 * Handles leave logic, requests, and ledger using mock data.
 */
export class LeaveService {
  private static MOCK_CREDITS: LeaveCredit[] = [
    { id: 'lc-1', employeeId: '1', leaveType: 'Vacation_Leave', beginningBalance: 15, earned: 1.25, used: 2, forfeited: 0, remainingBalance: 14.25, carryForward: 5, year: 2024, lastUpdated: '2024-10-01' },
    { id: 'lc-2', employeeId: '1', leaveType: 'Sick_Leave', beginningBalance: 15, earned: 1.25, used: 1, forfeited: 0, remainingBalance: 15.25, carryForward: 10, year: 2024, lastUpdated: '2024-10-01' },
    { id: 'lc-3', employeeId: '1', leaveType: 'Forced_Leave', beginningBalance: 5, earned: 0, used: 0, forfeited: 0, remainingBalance: 5, carryForward: 0, year: 2024, lastUpdated: '2024-01-01' }
  ];

  private static MOCK_REQUESTS: LeaveRequest[] = [
    { id: 'lr-1', employeeId: '1', employeeName: 'Juan Dela Cruz', leaveType: 'Vacation_Leave', startDate: '2024-10-20', endDate: '2024-10-22', durationDays: 3, isHalfDay: false, reason: 'Family vacation', status: 'Pending', appliedDate: '2024-10-14', relieverName: 'Maria Santos' },
    { id: 'lr-2', employeeId: '1', employeeName: 'Juan Dela Cruz', leaveType: 'Sick_Leave', startDate: '2024-10-12', endDate: '2024-10-12', durationDays: 1, isHalfDay: false, reason: 'Medical Checkup', status: 'Approved', appliedDate: '2024-10-10', approvedDate: '2024-10-11', approvedBy: 'Dir. John Doe' }
  ];

  static async getCredits(employeeId: string): Promise<LeaveCredit[]> {
    await new Promise(r => setTimeout(r, 400));
    return this.MOCK_CREDITS.filter(c => c.employeeId === employeeId);
  }

  static async getRequests(employeeId: string): Promise<LeaveRequest[]> {
    await new Promise(r => setTimeout(r, 500));
    return this.MOCK_REQUESTS.filter(r => r.employeeId === employeeId);
  }

  static async getAllRequests(): Promise<LeaveRequest[]> {
    return [...this.MOCK_REQUESTS];
  }

  static async getStats(employeeId: string): Promise<LeaveStats> {
    const credits = await this.getCredits(employeeId);
    const requests = await this.getRequests(employeeId);
    
    return {
      availableCredits: credits.reduce((sum, c) => sum + c.remainingBalance, 0),
      pendingRequests: requests.filter(r => r.status === 'Pending').length,
      approvedRequests: requests.filter(r => r.status === 'Approved').length,
      rejectedRequests: requests.filter(r => r.status === 'Rejected').length,
      usedThisYear: credits.reduce((sum, c) => sum + c.used, 0),
      expiringSoon: 5 // Mock value
    };
  }

  static async getLedger(employeeId: string): Promise<LeaveLedgerEntry[]> {
    return [
      { id: 'lge-1', employeeId, date: '2024-10-01', leaveType: 'Vacation_Leave', particulars: 'Monthly Earned', earned: 1.25, used: 0, balance: 14.25 },
      { id: 'lge-2', employeeId, date: '2024-09-15', leaveType: 'Vacation_Leave', particulars: 'Vacation Leave Taken', earned: 0, used: 2, balance: 13.00 },
    ];
  }

  static calculateDuration(start: string, end: string): number {
    const s = new Date(start);
    const e = new Date(end);
    const diff = Math.abs(e.getTime() - s.getTime());
    return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
  }

  static getLeaveTypeColor(type: LeaveType): string {
    switch (type) {
      case 'Vacation_Leave': return 'bg-blue-500';
      case 'Sick_Leave': return 'bg-green-500';
      case 'Maternity_Leave': return 'bg-pink-500';
      case 'Paternity_Leave': return 'bg-indigo-500';
      default: return 'bg-slate-500';
    }
  }
}
