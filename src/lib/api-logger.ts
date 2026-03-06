import { db } from '@/server/db';

export interface ApiCallLog {
  userId?: string;
  teamId?: string;
  brandId?: string; // Tambahan untuk tracking brand
  action: string;
  description?: string;
  ipAddress?: string;
  userAgent?: string;
  type: 'API_CALLS';
  timeResponse: number;
  status: string;
  endpoint: string;
  method: string;
}

export async function logApiCall(logData: ApiCallLog) {
  try {
    await db.auditLog.create({
      data: {
        userId: logData.userId,
        teamId: logData.teamId,
        brandId: logData.brandId, // Tambahan untuk tracking brand
        action: logData.action,
        description: logData.description,
        ipAddress: logData.ipAddress,
        userAgent: logData.userAgent,
        type: 'API_CALLS',
        timeResponse: logData.timeResponse,
        status: logData.status,
        endpoint: logData.endpoint,
        method: logData.method,
      },
    });
  } catch (error) {
    console.error('Failed to log API call:', error);
    // Don't throw error to avoid breaking the main API response
  }
}

export function getClientInfo(request: Request): { ipAddress?: string; userAgent?: string } {
  // Note: In production, you'd want to get real IP from headers
  // This is a simplified version
  const userAgent = request.headers.get('user-agent') || undefined;
  
  return {
    userAgent,
    // ipAddress will be set by the calling function
  };
}

export function calculateResponseTime(startTime: number): number {
  return Date.now() - startTime;
}
