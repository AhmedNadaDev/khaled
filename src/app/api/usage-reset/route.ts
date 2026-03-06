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

// POST - Reset usage for all types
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
      featureKey 
    } = body;

    if (!type) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Type is required' 
        }, 
        { status: 400 }
      );
    }

    const results: any = {};

    switch (type) {
      case 'all':
        // Reset all usage types
        if (featureGroupKey) {
          // Reset specific feature group
          await db.featureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              featureGroupKey: featureGroupKey
            },
            data: {
              usageCount: 0
            }
          });

          // Reset granular usage for this feature group
          await db.userFeatureUsage.updateMany({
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
            data: {
              currentTryons: 0,
              currentSKUs: 0,
              currentUniqueUsers: 0
            }
          });

          results.featureGroup = featureGroupKey;
        } else {
          // Reset all feature groups
          await db.featureUsage.updateMany({
            where: {
              subscriptionId: subscription.id
            },
            data: {
              usageCount: 0
            }
          });

          // Reset all granular usage
          await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id
            },
            data: {
              currentTryons: 0,
              currentSKUs: 0,
              currentUniqueUsers: 0
            }
          });

          // Reset subscription level usage
          await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentUsage: 0,
              currentSKUs: 0,
              currentTryons: 0,
              currentSimulations: 0,
              currentUniqueUsers: 0,
              lastResetDate: new Date()
            }
          });

          results.allFeatureGroups = true;
        }
        break;

      case 'token':
        if (featureGroupKey) {
          // Reset specific feature group token usage
          await db.featureUsage.updateMany({
            where: {
              subscriptionId: subscription.id,
              featureGroupKey: featureGroupKey
            },
            data: {
              usageCount: 0
            }
          });
          results.featureGroup = featureGroupKey;
        } else {
          // Reset all feature groups token usage
          await db.featureUsage.updateMany({
            where: {
              subscriptionId: subscription.id
            },
            data: {
              usageCount: 0
            }
          });
          results.allFeatureGroups = true;
        }
        break;

      case 'tryon':
        if (featureGroupKey) {
          if (featureKey) {
            // Reset specific feature tryon usage
            await db.userFeatureUsage.updateMany({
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
                currentTryons: 0
              }
            });
            results.feature = featureKey;
          } else {
            // Reset all features in group tryon usage
            await db.userFeatureUsage.updateMany({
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
              data: {
                currentTryons: 0
              }
            });
            results.featureGroup = featureGroupKey;
          }
        } else {
          // Reset all tryon usage
          await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id
            },
            data: {
              currentTryons: 0
            }
          });
          await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentTryons: 0
            }
          });
          results.allFeatures = true;
        }
        break;

      case 'sku':
        if (featureGroupKey) {
          if (featureKey) {
            // Reset specific feature SKU usage
            await db.userFeatureUsage.updateMany({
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
                currentSKUs: 0
              }
            });
            results.feature = featureKey;
          } else {
            // Reset all features in group SKU usage
            await db.userFeatureUsage.updateMany({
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
              data: {
                currentSKUs: 0
              }
            });
            results.featureGroup = featureGroupKey;
          }
        } else {
          // Reset all SKU usage
          await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id
            },
            data: {
              currentSKUs: 0
            }
          });
          await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentSKUs: 0
            }
          });
          results.allFeatures = true;
        }
        break;

      case 'simulation':
        if (featureGroupKey) {
          if (featureKey) {
            // Reset specific feature simulation usage
            await db.userFeatureUsage.updateMany({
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
                currentSimulations: 0
              }
            });
            results.feature = featureKey;
          } else {
            // Reset all features in group simulation usage
            await db.userFeatureUsage.updateMany({
              where: {
                subscriptionId: subscription.id,
                feature: {
                  category: {
                    group: featureGroupKey
                  }
                }
              },
              data: {
                currentSimulations: 0
              }
            });
            results.featureGroup = featureGroupKey;
          }
        } else {
          // Reset all simulation usage
          await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id
            },
            data: {
              currentSimulations: 0
            }
          });
          await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentSimulations: 0
            }
          });
          results.allFeatures = true;
        }
        break;

      case 'uniqueUser':
        if (featureGroupKey) {
          if (featureKey) {
            // Reset specific feature unique user usage
            await db.userFeatureUsage.updateMany({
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
                currentUniqueUsers: 0
              }
            });
            results.feature = featureKey;
          } else {
            // Reset all features in group unique user usage
            await db.userFeatureUsage.updateMany({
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
              data: {
                currentUniqueUsers: 0
              }
            });
            results.featureGroup = featureGroupKey;
          }
        } else {
          // Reset all unique user usage
          await db.userFeatureUsage.updateMany({
            where: {
              subscriptionId: subscription.id
            },
            data: {
              currentUniqueUsers: 0
            }
          });
          await db.subscription.update({
            where: { id: subscription.id },
            data: {
              currentUniqueUsers: 0
            }
          });
          results.allFeatures = true;
        }
        break;

      default:
        return NextResponse.json(
          { 
            success: false, 
            error: 'Invalid type. Supported types: all, token, tryon, sku, simulation, uniqueUser' 
          }, 
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      message: `${type} usage reset successfully`,
      data: {
        type,
        featureGroupKey,
        featureKey,
        results,
        resetDate: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error resetting usage:', error);
    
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
