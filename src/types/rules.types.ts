
/**
 * HR RULES ENGINE TYPE DEFINITIONS
 */

export type RuleCategory = 
  | 'Employee_Validation' 
  | 'Document_Validation' 
  | 'Retirement' 
  | 'Leave' 
  | 'Training' 
  | 'License' 
  | 'Workflow' 
  | 'Security';

export type RuleSeverity = 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';

export type RuleActionType = 
  | 'Warning' 
  | 'Error' 
  | 'Notification' 
  | 'Reminder' 
  | 'Block_Submission' 
  | 'Assign_Workflow';

export interface RuleCondition {
  field: string;
  operator: 'equals' | 'not_equals' | 'greater_than' | 'less_than' | 'contains' | 'is_empty';
  value: any;
}

export interface RuleAction {
  type: RuleActionType;
  message: string;
  targetRole?: string;
  metadata?: Record<string, any>;
}

export interface HRRule {
  id: string;
  code: string;
  name: string;
  category: RuleCategory;
  description: string;
  priority: number;
  severity: RuleSeverity;
  enabled: boolean;
  effectiveDate: string;
  expirationDate?: string;
  conditions: RuleCondition[];
  actions: RuleAction[];
}

export interface SystemAlert {
  id: string;
  ruleId: string;
  employeeId?: string;
  employeeName?: string;
  module: string;
  severity: RuleSeverity;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionTaken?: string;
}

export interface SystemReminder {
  id: string;
  type: 'Birthday' | 'Retirement' | 'Contract' | 'License' | 'Document' | 'Training';
  title: string;
  dueDate: string;
  targetId: string;
  priority: RuleSeverity;
}

export interface ComplianceScore {
  category: string;
  score: number; // 0-100
  totalItems: number;
  compliantItems: number;
  missingItems: string[];
}

export interface GlobalComplianceResult {
  overallScore: number;
  sections: ComplianceScore[];
  lastCalculated: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  suggestedActions: string[];
}
