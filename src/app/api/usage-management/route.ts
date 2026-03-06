import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';
import { logApiCall, getClientInfo, calculateResponseTime } from '@/lib/api-logger';
import { createCorsResponse, createCorsErrorResponse, handleCorsPreflight } from '@/lib/cors';

// Helper function to validate API key and get subscription
async function validateApiKey(apiKey: string) {
  const apiKeyRecord = await db.apiKey.findFirst({
    where: {
      key: apiKey,
    },
    include: {
      subscription: true
    }
  });

  if (!apiKeyRecord) {
    return null;
  }

  if (apiKeyRecord.subscription.status !== "ACTIVE") {
    return null;
  }

  return apiKeyRecord.subscription;
}

// GET - Get current usage for all types
// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight();
}

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');
    const featureGroupKey = searchParams.get('featureGroupKey');
    const featureKey = searchParams.get('featureKey');

    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    const subscription = await validateApiKey(apiKey);
    if (!subscription) {
      return createCorsErrorResponse('Invalid API key or inactive subscription', 401);
    }

    // Get comprehensive usage data
    const usageData: any = {};

    if (featureGroupKey) {
      // Get specific feature group usage
      const featureUsage = await db.featureUsage.findFirst({
        where: {
          subscriptionId: subscription.id,
          featureGroupKey: featureGroupKey
        },
        include: {
          group: true
        }
      });

      // Feature group data removed to avoid duplication - same data is available in features object

      // Get all features for this feature group (not just those with usage records)
      const featureGroup = await db.featureGroup.findFirst({
        where: {
          key: featureGroupKey,
          isAvailable: true
        },
        include: {
          categories: {
            where: { isAvailable: true },
            include: {
              features: {
                where: { 
                  isAvailable: true,
                  ...(featureKey && { key: featureKey })
                }
              }
            }
          }
        }
      });

      if (featureGroup) {
        // Get existing usage records for this feature group
        const userFeatureUsages = await db.userFeatureUsage.findMany({
          where: {
            subscriptionId: subscription.id,
            feature: {
              category: {
                group: {
                  key: featureGroupKey
                }
              },
              ...(featureKey && { key: featureKey })
            }
          }
        });

        // Create map for quick lookup
        const userFeatureUsagesMap = userFeatureUsages.reduce((acc, usage) => {
          acc[usage.featureKey] = usage;
          return acc;
        }, {} as Record<string, any>);

        // Map all features with usage data (or default values if no usage record exists)
        usageData.featureGroup = {
          id: featureGroup.id,
          key: featureGroup.key,
          name: featureGroup.name,
          description: featureGroup.description,
          categories: featureGroup.categories
            .filter(category => category.features.length > 0) // Only include categories that have features
            .map(category => ({
              id: category.id,
              key: category.key,
              name: category.name,
              description: category.description,
              features: category.features.map(feature => {
                const userFeatureUsage = userFeatureUsagesMap[feature.key];
                
                return {
                  id: feature.id,
                  key: feature.key,
                  name: feature.name,
                  // Token usage
                  currentTokenUsage: userFeatureUsage?.usageCount ?? 0,
                  maxTokenUsage: userFeatureUsage?.limit ?? null,
                  isTokenUnlimited: userFeatureUsage?.isUnlimited ?? true,
                  isTokenEnabled: userFeatureUsage?.isEnabled ?? true,
                  // Tryon usage
                  currentTryons: userFeatureUsage?.currentTryons ?? 0,
                  maxTryons: userFeatureUsage?.maxTryons ?? feature.maxTryons ?? null,
                  isTryonUnlimited: (userFeatureUsage?.maxTryons ?? feature.maxTryons) === null,
                  // SKU usage
                  currentSKUs: userFeatureUsage?.currentSKUs ?? 0,
                  maxSKUs: userFeatureUsage?.maxSKUs ?? feature.maxSKUs ?? null,
                  isSKUUnlimited: (userFeatureUsage?.maxSKUs ?? feature.maxSKUs) === null,
                  // Simulation usage
                  currentSimulations: userFeatureUsage?.currentSimulations ?? 0,
                  maxSimulations: userFeatureUsage?.maxSimulations ?? feature.maxSimulations ?? null,
                  isSimulationUnlimited: (userFeatureUsage?.maxSimulations ?? feature.maxSimulations) === null,
                  // Unique User usage
                  currentUniqueUsers: userFeatureUsage?.currentUniqueUsers ?? 0,
                  maxUniqueUsers: userFeatureUsage?.maxUniqueUsers ?? feature.maxUniqueUsers ?? null,
                  isUniqueUserUnlimited: (userFeatureUsage?.maxUniqueUsers ?? feature.maxUniqueUsers) === null
                };
              })
            }))
        };

        // Check if there are any features available
        const totalFeatures = featureGroup.categories.reduce((sum, category) => sum + category.features.length, 0);
        if (totalFeatures === 0) {
          return createCorsResponse(
            { 
              success: false, 
              error: `No features available for '${featureGroupKey}'`,
              message: `Your subscription does not include any features from the '${featureGroupKey}' group. Please contact support if you believe this is an error.`,
              data: {
                featureGroup: {
                  id: featureGroup.id,
                  key: featureGroup.key,
                  name: featureGroup.name,
                  description: featureGroup.description
                }
              }
            }, 
            { status: 403 }
          );
        }
      } else {
        return createCorsResponse(
          { 
            success: false, 
            error: `Feature group '${featureGroupKey}' not available`,
            message: `Your subscription does not include access to the '${featureGroupKey}' feature group. Please check your subscription plan or contact support.`
          }, 
          { status: 403 }
        );
      }
    } else {
      // Get all feature groups usage with complete data
      const featureUsages = await db.featureUsage.findMany({
        where: {
          subscriptionId: subscription.id
        },
        include: {
          group: true
        }
      });

      if (featureUsages.length === 0) {
        return createCorsResponse(
          { 
            success: false, 
            error: 'No feature groups available',
            message: 'Your subscription does not currently have access to any feature groups. This might be due to an inactive subscription or plan configuration. Please contact support for assistance.',
            subscriptionId: subscription.id
          }, 
          { status: 403 }
        );
      }

      // Get all feature groups that are available for this subscription plan
      const allFeatureGroups = await db.featureGroup.findMany({
        where: {
          isAvailable: true,
          plans: {
            some: { planId: subscription.planId }
          }
        },
        include: {
          categories: {
            where: { isAvailable: true },
            include: {
              features: {
                where: { isAvailable: true }
              }
            }
          }
        }
      });

      if (allFeatureGroups.length === 0) {
        return createCorsResponse(
          { 
            success: false, 
            error: 'No feature groups available for your plan',
            message: 'Your current subscription plan does not include access to any feature groups. Please upgrade your plan or contact support for assistance.',
            planId: subscription.planId
          }, 
          { status: 403 }
        );
      }

      // Get all existing usage records
      const allUserFeatureUsages = await db.userFeatureUsage.findMany({
        where: {
          subscriptionId: subscription.id
        }
      });

      // Create map for quick lookup
      const allUserFeatureUsagesMap = allUserFeatureUsages.reduce((acc, usage) => {
        acc[usage.featureKey] = usage;
        return acc;
      }, {} as Record<string, any>);

      // Group features by feature group
      const featuresByGroup: any = {};
      allFeatureGroups.forEach(group => {
        // Find if there's a featureUsage record for this group
        const groupUsage = featureUsages.find(usage => usage.featureGroupKey === group.key);
        
        featuresByGroup[group.key] = {
          id: group.id,
          key: group.key,
          name: group.name,
          description: group.description,
          currentUsage: groupUsage?.usageCount || 0,
          requestLimit: groupUsage?.limit || null,
          limit: groupUsage?.limit || null,
          isUnlimited: !groupUsage?.limit || groupUsage.limit === null,
          isEnabled: groupUsage?.isEnabled ?? true,
          createdAt: group.createdAt,
          currentSKUs: subscription.currentSKUs || 0,
          maxSKUs: (!groupUsage?.limit || groupUsage.limit === null) ? null : (subscription.maxSKUs || null),
          currentTryons: subscription.currentTryons || 0,
          maxTryons: (!groupUsage?.limit || groupUsage.limit === null) ? null : (subscription.maxTryons || null),
          currentAnalysis: subscription.currentAnalysis || 0,
          maxAnalysis: (!groupUsage?.limit || groupUsage.limit === null) ? null : (subscription.maxAnalysis || null),
          currentSimulations: subscription.currentSimulations || 0,
          maxSimulations: (!groupUsage?.limit || groupUsage.limit === null) ? null : (subscription.maxSimulations || null),
          currentUniqueUsers: subscription.currentUniqueUsers || 0,
          maxUniqueUsers: (!groupUsage?.limit || groupUsage.limit === null) ? null : (subscription.maxUniqueUsers || null),
          lastResetDate: subscription.lastResetDate,
          nextResetDate: subscription.nextResetDate,
          lastUniqueUsersReset: subscription.lastUniqueUsersReset,
          isTrial: subscription.status === "TRIAL",
          trialEndDate: subscription.trialEndDate,
          categories: group.categories.map(category => ({
            id: category.id,
            key: category.key,
            name: category.name,
            description: category.description,
            features: category.features.map(feature => {
              const userFeatureUsage = allUserFeatureUsagesMap[feature.key];
              
              return {
                id: feature.id,
                key: feature.key,
                name: feature.name,
                // Token usage
                currentTokenUsage: userFeatureUsage?.usageCount ?? 0,
                maxTokenUsage: userFeatureUsage?.limit ?? null,
                isTokenUnlimited: userFeatureUsage?.isUnlimited ?? true,
                isTokenEnabled: userFeatureUsage?.isEnabled ?? true,
                // Tryon usage
                currentTryons: userFeatureUsage?.currentTryons ?? 0,
                maxTryons: userFeatureUsage?.maxTryons ?? feature.maxTryons ?? null,
                isTryonUnlimited: (userFeatureUsage?.maxTryons ?? feature.maxTryons) === null,
                // SKU usage
                currentSKUs: userFeatureUsage?.currentSKUs ?? 0,
                maxSKUs: userFeatureUsage?.maxSKUs ?? feature.maxSKUs ?? null,
                isSKUUnlimited: (userFeatureUsage?.maxSKUs ?? feature.maxSKUs) === null,
                // Simulation usage
                currentSimulations: userFeatureUsage?.currentSimulations ?? 0,
                maxSimulations: userFeatureUsage?.maxSimulations ?? feature.maxSimulations ?? null,
                isSimulationUnlimited: (userFeatureUsage?.maxSimulations ?? feature.maxSimulations) === null,
                // Unique User usage
                currentUniqueUsers: userFeatureUsage?.currentUniqueUsers ?? 0,
                maxUniqueUsers: userFeatureUsage?.maxUniqueUsers ?? feature.maxUniqueUsers ?? null,
                isUniqueUserUnlimited: (userFeatureUsage?.maxUniqueUsers ?? feature.maxUniqueUsers) === null
              };
            })
          }))
        };
      });

      usageData.allFeatureGroups = featuresByGroup;
    }

    const responseData = {
      success: true,
      message: 'Usage data retrieved successfully',
      data: usageData,
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId, // Ambil userId dari subscription
      brandId: subscription.user?.brand?.id, // Ambil brandId dari user
      action: 'GET_USAGE_DATA',
      description: `Usage data retrieved successfully for subscription: ${subscription.id} (User: ${subscription.user?.name || 'Unknown'})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/usage-management',
      method: 'GET',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error getting usage data:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'GET_USAGE_DATA_FAILED',
      description: `Failed to retrieve usage data: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/usage-management',
      method: 'GET',
    });
    
    return createCorsErrorResponse(
      'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
      500
    );
  }
}

