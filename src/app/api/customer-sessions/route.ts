import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';
import { logApiCall, getClientInfo, calculateResponseTime } from '@/lib/api-logger';
import { createCorsResponse, createCorsErrorResponse, handleCorsPreflight } from '@/lib/cors';
import { z } from 'zod';

// Validation schemas
const createSessionSchema = z.object({
  customerId: z.string().uuid('Invalid customer ID'),
  startTime: z.string().datetime().optional(),
  pageViews: z.number().min(0).default(0),
  tryOns: z.number().min(0).default(0),
  purchases: z.number().min(0).default(0),
});

const updateSessionSchema = z.object({
  sessionId: z.string().uuid('Invalid session ID'),
  endTime: z.string().datetime().optional(),
  pageViews: z.number().min(0).optional(),
  tryOns: z.number().min(0).optional(),
  purchases: z.number().min(0).optional(),
});

// Helper function to authenticate API key
async function authenticateApiKey(apiKey: string) {
  const apiKeyRecord = await db.apiKey.findFirst({
    where: {
      key: apiKey,
    },
    include: {
      subscription: {
        include: {
          plan: true,
          user: {
            include: {
              brand: true
            }
          }
        }
      }
    }
  });

  if (!apiKeyRecord) {
    throw new Error('Invalid API key');
  }

  if (apiKeyRecord.subscription.status !== "ACTIVE") {
    throw new Error('Subscription is not active');
  }

  return apiKeyRecord;
}

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight();
}

// GET - Retrieve customer sessions
export async function GET(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');
    const customerId = searchParams.get('customerId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    // Build where clause for filtering
    const whereClause: any = {
      customer: {
        subscriptionId: subscription.id,
      },
    };

    if (customerId) {
      whereClause.customerId = customerId;
    }

    if (startDate || endDate) {
      whereClause.startTime = {};
      if (startDate) {
        whereClause.startTime.gte = new Date(startDate);
      }
      if (endDate) {
        whereClause.startTime.lte = new Date(endDate);
      }
    }

    // Get total count for pagination
    const totalCount = await db.customerSession.count({
      where: whereClause,
    });

    // Calculate pagination
    const skip = (page - 1) * limit;
    const totalPages = Math.ceil(totalCount / limit);

    // Get sessions with pagination
    const sessions = await db.customerSession.findMany({
      where: whereClause,
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            email: true,
          }
        }
      },
      orderBy: {
        startTime: 'desc',
      },
      skip: skip,
      take: limit,
    });

    // Calculate session statistics
    const sessionStats = await db.customerSession.aggregate({
      where: {
        customer: {
          subscriptionId: subscription.id,
        },
        ...(startDate || endDate ? {
          startTime: {
            ...(startDate ? { gte: new Date(startDate) } : {}),
            ...(endDate ? { lte: new Date(endDate) } : {}),
          }
        } : {}),
      },
      _count: { id: true },
      _sum: {
        pageViews: true,
        tryOns: true,
        purchases: true,
        duration: true,
      },
      _avg: {
        duration: true,
      },
    });

    const responseData = {
      success: true,
      message: 'Customer sessions retrieved successfully',
      data: {
        sessions: sessions.map(session => ({
          id: session.id,
          customerId: session.customerId,
          customer: session.customer,
          startTime: session.startTime,
          endTime: session.endTime,
          duration: session.duration,
          pageViews: session.pageViews,
          tryOns: session.tryOns,
          purchases: session.purchases,
        })),
        pagination: {
          page,
          limit,
          totalCount,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
        statistics: {
          totalSessions: sessionStats._count.id,
          totalPageViews: sessionStats._sum.pageViews || 0,
          totalTryOns: sessionStats._sum.tryOns || 0,
          totalPurchases: sessionStats._sum.purchases || 0,
          totalDuration: sessionStats._sum.duration || 0,
          avgDuration: Math.round(sessionStats._avg.duration || 0),
        }
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'GET_CUSTOMER_SESSIONS',
      description: `Customer sessions retrieved for subscription: ${subscription.id}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/customer-sessions',
      method: 'GET',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error retrieving customer sessions:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'GET_CUSTOMER_SESSIONS_FAILED',
      description: `Failed to retrieve customer sessions: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customer-sessions',
      method: 'GET',
    });
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}

