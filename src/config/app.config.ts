/**
 * ENTERPRISE APPLICATION CONFIGURATION
 * Centralized settings for environment, branding, and feature flags.
 */
export const AppConfig = {
  name: 'GHRMIS Prime',
  version: '1.0.0-PROTOTYPE',
  environment: process.env.NODE_ENV || 'development',
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || '',
    timeout: 10000,
  },
  theme: {
    default: 'light' as const,
    primaryColor: '#1E3A8A', // Deep Admiral Blue
    accentColor: '#0369A1',  // Celestial Blue
  },
  features: {
    enableGenAI: true,
    enableMFA: true,
    enableAuditLogs: true,
    enableNotifications: true,
  },
  compliance: {
    standard: 'CSC PRIME-HRM',
    dataPrivacyAct: 'RA 10173',
  },
  metadata: {
    institution: 'Department of the Interior and Local Government',
    office: 'Human Resource Management Office',
  }
};
