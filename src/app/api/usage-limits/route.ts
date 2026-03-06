import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';

// Helper function to validate API key and get subscription
async function validateApiKey(apiKey: string) {
  const apiKeyRecord = await db.apiKey.findFirst({
    where: {
      key: apiKey,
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
    return null;
  }

  if (apiKeyRecord.subscription.status !== "ACTIVE") {
    return null;
  }

  return apiKeyRecord.subscription;
}

// GET - Get current limits for all types
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');
    const featureGroupKey = searchParams.get('featureGroupKey');
    const featureKey = searchParams.get('featureKey');

    if (!apiKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'API key is required' 
        }, 
        { status: 400 }
      );
    }

    const subscription = await validateApiKey(apiKey);
    if (!subscription) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid API key or inactive subscription' 
        }, 
        { status: 401 }
      );
    }

    // Get limits data
    const limitsData: any = {};

    if (featureGroupKey) {
      // Get specific feature group limits
      const featureUsage = await db.featureUsage.findFirst({
        where: {
          subscriptionId: subscription.id,
          featureGroupKey: featureGroupKey
        }
      });

      if (featureUsage) {
        limitsData.featureGroup = {
          key: featureGroupKey,
          currentUsage: featureUsage.usageCount,
          limit: featureUsage.limit,
          isUnlimited: featureUsage.isUnlimited
        };
      }

      // Get granular limits for this feature group
      const userFeatureUsages = await db.userFeatureUsage.findMany({
        where: {
          subscriptionId: subscription.id,
          feature: {
            category: {
              group: {
                key: featureGroupKey
              }
            }
          }
        },
        include: {
          feature: {
            include: {
              category: {
                include: {
                  group: true
                }
              }
            }
          }
        }
      });

      limitsData.features = userFeatureUsages.map(usage => ({
        key: usage.feature.key,
        name: usage.feature.name,
        currentTryons: usage.currentTryons,
        maxTryons: usage.maxTryons,
        currentSKUs: usage.currentSKUs,
        maxSKUs: usage.maxSKUs,
        currentUniqueUsers: usage.currentUniqueUsers,
        maxUniqueUsers: usage.maxUniqueUsers
      }));
    } else {
      // Get all feature groups limits
      const featureUsages = await db.featureUsage.findMany({
        where: {
          subscriptionId: subscription.id
        },
        include: {
          group: true
        }
      });

      limitsData.featureGroups = featureUsages.map(usage => ({
        key: usage.group.key,
        name: usage.group.name,
        currentUsage: usage.usageCount,
        limit: usage.limit,
        isUnlimited: usage.isUnlimited
      }));
    }

    return NextResponse.json({
      success: true,
      message: 'Usage limits retrieved successfully',
      data: limitsData,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        currentUsage: subscription.currentUsage,
        currentSKUs: subscription.currentSKUs,
        currentTryons: subscription.currentTryons,
        currentSimulations: subscription.currentSimulations,
        currentUniqueUsers: subscription.currentUniqueUsers
      }
    });

  } catch (error) {
    console.error('Error getting usage limits:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
}

// POST - Set usage limits
export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    if (!apiKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'API key is required' 
        }, 
        { status: 400 }
      );
    }

    const subscription = await validateApiKey(apiKey);
    if (!subscription) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid API key or inactive subscription' 
        }, 
        { status: 401 }
      );
    }

    const body = await request.json();
    const { 
      type, 
      featureGroupKey, 
      featureKey, 
      limit,
      isUnlimited = false
    } = body;

    if (!type || !featureGroupKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Type and featureGroupKey are required' 
        }, 
        { status: 400 }
      );
    }

    let result;

    switch (type) {
      case 'token':
        // Set general usage limit
        result = await db.featureUsage.updateMany({
          where: {
            subscriptionId: subscription.id,
            featureGroupKey: featureGroupKey
          },
          data: {
            limit: isUnlimited ? null : limit,
            isUnlimited: isUnlimited
          }
        });
        break;

      case 'tryon':
        if (featureKey) {
          // Set feature tryon limit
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
              maxTryons: isUnlimited ? null : limit
            }
          });
        } else {
          // Set group tryon limit (this would be in plan, but we can track it)
          // For now, we'll update the subscription
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxTryons: isUnlimited ? null : limit
            }
          });
        }
        break;

      case 'sku':
        if (featureKey) {
          // Set feature SKU limit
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
              maxSKUs: isUnlimited ? null : limit
            }
          });
        } else {
          // Set group SKU limit
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxSKUs: isUnlimited ? null : limit
            }
          });
        }
        break;

      case 'simulation':
        if (featureKey) {
          // Set feature simulation limit
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: featureGroupKey
                }
              }
            },
            data: {
              maxSimulations: isUnlimited ? null : limit
            }
          });
        } else {
          // Set group simulation limit
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxSimulations: isUnlimited ? null : limit
            }
          });
        }
        break;

      case 'uniqueUser':
        if (featureKey) {
          // Set feature unique user limit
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
              maxUniqueUsers: isUnlimited ? null : limit
            }
          });
        } else {
          // Set group unique user limit
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxUniqueUsers: isUnlimited ? null : limit
            }
          });
        }
        break;

      default:
        return NextResponse.json(
          { 
            success: false, 
            error: 'Invalid type. Supported types: token, tryon, sku, simulation, uniqueUser' 
          }, 
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      message: `${type} limit set successfully`,
      data: {
        type,
        featureGroupKey,
        featureKey,
        limit: isUnlimited ? 'unlimited' : limit,
        isUnlimited,
        result
      }
    });

  } catch (error) {
    console.error('Error setting usage limits:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
}

// DELETE - Reset usage limits to default
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    if (!apiKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'API key is required' 
        }, 
        { status: 400 }
      );
    }

    const subscription = await validateApiKey(apiKey);
    if (!subscription) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid API key or inactive subscription' 
        }, 
        { status: 401 }
      );
    }

    const body = await request.json();
    const { 
      type, 
      featureGroupKey, 
      featureKey 
    } = body;

    if (!type || !featureGroupKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Type and featureGroupKey are required' 
        }, 
        { status: 400 }
      );
    }

    let result;

    switch (type) {
      case 'token':
        // Reset general usage limit
        result = await db.featureUsage.updateMany({
          where: {
            subscriptionId: subscription.id,
            featureGroupKey: featureGroupKey
          },
          data: {
            limit: null,
            isUnlimited: false
          }
        });
        break;

      case 'tryon':
        if (featureKey) {
          // Reset feature tryon limit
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
              maxTryons: null
            }
          });
        } else {
          // Reset group tryon limit
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxTryons: null
            }
          });
        }
        break;

      case 'sku':
        if (featureKey) {
          // Reset feature SKU limit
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
              maxSKUs: null
            }
          });
        } else {
          // Reset group SKU limit
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxSKUs: null
            }
          });
        }
        break;

      case 'simulation':
        if (featureKey) {
          // Reset feature simulation limit
          result = await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              feature: {
                key: featureKey,
                category: {
                  group: featureGroupKey
                }
              }
            },
            data: {
              maxSimulations: null
            }
          });
        } else {
          // Reset group simulation limit
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxSimulations: null
            }
          });
        }
        break;

      case 'uniqueUser':
        if (featureKey) {
          // Reset feature unique user limit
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
              maxUniqueUsers: null
            }
          });
        } else {
          // Reset group unique user limit
          result = await db.subscription.update({
            where: { id: subscription.id },
            data: {
              maxUniqueUsers: null
            }
          });
        }
        break;

      default:
        return NextResponse.json(
          { 
            success: false, 
            error: 'Invalid type. Supported types: token, tryon, sku, simulation, uniqueUser' 
          }, 
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      message: `${type} limit reset successfully`,
      data: {
        type,
        featureGroupKey,
        featureKey,
        result
      }
    });

  } catch (error) {
    console.error('Error resetting usage limits:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
}
