import { 
  OrganizationProfile, 
  OrgOffice, 
  OrgDivision, 
  OrgSection, 
  OrgUnit, 
  OrgPosition, 
  PlantillaPosition,
  WorkforceStats,
  OrgNode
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
    email: 'contact@dilg.gov.ph',
    website: 'https://dilg.gov.ph'
  };

  private static OFFICES: OrgOffice[] = [
    { id: 'off-1', code: 'ORD', name: 'Office of the Regional Director', headName: 'Dir. John Doe', displayOrder: 1, status: 'Active' },
    { id: 'off-2', code: 'FAD', name: 'Finance and Administrative Division', headName: 'Maria Santos', displayOrder: 2, status: 'Active' },
    { id: 'off-3', code: 'LGMED', name: 'Local Government Monitoring and Evaluation Division', headName: 'Ricardo Rizal', displayOrder: 3, status: 'Active' },
    { id: 'off-4', code: 'LGCDD', name: 'Local Government Capability Development Division', headName: 'Gabriela Silang', displayOrder: 4, status: 'Active' },
  ];

  private static PLANTILLA: PlantillaPosition[] = [
    { id: 'pl-1', plantillaNumber: 'P-001', positionId: 'pos-1', itemNumber: 'ITEM-01', salaryGrade: 24, budgetStatus: 'Funded', occupancyStatus: 'Occupied', officeId: 'off-1', incumbentId: '1' },
    { id: 'pl-2', plantillaNumber: 'P-002', positionId: 'pos-2', itemNumber: 'ITEM-02', salaryGrade: 22, budgetStatus: 'Funded', occupancyStatus: 'Vacant', officeId: 'off-2' },
    { id: 'pl-3', plantillaNumber: 'P-003', positionId: 'pos-3', itemNumber: 'ITEM-03', salaryGrade: 18, budgetStatus: 'Funded', occupancyStatus: 'Occupied', officeId: 'off-2', incumbentId: '2' },
    { id: 'pl-4', plantillaNumber: 'P-004', positionId: 'pos-4', itemNumber: 'ITEM-04', salaryGrade: 19, budgetStatus: 'Funded', occupancyStatus: 'Vacant', officeId: 'off-3' },
    { id: 'pl-5', plantillaNumber: 'P-005', positionId: 'pos-5', itemNumber: 'ITEM-05', salaryGrade: 19, budgetStatus: 'Funded', occupancyStatus: 'Occupied', officeId: 'off-3', incumbentId: '3' },
  ];

  static async getProfile(): Promise<OrganizationProfile> {
    await new Promise(r => setTimeout(r, 300));
    return this.PROFILE;
  }

  static async getOffices(): Promise<OrgOffice[]> {
    await new Promise(r => setTimeout(r, 400));
    return [...this.OFFICES];
  }

  static async getPlantilla(): Promise<PlantillaPosition[]> {
    await new Promise(r => setTimeout(r, 500));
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
      vacancyRate: Math.round(((total - filled) / total) * 100),
      upcomingRetirements: 3,
      reservedPositions: 1
    };
  }

  static async getOrgChartData(): Promise<OrgNode> {
    return {
      id: 'root',
      name: 'John Doe',
      title: 'Regional Director',
      role: 'Head of Agency',
      photoUrl: 'https://picsum.photos/seed/director/100/100',
      children: [
        {
          id: 'fad',
          name: 'Maria Santos',
          title: 'Division Chief',
          role: 'Finance & Admin',
          children: [
            { id: 'hr', name: 'Juan Dela Cruz', title: 'Section Head', role: 'Human Resources' },
            { id: 'acc', name: 'Ana Luna', title: 'Section Head', role: 'Accounting' }
          ]
        },
        {
          id: 'lgmed',
          name: 'Ricardo Rizal',
          title: 'Division Chief',
          role: 'Monitoring & Eval',
          children: [
            { id: 'ops', name: 'Jose Protacio', title: 'Section Head', role: 'Operations' }
          ]
        }
      ]
    };
  }
}
