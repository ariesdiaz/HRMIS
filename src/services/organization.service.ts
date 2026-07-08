import { 
  OrganizationProfile, 
  OrgOffice, 
  OrgDivision, 
  OrgPosition, 
  PlantillaPosition,
  WorkforceStats
} from '@/types/organization.types';

/**
 * ORGANIZATION SERVICE
 * Centralized management for agency structure and plantilla.
 */
export class OrganizationService {
  private static PROFILE: OrganizationProfile = {
    name: 'Department of the Interior and Local Government',
    code: 'DILG',
    department: 'Executive Branch',
    vision: 'A premier department that is the catalyst for excellence in local governance and champion for public order and safety.',
    mission: 'The Department shall ensure peace and order, public safety and strengthen local government capability.',
    coreValues: ['Integrity', 'Commitment', 'Teamwork', 'Responsiveness'],
    address: 'DILG-NAPOLCOM Center, EDSA corner Quezon Avenue, Quezon City',
    telephone: '(02) 8876-3454',
    email: 'contact@dilg.gov.ph'
  };

  private static OFFICES: OrgOffice[] = [
    { id: 'off-1', code: 'ORD', name: 'Office of the Regional Director', headName: 'Dir. John Doe', displayOrder: 1, status: 'Active' },
    { id: 'off-2', code: 'FAD', name: 'Finance and Administrative Division', headName: 'Maria Santos', displayOrder: 2, status: 'Active' },
    { id: 'off-3', code: 'LGMED', name: 'Local Government Monitoring and Evaluation Division', headName: 'Ricardo Rizal', displayOrder: 3, status: 'Active' },
  ];

  private static PLANTILLA: PlantillaPosition[] = [
    { id: 'pl-1', plantillaNumber: 'P-001', positionId: 'pos-1', itemNumber: 'ITEM-01', salaryGrade: 24, budgetStatus: 'Funded', occupancyStatus: 'Occupied', officeId: 'off-1', incumbentId: '1' },
    { id: 'pl-2', plantillaNumber: 'P-002', positionId: 'pos-2', itemNumber: 'ITEM-02', salaryGrade: 22, budgetStatus: 'Funded', occupancyStatus: 'Vacant', officeId: 'off-2' },
    { id: 'pl-3', plantillaNumber: 'P-003', positionId: 'pos-3', itemNumber: 'ITEM-03', salaryGrade: 18, budgetStatus: 'Funded', occupancyStatus: 'Occupied', officeId: 'off-2', incumbentId: '2' },
  ];

  static async getProfile(): Promise<OrganizationProfile> {
    return this.PROFILE;
  }

  static async getOffices(): Promise<OrgOffice[]> {
    return [...this.OFFICES];
  }

  static async getPlantilla(): Promise<PlantillaPosition[]> {
    return [...this.PLANTILLA];
  }

  static async getStats(): Promise<WorkforceStats> {
    const filled = this.PLANTILLA.filter(p => p.occupancyStatus === 'Occupied').length;
    const total = this.PLANTILLA.length;
    
    return {
      totalOffices: this.OFFICES.length,
      totalDivisions: 12,
      totalPositions: total,
      filledPositions: filled,
      vacantPositions: total - filled,
      vacancyRate: Math.round(((total - filled) / total) * 100)
    };
  }
}