// POST - Create new customer session
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters for authentication
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    // Parse and validate request body
    const body = await request.json();
    const validatedData = createSessionSchema.parse(body);

    // Check if customer exists and belongs to this subscription
    const customer = await db.customer.findFirst({
      where: {
        id: validatedData.customerId,
        subscriptionId: subscription.id,
      },
    });

    if (!customer) {
      return createCorsResponse(
        { 
          success: false, 
          error: 'Customer not found' 
        }, 
        { status: 404 }
      );
    }

    // Create session
    const session = await db.customerSession.create({
      data: {
        customerId: validatedData.customerId,
        startTime: validatedData.startTime ? new Date(validatedData.startTime) : new Date(),
        pageViews: validatedData.pageViews,
        tryOns: validatedData.tryOns,
        purchases: validatedData.purchases,
      },
    });

    // Update customer's last active time
    await db.customer.update({
      where: { id: validatedData.customerId },
      data: { lastActive: new Date() },
    });

    const responseData = {
      success: true,
      message: 'Customer session created successfully',
      data: {
        session: {
          id: session.id,
          customerId: session.customerId,
          startTime: session.startTime,
          endTime: session.endTime,
          duration: session.duration,
          pageViews: session.pageViews,
          tryOns: session.tryOns,
          purchases: session.purchases,
        }
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'CREATE_CUSTOMER_SESSION',
      description: `Customer session created for customer: ${customer.name} (${customer.email})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '201',
      endpoint: '/api/customer-sessions',
      method: 'POST',
    });

    return createCorsResponse(responseData, { status: 201 });

  } catch (error) {
    console.error('Error creating customer session:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'CREATE_CUSTOMER_SESSION_FAILED',
      description: `Failed to create customer session: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customer-sessions',
      method: 'POST',
    });
    
    if (error instanceof z.ZodError) {
      return createCorsErrorResponse('Validation error: ' + JSON.stringify(error.errors), 400);
    }
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}

// PUT - Update customer session (end session)
export async function PUT(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters for authentication
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    // Parse and validate request body
    const body = await request.json();
    const validatedData = updateSessionSchema.parse(body);

    // Check if session exists and belongs to this subscription
    const existingSession = await db.customerSession.findFirst({
      where: {
        id: validatedData.sessionId,
        customer: {
          subscriptionId: subscription.id,
        },
      },
      include: {
        customer: true,
      },
    });

    if (!existingSession) {
      return createCorsResponse(
        { 
          success: false, 
          error: 'Session not found' 
        }, 
        { status: 404 }
      );
    }

    // Calculate duration if endTime is provided
    let duration = existingSession.duration;
    if (validatedData.endTime) {
      const endTime = new Date(validatedData.endTime);
      const startTime = existingSession.startTime;
      duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000); // in seconds
    }

    // Update session
    const session = await db.customerSession.update({
      where: { id: validatedData.sessionId },
      data: {
        endTime: validatedData.endTime ? new Date(validatedData.endTime) : undefined,
        duration: duration,
        pageViews: validatedData.pageViews,
        tryOns: validatedData.tryOns,
        purchases: validatedData.purchases,
      },
    });

    // Update customer statistics if session is ended
    if (validatedData.endTime) {
      const customer = existingSession.customer;
      
      // Calculate new averages
      const allSessions = await db.customerSession.findMany({
        where: { customerId: customer.id },
        select: { duration: true },
      });

      const totalDuration = allSessions.reduce((sum, s) => sum + (s.duration || 0), 0);
      const avgSessionDuration = allSessions.length > 0 ? Math.round(totalDuration / allSessions.length) : 0;

      // Update customer with new averages
      await db.customer.update({
        where: { id: customer.id },
        data: {
          totalSessions: allSessions.length,
          avgSessionDuration: avgSessionDuration,
          totalTryOns: customer.totalTryOns + (validatedData.tryOns || 0),
          totalPurchases: customer.totalPurchases + (validatedData.purchases || 0),
          lastActive: new Date(),
        },
      });
    }

    const responseData = {
      success: true,
      message: 'Customer session updated successfully',
      data: {
        session: {
          id: session.id,
          customerId: session.customerId,
          startTime: session.startTime,
          endTime: session.endTime,
          duration: session.duration,
          pageViews: session.pageViews,
          tryOns: session.tryOns,
          purchases: session.purchases,
        }
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'UPDATE_CUSTOMER_SESSION',
      description: `Customer session updated: ${session.id}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/customer-sessions',
      method: 'PUT',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error updating customer session:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'UPDATE_CUSTOMER_SESSION_FAILED',
      description: `Failed to update customer session: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customer-sessions',
      method: 'PUT',
    });
    
    if (error instanceof z.ZodError) {
      return createCorsErrorResponse('Validation error: ' + JSON.stringify(error.errors), 400);
    }
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}
