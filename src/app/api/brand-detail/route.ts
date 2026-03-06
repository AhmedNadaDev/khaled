import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';
import { logApiCall, getClientInfo, calculateResponseTime } from '@/lib/api-logger';
import { createCorsResponse, createCorsErrorResponse, handleCorsPreflight } from '@/lib/cors';

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight();
}

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get base URL from request
    const protocol = request.headers.get('x-forwarded-proto') || 'http';
    const host = request.headers.get('host') || 'localhost:3000';
    const baseUrl = `${protocol}://${host}`;

    // Get query parameters
    const { searchParams } = new URL(request.url);
    const brandId = searchParams.get('brandId');
    const apiKey = searchParams.get('apiKey');

    // Get API key from headers (alternative method)
    const authHeader = request.headers.get('authorization');
    let headerApiKey = null;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      headerApiKey = token;
    }

    // Use header value if query parameter is not provided
    const finalApiKey = apiKey || headerApiKey;

    let brand;
    let subscription;

    // Authentication method 1: Using brandId
    if (brandId) {
      // Find brand by ID
      brand = await db.brand.findUnique({
        where: { id: brandId },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              createdAt: true
            }
          }
        }
      });

      if (!brand) {
        return createCorsErrorResponse('Brand not found', 404);
      }

      // Find user's active subscription
      subscription = await db.subscription.findFirst({
        where: {
          userId: brand.userId,
          status: "ACTIVE",
        },
        include: {
          plan: true,
          apiKey: {
            select: {
              key: true,
              secret: true,
              createdAt: true
            }
          }
        }
      });

      if (!subscription) {
        return createCorsErrorResponse('No active subscription found for this brand', 404);
      }
    }
    // Authentication method 2: Using API Key only
    else if (finalApiKey) {
      // Find subscription by API key only
      const apiKeyRecord = await db.apiKey.findFirst({
        where: {
          key: finalApiKey,
        },
        include: {
          subscription: {
            include: {
              plan: true,
              user: {
                include: {
                  brand: {
                    include: {
                      user: {
                        select: {
                          id: true,
                          name: true,
                          email: true,
                          createdAt: true
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      });

      if (!apiKeyRecord) {
        return createCorsErrorResponse('Invalid API key', 401);
      }

      subscription = apiKeyRecord.subscription;
      
      // Check if subscription is active
      if (subscription.status !== 'ACTIVE') {
        return createCorsErrorResponse('Subscription is not active', 403);
      }

      // Get brand from user
      brand = subscription.user.brand;
      
      if (!brand) {
        return createCorsErrorResponse('No brand found for this subscription', 404);
      }
    }
    // No authentication method provided
    else {
      return createCorsErrorResponse('Either brandId or apiKey parameter is required', 400);
    }

    // Feature groups and usage data removed as requested

    const responseData = {
      success: true,
      message: 'Brand details retrieved successfully',
      data: {
        brand: {
          id: brand.id,
          name: brand.name,
          slug: brand.slug,
          description: brand.description,
          logo: brand.logo ? `${baseUrl}${brand.logo}` : null,
          website: brand.website,
          brandColor: brand.brandColor,
          isActive: brand.isActive
        },
        subscription: {
          id: subscription.id,
          status: subscription.status,
          startDate: subscription.startDate,
          endDate: subscription.endDate,
          plan: {
            id: subscription.plan.id,
            name: subscription.plan.name,
            description: subscription.plan.description,
            price: subscription.plan.price,
            packageType: subscription.plan.packageType,
            duration: subscription.plan.duration,
            durationType: subscription.plan.durationType
          }
        }
      },
      summary: {
        subscriptionDaysRemaining: Math.ceil((new Date(subscription.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: brand.userId, // Ambil userId dari brand
      brandId: brand.id, // Ambil brandId
      action: 'GET_BRAND_DETAILS',
      description: `Brand details retrieved for brand: ${brand.name} (User: ${brand.user.name})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/brand-detail',
      method: 'GET',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error retrieving brand detail:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'GET_BRAND_DETAILS_FAILED',
      description: `Failed to retrieve brand details: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/brand-detail',
      method: 'GET',
    });
    
    return createCorsErrorResponse(
      'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
      500
    );
  }
}
