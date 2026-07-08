
import { 
  Education, 
  Eligibility, 
  ProfessionalLicense, 
  Certification, 
  Training, 
  Skill, 
  Language,
  QualificationsSummary 
} from '@/types/qualifications.types';

/**
 * QUALIFICATIONS SERVICE ABSTRACTION
 * Manages education, eligibility, training, and skills data.
 */
export class QualificationsService {
  private static MOCK_EDUCATION: Education[] = [
    {
      id: 'ed-1',
      employeeId: '1',
      level: 'College',
      schoolName: 'University of the Philippines',
      degree: 'Bachelor of Science',
      course: 'Public Administration',
      fromDate: '2002-06-01',
      toDate: '2006-04-15',
      graduationDate: '2006-04-15',
      academicHonors: 'Cum Laude',
      status: 'Completed'
    },
    {
      id: 'ed-2',
      employeeId: '1',
      level: 'Masters_Degree',
      schoolName: 'Ateneo de Manila University',
      degree: 'Master in Public Management',
      course: 'Public Management',
      fromDate: '2008-06-01',
      toDate: '2010-05-20',
      graduationDate: '2010-05-20',
      status: 'Completed'
    }
  ];

  private static MOCK_ELIGIBILITY: Eligibility[] = [
    {
      id: 'el-1',
      employeeId: '1',
      eligibilityType: 'Career Service Professional',
      rating: 84.50,
      examDate: '2006-10-22',
      examPlace: 'Quezon City',
      remarks: 'First Take'
    }
  ];

  private static MOCK_LICENSES: ProfessionalLicense[] = [
    {
      id: 'lic-1',
      employeeId: '1',
      licenseType: 'Driver\'s License',
      licenseNumber: 'N01-06-123456',
      issuingAgency: 'LTO',
      issueDate: '2020-01-10',
      expirationDate: '2025-01-10',
      status: 'Active'
    }
  ];

  private static MOCK_TRAININGS: Training[] = [
    {
      id: 'tr-1',
      employeeId: '1',
      title: 'Strategic Human Resource Management',
      category: 'Management',
      provider: 'Civil Service Commission',
      startDate: '2023-05-10',
      endDate: '2023-05-12',
      hours: 24,
      mode: 'Face-to-Face',
      level: 'Mandatory',
      venue: 'CSC Center, QC'
    },
    {
      id: 'tr-2',
      employeeId: '1',
      title: 'Digital Literacy for Government',
      category: 'Technical',
      provider: 'DICT',
      startDate: '2024-02-15',
      endDate: '2024-02-16',
      hours: 16,
      mode: 'Online',
      level: 'Optional'
    }
  ];

  static async getSummary(employeeId: string): Promise<QualificationsSummary> {
    await new Promise(r => setTimeout(r, 400));
    const edu = this.MOCK_EDUCATION.filter(e => e.employeeId === employeeId);
    const tr = this.MOCK_TRAININGS.filter(t => t.employeeId === employeeId);
    const lic = this.MOCK_LICENSES.filter(l => l.employeeId === employeeId);
    
    const highest = edu.length > 0 ? edu.sort((a, b) => {
      const levels: Record<string, number> = { 'College': 1, 'Masters_Degree': 2, 'Doctorate': 3 };
      return (levels[b.level] || 0) - (levels[a.level] || 0);
    })[0].degree : 'N/A';

    return {
      highestEducation: highest,
      totalTrainings: tr.length,
      totalTrainingHours: tr.reduce((sum, t) => sum + t.hours, 0),
      activeLicenses: lic.filter(l => l.status === 'Active').length,
      activeCertifications: 0,
      totalSkills: 5
    };
  }

  static async getEducation(employeeId: string): Promise<Education[]> {
    return this.MOCK_EDUCATION.filter(e => e.employeeId === employeeId);
  }

  static async getEligibility(employeeId: string): Promise<Eligibility[]> {
    return this.MOCK_ELIGIBILITY.filter(e => e.employeeId === employeeId);
  }

  static async getLicenses(employeeId: string): Promise<ProfessionalLicense[]> {
    return this.MOCK_LICENSES.filter(l => l.employeeId === employeeId);
  }

  static async getTrainings(employeeId: string): Promise<Training[]> {
    return this.MOCK_TRAININGS.filter(t => t.employeeId === employeeId);
  }

  static getDaysToExpiry(expirationDate: string): number {
    const today = new Date();
    const expiry = new Date(expirationDate);
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
