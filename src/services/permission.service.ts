import { UserRole } from "@/types/auth.types";

/**
 * PERMISSION SERVICE
 * Logic for checking module-level and action-level permissions.
 */
export class PermissionService {
  /**
   * Checks if a role has access to a specific module.
   */
  static canAccessModule(role: UserRole, module: string): boolean {
    if (role === 'Administrator') return true;

    const accessMap: Record<UserRole, string[]> = {
      'HR_Manager': ['employees', 'documents', 'leaves', 'performance', 'reports', 'compliance', 'tasks'],
      'HR_Staff': ['employees', 'documents', 'leaves', 'tasks'],
      'Read_Only': ['dashboard', 'analytics', 'about'],
      'Administrator': [] // Handled by early return
    };

    return accessMap[role]?.includes(module.toLowerCase()) || false;
  }

  /**
   * Checks if a role can perform a sensitive action.
   */
  static canPerformAction(role: UserRole, action: 'create' | 'edit' | 'delete' | 'audit'): boolean {
    if (role === 'Administrator') return true;
    
    if (action === 'delete') return false; // Only admins delete
    
    if (action === 'audit' && role !== 'HR_Manager') return false;

    return role === 'HR_Manager' || role === 'HR_Staff';
  }
}
