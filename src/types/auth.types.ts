
export type UserRole = 'Administrator' | 'HR_Manager' | 'HR_Staff' | 'Read_Only';

export type UserStatus = 'Active' | 'Inactive' | 'Suspended';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatarUrl?: string;
  office?: string;
  lastLogin?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface PermissionRequirement {
  roles?: UserRole[];
  module?: string;
  action?: 'view' | 'edit' | 'delete' | 'upload';
}

export interface AuditLog {
  id: string;
  action: string;
  module: string;
  timestamp: string;
  username: string;
  ipAddress: string;
  remarks?: string;
  status: 'Success' | 'Failure' | 'Warning';
}
