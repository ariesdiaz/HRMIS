
import { Task, TaskPriority, TaskStatus } from '@/types/workflow.types';

/**
 * TASK SERVICE ABSTRACTION
 * Handles personal task assignments and queues.
 */
export class TaskService {
  private static MOCK_TASKS: Task[] = [
    {
      id: 't-1',
      instanceId: 'inst-1',
      name: 'Verify Appointment for Juan Dela Cruz',
      employeeId: '1',
      employeeName: 'Juan Dela Cruz',
      module: 'Personnel',
      assignedToRole: 'HR_Manager',
      priority: 'High',
      dueDate: '2024-10-25',
      status: 'Pending',
      createdAt: '2024-10-15',
      remarks: 'Review all signatures'
    },
    {
      id: 't-2',
      instanceId: 'inst-2',
      name: 'Validate TOR for Maria Santos',
      employeeId: '2',
      employeeName: 'Maria Santos',
      module: 'Records',
      assignedToRole: 'HR_Staff',
      priority: 'Medium',
      dueDate: '2024-10-22',
      status: 'Pending',
      createdAt: '2024-10-14'
    },
    {
      id: 't-3',
      instanceId: 'inst-3',
      name: 'Emergency Contact Update',
      employeeId: '3',
      employeeName: 'Jose Rizal Jr.',
      module: 'Personnel',
      assignedToRole: 'HR_Staff',
      priority: 'Low',
      dueDate: '2024-10-28',
      status: 'Returned',
      createdAt: '2024-10-12',
      remarks: 'Incomplete address details'
    },
    {
      id: 't-4',
      instanceId: 'inst-4',
      name: 'New Item Allocation Approval',
      module: 'Administrative',
      assignedToRole: 'Administrator',
      priority: 'Critical',
      dueDate: '2024-10-20',
      status: 'Overdue',
      createdAt: '2024-10-01'
    }
  ];

  static async getMyTasks(role: string): Promise<Task[]> {
    await new Promise(r => setTimeout(r, 500));
    // In a real app, this would filter by role and/or userId
    return [...this.MOCK_TASKS];
  }

  static getPriorityColor(priority: TaskPriority): string {
    switch (priority) {
      case 'Critical': return 'text-destructive';
      case 'High': return 'text-orange-600';
      case 'Medium': return 'text-blue-600';
      case 'Low': return 'text-slate-400';
      default: return 'text-slate-400';
    }
  }
}
