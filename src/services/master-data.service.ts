
import { MasterDataRecord, MasterDataFilter, MasterDataStatus } from '@/types/master-data.types';

/**
 * GENERIC MASTER DATA SERVICE
 * Handles CRUD operations for any lookup category using mock data.
 */
class BaseMasterDataService<T extends MasterDataRecord> {
  protected items: T[] = [];
  protected categoryName: string;

  constructor(category: string, initialData: T[]) {
    this.categoryName = category;
    this.items = initialData;
  }

  async getAll(): Promise<T[]> {
    return [...this.items].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async getActive(): Promise<T[]> {
    return this.items.filter(i => i.status === 'Active').sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async getById(id: string): Promise<T | undefined> {
    return this.items.find(i => i.id === id);
  }

  async search(filters: MasterDataFilter): Promise<T[]> {
    let results = [...this.items];
    
    if (filters.query) {
      const q = filters.query.toLowerCase();
      results = results.filter(i => 
        i.name.toLowerCase().includes(q) || 
        i.code.toLowerCase().includes(q)
      );
    }

    if (filters.status) {
      results = results.filter(i => i.status === filters.status);
    }

    return results.sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async create(data: Partial<T>): Promise<T> {
    // Check for duplicate code/name
    if (this.items.find(i => i.code === data.code)) throw new Error(`Code ${data.code} already exists.`);
    
    const newItem = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      modifiedAt: new Date().toISOString(),
      status: data.status || 'Active',
      sortOrder: data.sortOrder || (this.items.length + 1),
    } as T;
    
    this.items.push(newItem);
    return newItem;
  }

  async update(id: string, data: Partial<T>): Promise<T> {
    const index = this.items.findIndex(i => i.id === id);
    if (index === -1) throw new Error('Record not found');

    this.items[index] = {
      ...this.items[index],
      ...data,
      modifiedAt: new Date().toISOString()
    };
    return this.items[index];
  }

  async delete(id: string): Promise<void> {
    this.items = this.items.filter(i => i.id !== id);
  }
}

// MOCK INITIAL DATA FOR VARIOUS CATEGORIES
const mockOffices: any[] = [
  { id: 'off-1', code: 'ORD', name: 'Office of the Regional Director', sortOrder: 1, status: 'Active', createdAt: '2024-01-01', modifiedAt: '2024-01-01' },
  { id: 'off-2', code: 'FAD', name: 'Finance and Administrative Division', sortOrder: 2, status: 'Active', createdAt: '2024-01-01', modifiedAt: '2024-01-01' },
  { id: 'off-3', code: 'LGMED', name: 'Local Government Monitoring and Evaluation Division', sortOrder: 3, status: 'Active', createdAt: '2024-01-01', modifiedAt: '2024-01-01' },
];

const mockEmploymentTypes: any[] = [
  { id: 'et-1', code: 'PERM', name: 'Permanent', sortOrder: 1, status: 'Active' },
  { id: 'et-2', code: 'COS', name: 'Contract of Service', sortOrder: 2, status: 'Active' },
  { id: 'et-3', code: 'JO', name: 'Job Order', sortOrder: 3, status: 'Active' },
  { id: 'et-4', code: 'CAS', name: 'Casual', sortOrder: 4, status: 'Active' },
];

const mockDocumentCategories: any[] = [
  { id: 'dc-1', code: 'APPT', name: 'Appointment', sortOrder: 1, status: 'Active' },
  { id: 'dc-2', code: 'EDUC', name: 'Education', sortOrder: 2, status: 'Active' },
  { id: 'dc-3', code: 'ELIG', name: 'Eligibility', sortOrder: 3, status: 'Active' },
  { id: 'dc-4', code: 'ID', name: 'Government IDs', sortOrder: 4, status: 'Active' },
];

// EXPORTED SERVICE INSTANCES
export const OfficeService = new BaseMasterDataService('Office', mockOffices);
export const EmploymentTypeService = new BaseMasterDataService('EmploymentType', mockEmploymentTypes);
export const DocumentCategoryService = new BaseMasterDataService('DocumentCategory', mockDocumentCategories);

// Helper to get service by category name
export const getServiceByCategory = (category: string) => {
  switch(category.toLowerCase()) {
    case 'offices': return OfficeService;
    case 'employment-types': return EmploymentTypeService;
    case 'document-categories': return DocumentCategoryService;
    default: return OfficeService; // Fallback
  }
};
