
/**
 * WORKFLOW & TASK AUTOMATION TYPE DEFINITIONS
 */

export type WorkflowStatus = 'Active' | 'Inactive' | 'Draft' | 'Archived';
export type StepStatus = 'Pending' | 'Approved' | 'Rejected' | 'Returned' | 'Skipped' | 'Current';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical';
export type TaskStatus = 'Pending' | 'Completed' | 'Overdue' | 'Rejected' | 'Returned' | 'Draft' | 'Cancelled';

export interface WorkflowDefinition {
  id: string;
  name: string;
  code: string;
  module: string;
  description: string;
  status: WorkflowStatus;
  version: string;
  steps: WorkflowStepDefinition[];
}

export interface WorkflowStepDefinition {
  stepNumber: number;
  name: string;
  assignedRole: string;
  isApprovalRequired: boolean;
  isParallel: boolean;
  dueDays: number;
  escalationDays?: number;
}

export interface WorkflowInstance {
  id: string;
  definitionId: string;
  targetId: string; // ID of the object being processed (Employee, Document, etc.)
  module: string;
  initiatorId: string;
  currentStep: number;
  status: TaskStatus;
  createdAt: string;
  completedAt?: string;
  history: WorkflowAction[];
}

export interface WorkflowAction {
  id: string;
  stepNumber: number;
  action: 'Approve' | 'Reject' | 'Return' | 'Forward' | 'Start' | 'Cancel';
  userId: string;
  username: string;
  role: string;
  timestamp: string;
  remarks?: string;
}

export interface Task {
  id: string;
  instanceId: string;
  name: string;
  employeeId?: string;
  employeeName?: string;
  module: string;
  assignedToRole: string;
  assignedToUserId?: string;
  priority: TaskPriority;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
  remarks?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'Task' | 'Reminder' | 'Escalation' | 'Info';
  isRead: boolean;
  link?: string;
  createdAt: string;
}

export interface SystemReminder {
  id: string;
  type: 'Expiration' | 'Renewal' | 'Verification' | 'Birthday' | 'Retirement';
  title: string;
  dueDate: string;
  targetId: string; // e.g. Employee ID or Document ID
  priority: TaskPriority;
}

export interface WorkflowAuditEntry {
  id: string;
  workflowId: string;
  action: string;
  userId: string;
  username: string;
  role: string;
  timestamp: string;
  module: string;
  remarks?: string;
}