// POST - Increment usage
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  // Declare variables at function scope so they're available in catch block
  let customerData = null;
  let deviceType = null;
  const subscription = null;
  let featureGroupKey = null;
  let featureKey = null;
  
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    const subscription = await validateApiKey(apiKey);
    if (!subscription) {
      return createCorsErrorResponse('Invalid API key or inactive subscription', 401);
    }

    const body = await request.json();
    const { 
      type, 
      featureGroupKey: featureGroupKeyParam, 
      featureKey: featureKeyParam, 
      skuId,
      userId,
      customerId,
      deviceType: deviceTypeParam
    } = body;
    
    // Set values from request parameters
    deviceType = deviceTypeParam;
    featureGroupKey = featureGroupKeyParam;
    featureKey = featureKeyParam;
    
    // Fixed amount to 1 - cannot increment more than 1
    const amount = 1;
    
    // Get customer data if customerId is provided
    if (customerId) {
      try {
        customerData = await db.customer.findUnique({
          where: { id: customerId },
          select: {
            id: true,
            name: true,
            location: true
          }
        });
        
        if (!customerData) {
          console.log(`⚠️ Customer with ID '${customerId}' not found, proceeding without customer data`);
        } else {
          console.log(`✅ Customer data retrieved: ${customerData.name} from ${customerData.location}`);
        }
      } catch (customerError) {
        console.error('❌ Error retrieving customer data:', customerError);
        // Don't fail the request if customer data retrieval fails
      }
    }

    if (!type || !featureGroupKey) {
      return createCorsErrorResponse('Type and featureGroupKey are required', 400);
    }

    // Validate that the subscription has access to this feature group
    const featureUsage = await db.featureUsage.findFirst({
      where: {
        subscriptionId: subscription.id,
        featureGroupKey: featureGroupKey
      }
    });

    if (!featureUsage) {
      return createCorsResponse(
        { 
          success: false, 
          error: `Feature group '${featureGroupKey}' not available`,
          message: `Your subscription does not include access to the '${featureGroupKey}' feature group. Please check your subscription plan or contact support.`
        }, 
        { status: 403 }
      );
    }

    // If featureKey is provided, validate that the feature exists and is accessible
    let userFeatureUsage = null;
    if (featureKey) {
      userFeatureUsage = await db.userFeatureUsage.findFirst({
        where: {
          subscriptionId: subscription.id,
          feature: {
            key: featureKey,
            category: {
              group: {
                key: featureGroupKey
              }
            }
          }
        }
      });

      if (!userFeatureUsage) {
        return createCorsResponse(
          { 
            success: false, 
            error: `Feature '${featureKey}' not available in group '${featureGroupKey}'`,
            message: `Your subscription does not include access to the feature '${featureKey}' in the '${featureGroupKey}' group. Please check your subscription plan or contact support.`
          }, 
          { status: 403 }
        );
      }
    }

    let result;

    switch (type) {
      case 'token':
        // Check if incrementing would exceed the limit
        if (featureUsage.limit && !featureUsage.isUnlimited) {
          const newUsage = featureUsage.usageCount + amount;
          if (newUsage > featureUsage.limit) {
            return createCorsResponse(
              { 
                success: false, 
                error: 'Usage limit exceeded',
                message: `Cannot increment token usage. Current: ${featureUsage.usageCount}, Limit: ${featureUsage.limit}, Requested: ${amount}. Would exceed limit by ${newUsage - featureUsage.limit}.`
              }, 
              { status: 400 }
            );
          }
        }
        
        // Increment general usage
        result = await db.featureUsage.updateMany({
          where: {
            subscriptionId: subscription.id,
            featureGroupKey: featureGroupKey
          },
          data: {
            usageCount: {
              increment: amount
            }
          }
        });
        break;

      case 'tryon':
        if (featureKey) {
          // Check if incrementing would exceed the feature limit
          if (userFeatureUsage?.maxTryons && !userFeatureUsage.isTryonUnlimited) {
            const newUsage = userFeatureUsage.currentTryons + amount;
            if (newUsage > userFeatureUsage.maxTryons) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'Tryon usage limit exceeded',
                  message: `Cannot increment tryon usage for feature '${featureKey}'. Current: ${userFeatureUsage.currentTryons}, Limit: ${userFeatureUsage.maxTryons}, Requested: ${amount}. Would exceed limit by ${newUsage - userFeatureUsage.maxTryons}.`
                }, 
                { status: 400 }
              );
            }
          }
          
          // Increment feature tryon usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentTryons: {
                increment: amount
              }
            }
          });
        } else {
          // Check if incrementing would exceed the subscription limit
          if (subscription.maxTryons) {
            const newUsage = subscription.currentTryons + amount;
            if (newUsage > subscription.maxTryons) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'Tryon usage limit exceeded',
                  message: `Cannot increment tryon usage. Current: ${subscription.currentTryons}, Limit: ${subscription.maxTryons}, Requested: ${amount}. Would exceed limit by ${newUsage - subscription.maxTryons}.`
                }, 
                { status: 400 }
              );
            }
          }
          
          // Increment group tryon usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentTryons: {
                increment: amount
              }
            }
          });
        }
        break;

      case 'sku':
        if (featureKey) {
          // Check if incrementing would exceed the feature limit
          if (userFeatureUsage?.maxSKUs && !userFeatureUsage.isSKUUnlimited) {
            const newUsage = userFeatureUsage.currentSKUs + amount;
            if (newUsage > userFeatureUsage.maxSKUs) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'SKU usage limit exceeded',
                  message: `Cannot increment SKU usage for feature '${featureKey}'. Current: ${userFeatureUsage.currentSKUs}, Limit: ${userFeatureUsage.maxSKUs}, Requested: ${amount}. Would exceed limit by ${newUsage - userFeatureUsage.maxSKUs}.`
                }, 
                { status: 400 }
              );
            }
          }
          
          // Increment feature SKU usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentSKUs: {
                increment: amount
              }
            }
          });
        } else {
          // Check if incrementing would exceed the subscription limit
          if (subscription.maxSKUs) {
            const newUsage = subscription.currentSKUs + amount;
            if (newUsage > subscription.maxSKUs) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'SKU usage limit exceeded',
                  message: `Cannot increment SKU usage. Current: ${subscription.currentSKUs}, Limit: ${subscription.maxSKUs}, Requested: ${amount}. Would exceed limit by ${newUsage - subscription.maxSKUs}.`
                }, 
                { status: 400 }
              );
            }
          }
          
          // Increment group SKU usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentSKUs: {
                increment: amount
              }
            }
          });
        }
        break;

      case 'simulation':
        if (featureKey) {
          // Check if incrementing would exceed the feature limit
          if (userFeatureUsage?.maxSimulations && !userFeatureUsage.isSimulationUnlimited) {
            const newUsage = userFeatureUsage.currentSimulations + amount;
            if (newUsage > userFeatureUsage.maxSimulations) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'Simulation usage limit exceeded',
                  message: `Cannot increment simulation usage for feature '${featureKey}'. Current: ${userFeatureUsage.currentSimulations}, Limit: ${userFeatureUsage.maxSimulations}, Requested: ${amount}. Would exceed limit by ${newUsage - userFeatureUsage.maxSimulations}.`
                }, 
                { status: 400 }
              );
            }
          }
          
          // Increment feature simulation usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentSimulations: {
                increment: amount
              }
            }
          });
        } else {
          // Check if incrementing would exceed the subscription limit
          if (subscription.maxSimulations) {
            const newUsage = subscription.currentSimulations + amount;
            if (newUsage > subscription.maxSimulations) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'Simulation usage limit exceeded',
                  message: `Cannot increment simulation usage. Current: ${subscription.currentSimulations}, Limit: ${subscription.maxSimulations}, Requested: ${amount}. Would exceed limit by ${newUsage - subscription.maxSimulations}.`
                }, 
                { status: 400 }
              );
              }
            }
          
          // Increment group simulation usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentSimulations: {
                increment: amount
              }
            }
          });
        }
        break;

      case 'uniqueUser':
        if (featureKey) {
          // Check if incrementing would exceed the feature limit
          if (userFeatureUsage?.maxUniqueUsers && !userFeatureUsage.isUniqueUserUnlimited) {
            const newUsage = userFeatureUsage.currentUniqueUsers + amount;
            if (newUsage > userFeatureUsage.maxUniqueUsers) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'Unique user usage limit exceeded',
                  message: `Cannot increment unique user usage for feature '${featureKey}'. Current: ${userFeatureUsage.currentUniqueUsers}, Limit: ${userFeatureUsage.maxUniqueUsers}, Requested: ${amount}. Would exceed limit by ${newUsage - userFeatureUsage.maxUniqueUsers}.`
                }, 
                { status: 400 }
              );
            }
          }
          
          // Increment feature unique user usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentUniqueUsers: {
                increment: amount
              }
            }
          });
        } else {
          // Check if incrementing would exceed the subscription limit
          if (subscription.maxUniqueUsers) {
            const newUsage = subscription.currentUniqueUsers + amount;
            if (newUsage > subscription.maxUniqueUsers) {
              return createCorsResponse(
                { 
                  success: false, 
                  error: 'Unique user usage limit exceeded',
                  message: `Cannot increment unique user usage. Current: ${subscription.currentUniqueUsers}, Limit: ${subscription.maxUniqueUsers}, Requested: ${amount}. Would exceed limit by ${newUsage - subscription.maxUniqueUsers}.`
                }, 
                { status: 400 }
              );
            }
          }
          
          // Increment group unique user usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentUniqueUsers: {
                increment: amount
              }
            }
          });
        }
        break;

      default:
        return createCorsResponse(
          { 
            success: false, 
            error: 'Invalid type. Supported types: token, tryon, sku, simulation, uniqueUser' 
          }, 
          { status: 400 }
        );
    }

    // Get updated usage data for response based on type
    let currentUsage = 0;
    let limit = null;
    let isUnlimited = false;
    let isLimitReached = false;
    let usageType = type;
    
    if (type === 'token') {
      // Token usage - group level
      const updatedFeatureUsage = await db.featureUsage.findFirst({
        where: {
          subscriptionId: subscription.id,
          featureGroupKey: featureGroupKey
        }
      });
      currentUsage = updatedFeatureUsage?.usageCount || 0;
      limit = updatedFeatureUsage?.limit;
      isUnlimited = updatedFeatureUsage?.isUnlimited || false;
      isLimitReached = limit && !isUnlimited && currentUsage >= limit;
      usageType = 'token';
    } else {
      // Feature level usage (tryon, sku, simulation, uniqueUser)
      if (featureKey) {
        // Specific feature usage
        const updatedUserFeatureUsage = await db.userFeatureUsage.findFirst({
          where: {
            subscriptionId: subscription.id,
            featureKey: featureKey
          }
        });
        
        switch (type) {
          case 'tryon':
            // Ketika ada featureKey, tampilkan usage SEBELUM increment (tidak tambah 1)
            currentUsage = updatedUserFeatureUsage?.currentTryons || 0;
            limit = updatedUserFeatureUsage?.maxTryons;
            usageType = 'tryon';
            break;
        case 'sku':
            // Ketika ada featureKey, tampilkan usage SEBELUM increment (tidak tambah 1)
            currentUsage = updatedUserFeatureUsage?.currentSKUs || 0;
            limit = updatedUserFeatureUsage?.maxSKUs;
            usageType = 'sku';
            break;
        case 'simulation':
          // Simulation tidak ada di UserFeatureUsage, gunakan Subscription level
          // Ketika ada featureKey, tampilkan usage SEBELUM increment (tidak tambah 1)
          currentUsage = subscription.currentSimulations || 0;
          // For now, use null limit until we implement proper limit retrieval
          limit = null;
          usageType = 'simulation (subscription level)';
          break;
          case 'uniqueUser':
            currentUsage = updatedUserFeatureUsage?.currentUniqueUsers || 0;
            limit = updatedUserFeatureUsage?.maxUniqueUsers;
            usageType = 'uniqueUser';
            break;
        }
      } else {
        // Group level usage (no specific feature)
        switch (type) {
          case 'tryon':
            // Group level: TIDAK ada featureKey, jadi TAMBAH 1 untuk response
            currentUsage = (subscription.currentTryons || 0) + 1;
            // For now, use null limit until we implement proper limit retrieval
            limit = null;
            usageType = 'tryon (group level)';
            break;
          case 'sku':
            // Group level: TIDAK ada featureKey, jadi TAMBAH 1 untuk response
            currentUsage = (subscription.currentSKUs || 0) + 1;
            // For now, use null limit until we implement proper limit retrieval
            limit = null;
            usageType = 'sku (group level)';
            break;
          case 'simulation':
            // Group level: TIDAK ada featureKey, jadi TAMBAH 1 untuk response
            currentUsage = (subscription.currentSimulations || 0) + 1;
            // For now, use null limit until we implement proper limit retrieval
            limit = null;
            usageType = 'simulation (group level)';
            break;
          default:
            currentUsage = 0;
            limit = null;
            usageType = 'unknown';
        }
      }
      
      isUnlimited = limit === null;
      isLimitReached = limit && currentUsage >= limit;
    }

    // Parse location to extract city and country for response
    let city = null;
    let country = null;
    
    if (customerData?.location) {
      const locationParts = customerData.location.split(',').map(part => part.trim());
      if (locationParts.length >= 2) {
        city = locationParts[0];
        country = locationParts[1];
      } else if (locationParts.length === 1) {
        country = locationParts[0];
      }
    }

    const responseData = {
      success: true,
      message: `${type} usage incremented successfully`,
      data: {
        type: usageType,
        featureGroupKey,
        featureKey,
        amount,
        usage: {
          current: currentUsage,
          limit: limit,
          isUnlimited: isUnlimited,
          isLimitReached: isLimitReached,
          remaining: isUnlimited ? 'unlimited' : (limit ? limit - currentUsage : 'unlimited')
        },
        customer: customerData ? {
          id: customerData.id,
          name: customerData.name,
          city: city,
          country: country
        } : null,
        deviceType: deviceType || null,
        timestamp: new Date().toISOString()
      }
    };

    // Log usage to UsageLog table
    try {
      console.log(`🔍 Attempting to log usage: subscriptionId=${subscription.id}, featureGroupKey=${featureGroupKey}, featureKey=${featureKey}`);
      
      // Validate that featureGroupKey exists in FeatureGroup table
      const featureGroupExists = await db.featureGroup.findFirst({
        where: { key: featureGroupKey }
      });
      
      if (!featureGroupExists) {
        console.error(`❌ FeatureGroup with key '${featureGroupKey}' not found in database`);
        throw new Error(`FeatureGroup '${featureGroupKey}' not found`);
      }
      
      console.log(`✅ FeatureGroup validation passed: ${featureGroupExists.name}`);
      
      // Parse location to extract city and country for UsageLog
      let city = null;
      let country = null;
      
      if (customerData?.location) {
        const locationParts = customerData.location.split(',').map(part => part.trim());
        if (locationParts.length >= 2) {
          city = locationParts[0];
          country = locationParts[1];
        } else if (locationParts.length === 1) {
          country = locationParts[0];
        }
      }
      
      const usageLogData = {
        subscriptionId: subscription.id,
        featureGroupKey: featureGroupKey,
        featureKey: featureKey || null,
        categoryKey: null, // Will be filled if needed
        usageCount: amount,
        usageDate: new Date(),
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
        userAgent: clientInfo.userAgent || null,
        endpoint: '/api/usage-management',
        responseTime: calculateResponseTime(startTime),
        statusCode: 200,
        errorMessage: null,
        deviceType: deviceType || null,
        city: city,
        country: country
      };
      
      console.log(`📝 UsageLog data to be created:`, JSON.stringify(usageLogData, null, 2));
      console.log(`👤 Customer data:`, customerData ? `${customerData.name} (${customerData.location})` : 'Not provided');
      console.log(`📱 Device type:`, deviceType || 'Not provided');
      
      const createdUsageLog = await db.usageLog.create({
        data: usageLogData
      });
      
      console.log(`✅ UsageLog created successfully with ID: ${createdUsageLog.id}`);

      // Update UserFeatureUsage if featureKey is provided
      if (featureKey) {
        console.log(`🔍 Updating UserFeatureUsage for featureKey: ${featureKey}`);
        await db.userFeatureUsage.upsert({
          where: {
            subscriptionId_featureKey: {
              subscriptionId: subscription.id,
              featureKey: featureKey,
            }
          },
          update: {
            usageCount: {
              increment: amount
            }
          },
          create: {
            subscriptionId: subscription.id,
            featureKey: featureKey,
            usageCount: amount,
            isEnabled: true,
          }
        });
        console.log(`✅ UserFeatureUsage updated successfully`);
      }

      // Update DailyUsage for tracking daily aggregated usage
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      try {
        console.log(`🔍 Updating DailyUsage for date: ${today.toISOString()}`);
        await db.dailyUsage.upsert({
          where: {
            subscriptionId_featureGroupKey_usageDate: {
              subscriptionId: subscription.id,
              featureGroupKey: featureGroupKey,
              usageDate: today
            }
          },
          update: {
            totalUsage: {
              increment: amount
            },
            updatedAt: new Date()
          },
          create: {
            subscriptionId: subscription.id,
            featureGroupKey: featureGroupKey,
            usageDate: today,
            totalUsage: amount,
            uniqueUsers: 0,
            avgResponseTime: null,
            errorCount: 0
          }
        });
        console.log(`✅ DailyUsage updated successfully`);
      } catch (dailyUsageError) {
        console.error('❌ Error updating daily usage:', dailyUsageError);
        // Don't fail the request if daily usage logging fails
      }

      console.log(`✅ All usage logging completed successfully for ${type} usage incremented by ${amount} for ${featureGroupKey}${featureKey ? ` (${featureKey})` : ''}`);
    } catch (logError) {
      console.error('❌ Error logging usage:', logError);
      console.error('❌ Error details:', {
        message: logError instanceof Error ? logError.message : 'Unknown error',
        stack: logError instanceof Error ? logError.stack : 'No stack trace',
        subscriptionId: subscription.id,
        featureGroupKey: featureGroupKey,
        featureKey: featureKey
      });
      // Don't fail the request if logging fails
    }

    // Log successful API call
    await logApiCall({
      userId: subscription.userId, // Ambil userId dari subscription
      brandId: subscription.user?.brand?.id, // Ambil brandId dari user
      action: 'INCREMENT_USAGE',
      description: `${type} usage incremented by ${amount} for feature group: ${featureGroupKey} (User: ${subscription.user?.name || 'Unknown'})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/usage-management',
      method: 'POST',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error incrementing usage:', error);
    
    // Log failed usage attempt to UsageLog table
    try {
      console.log(`🔍 Attempting to log failed usage to UsageLog`);
      // Parse location to extract city and country for failed usage log
      let city = null;
      let country = null;
      
      if (customerData?.location) {
        const locationParts = customerData.location.split(',').map(part => part.trim());
        if (locationParts.length >= 2) {
          city = locationParts[0];
          country = locationParts[1];
        } else if (locationParts.length === 1) {
          country = locationParts[0];
        }
      }
      
      await db.usageLog.create({
        data: {
          subscriptionId: subscription?.id || 'unknown',
          featureGroupKey: featureGroupKey || 'unknown',
          featureKey: featureKey || null,
          categoryKey: null,
          usageCount: 0, // No usage since it failed
          usageDate: new Date(),
          ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
          userAgent: clientInfo.userAgent || null,
          endpoint: '/api/usage-management',
          responseTime: calculateResponseTime(startTime),
          statusCode: 500,
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
          deviceType: deviceType || null,
          city: city,
          country: country
        }
      });
      console.log(`✅ Failed usage logged to UsageLog successfully`);
    } catch (logError) {
      console.error('❌ Error logging failed usage to UsageLog:', logError);
      console.error('❌ LogError details:', {
        message: logError instanceof Error ? logError.message : 'Unknown error',
        stack: logError instanceof Error ? logError.stack : 'No stack trace'
      });
    }
    
    // Log failed API call
    await logApiCall({
      action: 'INCREMENT_USAGE_FAILED',
      description: `Failed to increment usage: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/usage-management',
      method: 'POST',
    });
    
    return createCorsErrorResponse(
      'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
      500
    );
  }
}

