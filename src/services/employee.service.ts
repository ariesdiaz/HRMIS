
import { Employee, EmployeeFilter, EmploymentStatus, EmploymentType, AppointmentStatus } from '@/types/employee.types';

const MOCK_EMPLOYEES: Employee[] = Array.from({ length: 55 }).map((_, i) => ({
  id: `${i + 1}`,
  employeeNumber: `EMP-${(i + 1).toString().padStart(6, '0')}`,
  firstName: ['Juan', 'Maria', 'Jose', 'Gabriela', 'Ricardo', 'Liza'][i % 6],
  lastName: ['Dela Cruz', 'Santos', 'Rizal', 'Silang', 'Dalisay', 'Marcos'][i % 6],
  middleName: 'Protacio',
  officeId: i % 4 === 0 ? 'off-1' : i % 3 === 0 ? 'off-2' : 'off-3',
  positionId: i % 5 === 0 ? 'pos-1' : 'pos-3',
  employmentType: i % 10 === 0 ? 'Contract_of_Service' : 'Permanent',
  employmentStatus: i % 15 === 0 ? 'Inactive' : 'Active',
  appointmentStatus: 'Original',
  salaryGrade: 18,
  step: 1,
  dateHired: '2020-01-15',
  completionRate: Math.floor(Math.random() * 40) + 60,
  lastUpdated: new Date().toISOString(),
}));

export class EmployeeService {
  static async getAll(): Promise<Employee[]> {
    await new Promise(r => setTimeout(r, 500));
    return [...MOCK_EMPLOYEES];
  }

  static async getById(id: string): Promise<Employee | undefined> {
    return MOCK_EMPLOYEES.find(e => e.id === id);
  }

  static async search(filters: EmployeeFilter): Promise<Employee[]> {
    let results = [...MOCK_EMPLOYEES];
    
    if (filters.query) {
      const q = filters.query.toLowerCase();
      results = results.filter(e => 
        e.firstName.toLowerCase().includes(q) || 
        e.lastName.toLowerCase().includes(q) || 
        e.employeeNumber.toLowerCase().includes(q)
      );
    }

    if (filters.officeId) {
      results = results.filter(e => e.officeId === filters.officeId);
    }

    if (filters.status) {
      results = results.filter(e => e.employmentStatus === filters.status);
    }

    return results;
  }

  static generateEmployeeNumber(): string {
    const nextNum = MOCK_EMPLOYEES.length + 1;
    return `EMP-${nextNum.toString().padStart(6, '0')}`;
  }

  static async create(data: Partial<Employee>): Promise<Employee> {
    const newEmployee = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      lastUpdated: new Date().toISOString(),
      completionRate: 0,
    } as Employee;
    MOCK_EMPLOYEES.push(newEmployee);
    return newEmployee;
  }
}
