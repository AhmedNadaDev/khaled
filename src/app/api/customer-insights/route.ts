import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';
import { logApiCall, getClientInfo, calculateResponseTime } from '@/lib/api-logger';
import { createCorsResponse, createCorsErrorResponse, handleCorsPreflight } from '@/lib/cors';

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

// GET - Retrieve customer insights and analytics
// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight();
}

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');
    const period = searchParams.get('period') || '30'; // days
    const segment = searchParams.get('segment');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    const periodDays = parseInt(period);
    const startDate = new Date(Date.now() - periodDays * 24 * 60 * 60 * 1000);

    // Build where clause for filtering
    const whereClause: any = {
      subscriptionId: subscription.id,
    };

    if (segment) {
      whereClause.segment = segment;
    }

    // Get all customers for this subscription
    const customers = await db.customer.findMany({
      where: whereClause,
      include: {
        sessions: {
          where: {
            startTime: {
              gte: startDate,
            },
          },
        },
      },
    });

    // Calculate overall statistics
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => 
      c.lastActive >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Active in last 7 days
    ).length;

    // Calculate average session duration
    const totalSessionDuration = customers.reduce((sum, customer) => sum + customer.avgSessionDuration, 0);
    const avgSessionDuration = totalCustomers > 0 ? totalSessionDuration / totalCustomers : 0;

    // Calculate return rate (customers with multiple sessions)
    const customersWithMultipleSessions = customers.filter(c => c.totalSessions > 1).length;
    const returnRate = totalCustomers > 0 ? (customersWithMultipleSessions / totalCustomers) * 100 : 0;

    // Calculate total metrics
    const totalSessions = customers.reduce((sum, c) => sum + c.totalSessions, 0);
    const totalTryOns = customers.reduce((sum, c) => sum + c.totalTryOns, 0);
    const totalPurchases = customers.reduce((sum, c) => sum + c.totalPurchases, 0);
    const avgConversionRate = customers.reduce((sum, c) => sum + c.conversionRate, 0) / totalCustomers;

    // Gender distribution
    const genderDistribution = customers.reduce((acc, customer) => {
      acc[customer.gender] = (acc[customer.gender] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Age distribution
    const ageRanges = {
      '18-25': 0,
      '26-35': 0,
      '36-45': 0,
      '46+': 0
    };

    customers.forEach(customer => {
      if (customer.age >= 18 && customer.age <= 25) ageRanges['18-25']++;
      else if (customer.age >= 26 && customer.age <= 35) ageRanges['26-35']++;
      else if (customer.age >= 36 && customer.age <= 45) ageRanges['36-45']++;
      else ageRanges['46+']++;
    });

    // Location distribution (top 10)
    const locationData = customers.reduce((acc, customer) => {
      const city = customer.location.split(',')[0].trim();
      acc[city] = (acc[city] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topLocations = Object.entries(locationData)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
      .map(([city, count]) => ({ city, count }));

    // Segment distribution
    const segmentDistribution = customers.reduce((acc, customer) => {
      acc[customer.segment] = (acc[customer.segment] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Session analytics for the period
    const allSessions = customers.flatMap(c => c.sessions);
    const totalSessionsInPeriod = allSessions.length;
    const totalPageViews = allSessions.reduce((sum, s) => sum + s.pageViews, 0);
    const totalTryOnsInPeriod = allSessions.reduce((sum, s) => sum + s.tryOns, 0);
    const totalPurchasesInPeriod = allSessions.reduce((sum, s) => sum + s.purchases, 0);
    const avgSessionDurationInPeriod = allSessions.length > 0 
      ? allSessions.reduce((sum, s) => sum + (s.duration || 0), 0) / allSessions.length 
      : 0;

    // Conversion funnel
    const conversionFunnel = {
      totalSessions: totalSessionsInPeriod,
      totalPageViews: totalPageViews,
      totalTryOns: totalTryOnsInPeriod,
      totalPurchases: totalPurchasesInPeriod,
      tryOnRate: totalSessionsInPeriod > 0 ? (totalTryOnsInPeriod / totalSessionsInPeriod) * 100 : 0,
      purchaseRate: totalSessionsInPeriod > 0 ? (totalPurchasesInPeriod / totalSessionsInPeriod) * 100 : 0,
      conversionRate: totalTryOnsInPeriod > 0 ? (totalPurchasesInPeriod / totalTryOnsInPeriod) * 100 : 0,
    };

    // Top performing customers
    const topCustomers = customers
      .sort((a, b) => b.totalPurchases - a.totalPurchases)
      .slice(0, 10)
      .map(customer => ({
        id: customer.id,
        name: customer.name,
        email: customer.email,
        totalSessions: customer.totalSessions,
        totalPurchases: customer.totalPurchases,
        conversionRate: customer.conversionRate,
        segment: customer.segment,
      }));

    const responseData = {
      success: true,
      message: 'Customer insights retrieved successfully',
      data: {
        overview: {
          totalCustomers,
          activeCustomers,
          avgSessionDuration: Math.round(avgSessionDuration),
          returnRate: Math.round(returnRate * 10) / 10,
          totalSessions,
          totalTryOns,
          totalPurchases,
          avgConversionRate: Math.round(avgConversionRate * 10) / 10,
        },
        demographics: {
          genderDistribution: Object.entries(genderDistribution).map(([gender, count]) => ({
            gender,
            count,
            percentage: Math.round((count / totalCustomers) * 100 * 10) / 10,
          })),
          ageDistribution: Object.entries(ageRanges).map(([range, count]) => ({
            range,
            count,
            percentage: Math.round((count / totalCustomers) * 100 * 10) / 10,
          })),
          topLocations,
          segmentDistribution: Object.entries(segmentDistribution).map(([segment, count]) => ({
            segment,
            count,
            percentage: Math.round((count / totalCustomers) * 100 * 10) / 10,
          })),
        },
        sessionAnalytics: {
          period: `${period} days`,
          totalSessions: totalSessionsInPeriod,
          avgSessionDuration: Math.round(avgSessionDurationInPeriod),
          totalPageViews,
          totalTryOns: totalTryOnsInPeriod,
          totalPurchases: totalPurchasesInPeriod,
        },
        conversionFunnel,
        topCustomers,
        filters: {
          period: periodDays,
          segment: segment || 'all',
        },
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'GET_CUSTOMER_INSIGHTS',
      description: `Customer insights retrieved for subscription: ${subscription.id}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/customer-insights',
      method: 'GET',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error retrieving customer insights:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'GET_CUSTOMER_INSIGHTS_FAILED',
      description: `Failed to retrieve customer insights: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customer-insights',
      method: 'GET',
    });
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}
