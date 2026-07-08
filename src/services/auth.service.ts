
import { User, UserRole } from '@/types/auth.types';

/**
 * MOCK USER DATA
 * This represents the internal local database for the prototype.
 */
const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Admin User',
    username: 'admin',
    email: 'admin@hr201.gov.ph',
    role: 'Administrator',
    status: 'Active',
    office: 'Central IT Division',
  },
  {
    id: '2',
    name: 'Manager User',
    username: 'manager',
    email: 'manager@hr201.gov.ph',
    role: 'HR_Manager',
    status: 'Active',
    office: 'Human Resource Management Office',
  },
  {
    id: '3',
    name: 'Staff User',
    username: 'staff',
    email: 'staff@hr201.gov.ph',
    role: 'HR_Staff',
    status: 'Active',
    office: 'Records Section',
  },
  {
    id: '4',
    name: 'Viewer User',
    username: 'viewer',
    email: 'viewer@hr201.gov.ph',
    role: 'Read_Only',
    status: 'Active',
    office: 'Auditing Department',
  }
];

/**
 * AUTH SERVICE ABSTRACTION
 * This layer handles all authentication logic and can be swapped 
 * with Firebase or Express/SQLite implementations later.
 */
export class AuthService {
  private static STORAGE_KEY = 'hr201_current_user';

  static async login(username: string, password: string): Promise<User> {
    // Artificial delay to simulate network request
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = MOCK_USERS.find(u => u.username === username);
    
    // In prototype, any password works for mock users
    if (user && password.length >= 4) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
      return user;
    }
    
    throw new Error('Invalid credentials or unauthorized access.');
  }

  static logout(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  static getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  }

  static isAuthenticated(): boolean {
    return !!this.getCurrentUser();
  }

  static hasPermission(role: UserRole, requiredRoles: UserRole[]): boolean {
    if (role === 'Administrator') return true;
    return requiredRoles.includes(role);
  }

  static async changePassword(current: string, newPass: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log('Password changed successfully');
  }

  static async forgotPassword(email: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log('Recovery email sent');
  }
}
