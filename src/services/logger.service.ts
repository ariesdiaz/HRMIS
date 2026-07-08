/**
 * ENTERPRISE LOGGING SERVICE
 * Unified logging interface for debugging and auditing.
 */
export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

export class LoggerService {
  private static isDevelopment = process.env.NODE_ENV !== 'production';

  static info(message: string, context?: any) {
    this.log('info', message, context);
  }

  static warn(message: string, context?: any) {
    this.log('warn', message, context);
  }

  static error(message: string, context?: any) {
    this.log('error', message, context);
  }

  static debug(message: string, context?: any) {
    if (this.isDevelopment) {
      this.log('debug', message, context);
    }
  }

  private static log(level: LogLevel, message: string, context?: any) {
    const timestamp = new Date().toISOString();
    const formattedMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;

    switch (level) {
      case 'error':
        console.error(formattedMessage, context || '');
        break;
      case 'warn':
        console.warn(formattedMessage, context || '');
        break;
      default:
        console.log(formattedMessage, context || '');
    }
    
    // Placeholder for remote logging service (e.g. Sentry, Datadog)
  }
}
