
import { 
  Appointment, 
  EmploymentSummary, 
  SalaryHistory, 
  Promotion, 
  Transfer, 
  Designation, 
  Contract 
} from '@/types/employment.types';

/**
 * EMPLOYMENT SERVICE ABSTRACTION
 * Manages employment history and appointments using mock data.
 */
export class EmploymentService {
  private static MOCK_APPOINTMENTS: Appointment[] = [
    {
      id: 'appt-1',
      employeeId: '1',
      appointmentNumber: '2020-ORD-001',
      appointmentType: 'Original',
      natureOfAppointment: 'Original',
      officeId: 'off-1',
      positionId: 'pos-1',
      salaryGrade: 22,
      step: 1,
      itemNumber: 'OSEC-DILGB-LGOO6-1-1998',
      plantillaNumber: 'P-2020-01',
      effectiveDate: '2010-01-01',
      dateAssumed: '2010-01-02',
      status: 'Superseded',
      remarks: 'Initial entry'
    },
    {
      id: 'appt-2',
      employeeId: '1',
      appointmentNumber: '2024-FAD-042',
      appointmentType: 'Promotion',
      natureOfAppointment: 'Promotion',
      officeId: 'off-2',
      positionId: 'pos-2',
      salaryGrade: 24,
      step: 1,
      itemNumber: 'OSEC-DILGB-LGOO7-5-2015',
      plantillaNumber: 'P-2024-88',
      effectiveDate: '2024-01-01',
      dateAssumed: '2024-01-02',
      status: 'Active',
      remarks: 'Promoted due to vacancy'
    }
  ];

  static async getSummary(employeeId: string): Promise<EmploymentSummary> {
    await new Promise(r => setTimeout(r, 400));
    const active = this.MOCK_APPOINTMENTS.find(a => a.employeeId === employeeId && a.status === 'Active');
    const original = this.MOCK_APPOINTMENTS.find(a => a.employeeId === employeeId && a.natureOfAppointment === 'Original');
    
    // Retirement Age: 65 in PH Govt
    const birthDate = '1985-06-15'; // Mocked
    const retirementDate = new Date(birthDate);
    retirementDate.setFullYear(retirementDate.getFullYear() + 65);

    const hireDate = new Date(original?.effectiveDate || '2010-01-01');
    const today = new Date();
    const years = today.getFullYear() - hireDate.getFullYear();

    return {
      currentAppointment: active || null,
      originalHireDate: original?.effectiveDate || '2010-01-01',
      totalYearsOfService: years,
      retirementDate: retirementDate.toISOString().split('T')[0],
      promotionCount: 1,
      transferCount: 0,
      appointmentCount: this.MOCK_APPOINTMENTS.filter(a => a.employeeId === employeeId).length,
      nextStepIncrementDate: '2027-01-01'
    };
  }

  static async getAppointments(employeeId: string): Promise<Appointment[]> {
    return this.MOCK_APPOINTMENTS.filter(a => a.employeeId === employeeId)
      .sort((a, b) => new Date(b.effectiveDate).getTime() - new Date(a.effectiveDate).getTime());
  }

  static async getSalaryHistory(employeeId: string): Promise<SalaryHistory[]> {
    return [
      { id: 'sal-1', employeeId, salaryGrade: 22, step: 1, amount: 68415, effectiveDate: '2010-01-01', reason: 'Correction' },
      { id: 'sal-2', employeeId, salaryGrade: 22, step: 2, amount: 69400, effectiveDate: '2013-01-01', reason: 'Step_Increment' },
      { id: 'sal-3', employeeId, salaryGrade: 24, step: 1, amount: 88410, effectiveDate: '2024-01-01', reason: 'Promotion' },
    ].sort((a, b) => new Date(b.effectiveDate).getTime() - new Date(a.effectiveDate).getTime());
  }

  static async getPromotions(employeeId: string): Promise<Promotion[]> {
    return [
      { id: 'prom-1', employeeId, oldPositionId: 'pos-1', newPositionId: 'pos-2', oldSalaryGrade: 22, newSalaryGrade: 24, effectiveDate: '2024-01-01', approvedBy: 'Regional Director', remarks: 'Meritorious performance' }
    ];
  }

  static async getTransfers(employeeId: string): Promise<Transfer[]> {
    return [];
  }

  static async getDesignations(employeeId: string): Promise<Designation[]> {
    return [
      { id: 'des-1', employeeId, designationTitle: 'Officer-in-Charge, HR Section', officeId: 'off-2', effectiveDate: '2022-05-01', expirationDate: '2023-05-01', status: 'Expired' }
    ];
  }

  static async getContracts(employeeId: string): Promise<Contract[]> {
    return [];
  }
}
