
import { EmployeeProfile, FamilyMember, GovernmentIdRecord } from '@/types/employee-profile.types';

/**
 * EMPLOYEE PROFILE SERVICE
 * Handles profile-specific logic and data retrieval for the 201 system.
 */
export class EmployeeProfileService {
  private static MOCK_PROFILES: Record<string, EmployeeProfile> = {
    '1': {
      id: '1',
      employeeNumber: 'EMP-000001',
      firstName: 'Juan',
      lastName: 'Dela Cruz',
      middleName: 'Protacio',
      sex: 'Male',
      birthDate: '1985-06-15',
      birthPlace: 'Manila, Philippines',
      civilStatus: 'Married',
      nationality: 'Filipino',
      religion: 'Roman Catholic',
      bloodType: 'O+',
      heightCm: 175,
      weightKg: 70,
      mobileNumber: '09171234567',
      personalEmail: 'juan.dc@gmail.com',
      governmentEmail: 'j.delacruz@dilg.gov.ph',
      permanentAddress: {
        line1: '123 Rizal Street',
        barangay: 'Barangay 1',
        city: 'Quezon City',
        province: 'Metro Manila',
        region: 'NCR',
        zipCode: '1100',
        country: 'Philippines'
      },
      residentialAddress: {
        line1: '123 Rizal Street',
        barangay: 'Barangay 1',
        city: 'Quezon City',
        province: 'Metro Manila',
        region: 'NCR',
        zipCode: '1100',
        country: 'Philippines'
      },
      governmentIds: [
        { type: 'GSIS', idNumber: '1234-5678-90' },
        { type: 'TIN', idNumber: '987-654-321-000' }
      ],
      emergencyContact: {
        fullName: 'Maria Dela Cruz',
        relationship: 'Spouse',
        contactNumber: '09181112222',
        address: '123 Rizal Street, QC'
      },
      familyMembers: [
        { id: 'f-1', fullName: 'Maria Dela Cruz', relationship: 'Spouse', isDependent: true },
        { id: 'f-2', fullName: 'Jose Maria Dela Cruz', relationship: 'Child', birthDate: '2015-10-10', isDependent: true }
      ],
      officeId: 'off-1',
      positionId: 'pos-1',
      salaryGrade: 22,
      step: 1,
      employmentType: 'Permanent',
      employmentStatus: 'Active',
      appointmentStatus: 'Original',
      dateHired: '2010-01-01',
      completionPercentage: 85,
      lastUpdated: '2024-10-15'
    }
  };

  static async getProfile(id: string): Promise<EmployeeProfile | null> {
    await new Promise(r => setTimeout(r, 400));
    return this.MOCK_PROFILES[id] || null;
  }

  static calculateAge(birthDate: string): number {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }

  static calculateCompletion(profile: EmployeeProfile): number {
    const requiredFields = [
      'employeeNumber', 'firstName', 'lastName', 'birthDate', 
      'sex', 'mobileNumber', 'personalEmail', 'governmentEmail',
      'officeId', 'positionId', 'employmentType'
    ];
    
    let filled = 0;
    requiredFields.forEach(field => {
      if (profile[field as keyof EmployeeProfile]) filled++;
    });

    return Math.round((filled / requiredFields.length) * 100);
  }

  static getDaysToBirthday(birthDate: string): number {
    const today = new Date();
    const birth = new Date(birthDate);
    const nextBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday < today) nextBday.setFullYear(today.getFullYear() + 1);
    
    const diffTime = Math.abs(nextBday.getTime() - today.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
