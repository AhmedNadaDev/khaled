import type { NextRequest } from 'next/server';
import { db } from '@/server/db';
import { logApiCall, getClientInfo, calculateResponseTime } from '@/lib/api-logger';
import { createCorsResponse, createCorsErrorResponse, handleCorsPreflight } from '@/lib/cors';

// Handle CORS preflight requests
export async function OPTIONS(_request: NextRequest) {
  return handleCorsPreflight();
}

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);

  try {
    const { searchParams } = new URL(request.url);
    const brandId = searchParams.get('brandId');
    const apiKey = searchParams.get('apiKey');

    // Get authentication from Authorization header if not in query params
    let finalApiKey = apiKey;
    let finalBrandId = brandId;

    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      try {
        // Try to parse as JSON first
        const credentials = JSON.parse(token);
        finalApiKey = credentials.apiKey ?? credentials.api_key;
        finalBrandId = credentials.brandId ?? credentials.brand_id;
      } catch {
        // If not JSON, use token as API key
        finalApiKey = token;
      }
    }

    // Validate authentication
    let subscription;
    let brand;

    if (finalBrandId) {
      // Brand ID authentication
      brand = await db.brand.findUnique({
        where: { id: finalBrandId },
        include: { user: true }
      });

      if (!brand) {
        return createCorsErrorResponse('Brand not found', 404);
      }

      subscription = await db.subscription.findFirst({
        where: {
          userId: brand.userId,
          status: "ACTIVE",
        }
      });

      if (!subscription) {
        return createCorsErrorResponse('No active subscription for this brand', 404);
      }
    } else if (finalApiKey) {
      // API key authentication
      const apiKeyRecord = await db.apiKey.findFirst({
        where: {
          key: finalApiKey,
        },
        include: {
          subscription: {
            include: {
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
        return createCorsErrorResponse('Invalid API key', 401);
      }

      if (apiKeyRecord.subscription.status !== "ACTIVE") {
        return createCorsErrorResponse('Subscription is not active', 403);
      }

      subscription = apiKeyRecord.subscription;
      brand = subscription.user.brand;
    } else {
      return createCorsErrorResponse('Either brandId or apiKey parameter is required', 400);
    }

    // Get feature groups that are part of this subscription
    const featureGroups = await db.featureGroup.findMany({
      where: {
        isAvailable: true,
        // Only get feature groups that have featureUsage records for this subscription
        FeatureUsage: {
          some: {
            subscriptionId: subscription.id
          }
        }
      },
      include: {
        categories: {
          where: { isAvailable: true },
          include: {
            features: {
              where: { isAvailable: true },
              include: {
                subFeatures: {
                  where: { isAvailable: true },
                  include: {
                    options: {
                      where: { isAvailable: true },
                      include: {
                        variants: {
                          where: { isAvailable: true }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        plans: {
          where: { planId: subscription.planId },
          include: { plan: true }
        }
      }
    });

    // Usage data removed - only returning basic feature information

    const featuresData = featureGroups.map((group) => {
      return {
        name: group.name,
        key: group.key,
        description: group.description,
        categories: group.categories.map((category) => {
          return {
            name: category.name,
            key: category.key,
            description: category.description,
            features: category.features.map((feature) => {
              return {
                name: feature.name,
                key: feature.key,
                description: feature.description,
                subFeatures: feature.subFeatures.map((subFeature) => {
                  return {
                    name: subFeature.name,
                    key: subFeature.key,
                    description: subFeature.description ?? '',
                    options: subFeature.options?.map((option) => {
                      return {
                        name: option.name,
                        key: option.key,
                        description: option.description,
                        variants: option.variants?.map((variant) => {
                          return {
                            name: variant.name,
                            key: variant.key,
                            description: variant.description,
                          };
                        }) ?? [],
                      };
                    }) ?? [],
                  };
                }),
              };
            }),
          };
        }),
      };
    });

    const responseData = {
      success: true,
      message: 'Brand features retrieved successfully',
      data: featuresData,
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: brand?.userId, // Ambil userId dari brand
      brandId: brand?.id, // Ambil brandId
      action: 'GET_BRAND_FEATURES',
      description: `Brand features retrieved successfully for brand: ${brand?.name ?? 'Unknown'} (User: ${brand?.user?.name ?? 'Unknown'})`,
      ipAddress: request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/brand-features',
      method: 'GET',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error getting brand features:', error);

    // Log failed API call
    await logApiCall({
      action: 'GET_BRAND_FEATURES_FAILED',
      description: `Failed to retrieve brand features: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/brand-features',
      method: 'GET',
    });
    
    return createCorsErrorResponse(
      'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
      500
    );
  }
}