// PUT - Decrease usage
export async function PUT(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    const subscription = await validateApiKey(apiKey);
    if (!subscription) {
      return createCorsErrorResponse('Invalid API key or inactive subscription', 401);
    }

    const body = await request.json();
    const { 
      type, 
      featureGroupKey, 
      featureKey, 
      amount = 1 
    } = body;

    if (!type || !featureGroupKey) {
      return createCorsErrorResponse('Type and featureGroupKey are required', 400);
    }

    // Validate that the subscription has access to this feature group
    const featureUsage = await db.featureUsage.findFirst({
      where: {
        subscriptionId: subscription.id,
        featureGroupKey: featureGroupKey
      }
    });

    if (!featureUsage) {
      return createCorsResponse(
        { 
          success: false, 
          error: `Feature group '${featureGroupKey}' not available`,
          message: `Your subscription does not include access to the '${featureGroupKey}' feature group. Please check your subscription plan or contact support.`
        }, 
        { status: 403 }
      );
    }

    // If featureKey is provided, validate that the feature exists and is accessible
    let userFeatureUsage = null;
    if (featureKey) {
      userFeatureUsage = await db.userFeatureUsage.findFirst({
        where: {
          subscriptionId: subscription.id,
          feature: {
            key: featureKey,
            category: {
              group: {
                key: featureGroupKey
              }
            }
          }
        }
      });

      if (!userFeatureUsage) {
        return createCorsResponse(
          { 
            success: false, 
            error: `Feature '${featureKey}' not available in group '${featureGroupKey}'`,
            message: `Your subscription does not include access to the feature '${featureKey}' in the '${featureGroupKey}' group. Please check your subscription plan or contact support.`
          }, 
          { status: 403 }
        );
      }
    }

    let result;

    switch (type) {
      case 'token':
        // Decrease general usage
        result = await db.featureUsage.updateMany({
          where: {
            subscriptionId: subscription.id,
            featureGroupKey: featureGroupKey
          },
          data: {
            usageCount: {
              decrement: amount
            }
          }
        });
        break;

      case 'tryon':
        if (featureKey) {
          // Decrease feature tryon usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentTryons: {
                decrement: amount
              }
            }
          });
        } else {
          // Decrease group tryon usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentTryons: {
                decrement: amount
              }
            }
          });
        }
        break;

      case 'sku':
        if (featureKey) {
          // Decrease feature SKU usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentSKUs: {
                decrement: amount
              }
            }
          });
        } else {
          // Decrease group SKU usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentSKUs: {
                decrement: amount
              }
            }
          });
        }
        break;

      case 'simulation':
        if (featureKey) {
          // Decrease feature simulation usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentSimulations: {
                decrement: amount
              }
            }
          });
        } else {
          // Decrease group simulation usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentSimulations: {
                decrement: amount
              }
            }
          });
        }
        break;

      case 'uniqueUser':
        if (featureKey) {
          // Decrease feature unique user usage
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: {
                    key: featureGroupKey
                  }
                }
              }
            },
            data: {
              currentUniqueUsers: {
                decrement: amount
              }
            }
          });
        } else {
          // Decrease group unique user usage
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentUniqueUsers: {
                decrement: amount
              }
            }
          });
        }
        break;

      default:
        return createCorsResponse(
          { 
            success: false, 
            error: 'Invalid type. Supported types: token, tryon, sku, simulation, uniqueUser' 
          }, 
          { status: 400 }
        );
    }

    const responseData = {
      success: true,
      message: `${type} usage decreased successfully`,
      data: {
        type,
        featureGroupKey,
        featureKey,
        amount,
        result
      }
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId, // Ambil userId dari subscription
      brandId: subscription.user?.brand?.id, // Ambil brandId dari user
      action: 'DECREASE_USAGE',
      description: `${type} usage decreased by ${amount} for feature group: ${featureGroupKey} (User: ${subscription.user?.name || 'Unknown'})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/usage-management',
      method: 'PUT',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error decreasing usage:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'DECREASE_USAGE_FAILED',
      description: `Failed to decrease usage: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/usage-management',
      method: 'PUT',
    });
    
    return createCorsErrorResponse(
      'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
      500
    );
  }
}