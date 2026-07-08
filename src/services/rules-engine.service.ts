
import { 
  HRRule, 
  SystemAlert, 
  SystemReminder, 
  ValidationResult,
  RuleCategory,
  RuleSeverity
} from '@/types/rules.types';

/**
 * HR RULES ENGINE SERVICE
 * The central intelligence layer of the application.
 */
export class RulesEngineService {
  private static MOCK_RULES: HRRule[] = [
    {
      id: 'rule-1',
      code: 'RET_COMPULSORY',
      name: 'Compulsory Retirement Watch',
      category: 'Retirement',
      description: 'Alerts when an employee reaches 65 years of age.',
      priority: 1,
      severity: 'Critical',
      enabled: true,
      effectiveDate: '2024-01-01',
      conditions: [{ field: 'age', operator: 'greater_than', value: 64 }],
      actions: [{ type: 'Notification', message: 'Employee is due for compulsory retirement.' }]
    },
    {
      id: 'rule-2',
      code: 'DOC_MISSING_REQ',
      name: 'Missing Required 201 Documents',
      category: 'Document_Validation',
      description: 'Identifies personnel with incomplete mandatory records.',
      priority: 2,
      severity: 'High',
      enabled: true,
      effectiveDate: '2024-01-01',
      conditions: [{ field: 'missingRequiredDocs', operator: 'greater_than', value: 0 }],
      actions: [{ type: 'Warning', message: 'Mandatory 201 documents are missing.' }]
    },
    {
      id: 'rule-3',
      code: 'LIC_EXPIRY_30',
      name: 'Professional License Expiry (30 Days)',
      category: 'License',
      description: 'Notifies when a professional license expires within 30 days.',
      priority: 3,
      severity: 'Medium',
      enabled: true,
      effectiveDate: '2024-01-01',
      conditions: [{ field: 'daysToLicenseExpiry', operator: 'less_than', value: 31 }],
      actions: [{ type: 'Reminder', message: 'Professional license expiring soon.' }]
    }
  ];

  static async getActiveRules(): Promise<HRRule[]> {
    return this.MOCK_RULES.filter(r => r.enabled);
  }

  static async getRulesByCategory(category: RuleCategory): Promise<HRRule[]> {
    return this.MOCK_RULES.filter(r => r.category === category);
  }

  static async generateAlerts(): Promise<SystemAlert[]> {
    await new Promise(r => setTimeout(r, 400));
    return [
      { id: 'al-1', ruleId: 'rule-1', employeeId: 'emp-99', employeeName: 'Ricardo Dalisay', module: 'Personnel', severity: 'Critical', message: 'Compulsory Retirement Date: Oct 20, 2024', timestamp: '2024-10-15 08:00', isRead: false },
      { id: 'al-2', ruleId: 'rule-2', employeeId: 'emp-102', employeeName: 'Maria Clara', module: 'Records', severity: 'High', message: 'Missing Appointment Paper (CS Form 33)', timestamp: '2024-10-14 14:30', isRead: false },
      { id: 'al-3', ruleId: 'rule-3', employeeId: 'emp-05', employeeName: 'Jose Rizal', module: 'Qualifications', severity: 'Medium', message: 'Driver\'s License expiring in 12 days', timestamp: '2024-10-15 09:00', isRead: false },
    ];
  }

  static async generateReminders(): Promise<SystemReminder[]> {
    return [
      { id: 'rem-1', type: 'Retirement', title: 'Succession Planning Required', dueDate: '2024-11-01', targetId: 'emp-99', priority: 'High' },
      { id: 'rem-2', type: 'License', title: 'PRC License Renewal', dueDate: '2024-10-27', targetId: 'emp-05', priority: 'Medium' },
      { id: 'rem-3', type: 'Birthday', title: 'Employee Birthday: Juan Luna', dueDate: '2024-10-23', targetId: 'emp-42', priority: 'Low' },
    ];
  }

  static async validateEmployeeRecord(employeeId: string): Promise<ValidationResult> {
    // Logic to simulate cross-referencing all data points
    return {
      isValid: false,
      errors: ['Missing TIN ID', 'Address data incomplete'],
      warnings: ['Service record not updated for 2024'],
      suggestedActions: ['Request TIN from employee', 'Update address in Personal Info tab']
    };
  }

  static getSeverityColor(severity: RuleSeverity): string {
    switch (severity) {
      case 'Critical': return 'bg-destructive text-white border-destructive';
      case 'High': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Medium': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Low': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  }
}
