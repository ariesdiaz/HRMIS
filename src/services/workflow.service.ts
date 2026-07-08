
import { 
  WorkflowDefinition, 
  WorkflowInstance, 
  WorkflowAction,
  TaskStatus,
  WorkflowStatus
} from '@/types/workflow.types';

/**
 * WORKFLOW SERVICE ABSTRACTION
 * Manages institutional routing and approval lifecycles.
 */
export class WorkflowService {
  private static MOCK_DEFINITIONS: WorkflowDefinition[] = [
    {
      id: 'wf-1',
      name: 'Employee Onboarding',
      code: 'EMP_CREATE',
      module: 'Personnel',
      description: 'Standard approval process for new plantilla personnel.',
      status: 'Active',
      version: '1.0',
      steps: [
        { stepNumber: 1, name: 'HR Staff Review', assignedRole: 'HR_Staff', isApprovalRequired: true, isParallel: false, dueDays: 2 },
        { stepNumber: 2, name: 'HR Manager Approval', assignedRole: 'HR_Manager', isApprovalRequired: true, isParallel: false, dueDays: 3 },
        { stepNumber: 3, name: 'Administrator Verification', assignedRole: 'Administrator', isApprovalRequired: true, isParallel: false, dueDays: 1 }
      ]
    },
    {
      id: 'wf-2',
      name: 'Document Verification',
      code: 'DOC_VERIFY',
      module: 'Records',
      description: 'Lifecycle verification for uploaded 201 records.',
      status: 'Active',
      version: '1.2',
      steps: [
        { stepNumber: 1, name: 'Records Review', assignedRole: 'HR_Staff', isApprovalRequired: true, isParallel: false, dueDays: 1 },
        { stepNumber: 2, name: 'Final Validation', assignedRole: 'HR_Manager', isApprovalRequired: true, isParallel: false, dueDays: 2 }
      ]
    }
  ];

  static async getDefinitions(): Promise<WorkflowDefinition[]> {
    return [...this.MOCK_DEFINITIONS];
  }

  static async getInstancesByTarget(targetId: string): Promise<WorkflowInstance[]> {
    await new Promise(r => setTimeout(r, 400));
    return [
      {
        id: 'inst-1',
        definitionId: 'wf-1',
        targetId,
        module: 'Personnel',
        initiatorId: 'u-1',
        currentStep: 2,
        status: 'Pending',
        createdAt: '2024-10-10 08:00',
        history: [
          { id: 'a-1', stepNumber: 1, action: 'Start', userId: 'u-1', username: 'admin', role: 'Administrator', timestamp: '2024-10-10 08:00', remarks: 'Request initiated' },
          { id: 'a-2', stepNumber: 1, action: 'Approve', userId: 'u-3', username: 'staff_jane', role: 'HR_Staff', timestamp: '2024-10-11 14:00', remarks: 'Documents complete' }
        ]
      }
    ];
  }

  static getStatusColor(status: TaskStatus | string): string {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Completed': return 'bg-success/10 text-success border-success/20';
      case 'Rejected': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'Returned': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Cancelled': return 'bg-slate-100 text-slate-500 border-slate-200';
      default: return 'bg-slate-100 text-slate-600';
    }
  }
}
