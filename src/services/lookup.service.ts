
import { Office, Division, Position } from '@/types/employee.types';

export class LookupService {
  static getOffices(): Office[] {
    return [
      { id: 'off-1', name: 'Office of the Regional Director', code: 'ORD' },
      { id: 'off-2', name: 'Finance and Administrative Division', code: 'FAD' },
      { id: 'off-3', name: 'Local Government Monitoring and Evaluation Division', code: 'LGMED' },
      { id: 'off-4', name: 'Local Government Capability Development Division', code: 'LGCDD' },
    ];
  }

  static getDivisions(officeId: string): Division[] {
    const allDivisions: Division[] = [
      { id: 'div-1', officeId: 'off-2', name: 'Human Resource Section' },
      { id: 'div-2', officeId: 'off-2', name: 'Accounting Section' },
      { id: 'div-3', officeId: 'off-2', name: 'Budget Section' },
      { id: 'div-4', officeId: 'off-1', name: 'Information Technology Unit' },
      { id: 'div-5', officeId: 'off-1', name: 'Legal Unit' },
    ];
    return allDivisions.filter(d => d.officeId === officeId);
  }

  static getPositions(): Position[] {
    return [
      { id: 'pos-1', title: 'Local Government Operations Officer VI', salaryGrade: 22 },
      { id: 'pos-2', title: 'Local Government Operations Officer V', salaryGrade: 20 },
      { id: 'pos-3', title: 'Administrative Officer V', salaryGrade: 18 },
      { id: 'pos-4', title: 'Information Technology Officer I', salaryGrade: 19 },
      { id: 'pos-5', title: 'Accountant III', salaryGrade: 19 },
      { id: 'pos-6', title: 'Administrative Assistant III', salaryGrade: 9 },
    ];
  }

  static getEmploymentTypes() {
    return [
      'Permanent', 'Contract_of_Service', 'Job_Order', 'Casual', 'Temporary', 'Consultant', 'Part_Time'
    ];
  }

  static getEmploymentStatuses() {
    return ['Active', 'Inactive', 'Resigned', 'Retired', 'Separated', 'Suspended'];
  }
}
