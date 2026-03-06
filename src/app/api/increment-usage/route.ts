import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';

export async function GET(request: NextRequest) {
  const startTime = Date.now();
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const featureGroupKey = searchParams.get('featureGroupKey');
    const incrementAmount = searchParams.get('incrementAmount');

    // Validate required parameters
    if (!userId) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'userId parameter is required' 
        }, 
        { status: 400 }
      );
    }

    if (!featureGroupKey) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'featureGroupKey parameter is required' 
        }, 
        { status: 400 }
      );
    }

    // Parse increment amount (default to 1 if not provided)
    const amount = incrementAmount ? parseInt(incrementAmount) : 1;
    if (isNaN(amount) || amount < 1) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'incrementAmount must be a positive number' 
        }, 
        { status: 400 }
      );
    }

    // Find user's active subscription
    const subscription = await db.subscription.findFirst({
      where: {
        userId: userId,
        status: "ACTIVE",
      },
    });

    if (!subscription) {
      return NextResponse.json(
        { 
          success: false, 
          error: `No active subscription found for user: ${userId}` 
        }, 
        { status: 404 }
      );
    }

    // Validate that the feature group exists
    const featureGroup = await db.featureGroup.findUnique({
      where: { key: featureGroupKey }
    });

    if (!featureGroup) {
      return NextResponse.json(
        { 
          success: false, 
          error: `Feature group '${featureGroupKey}' does not exist` 
        }, 
        { status: 400 }
      );
    }

    // Check current feature usage first
    const existingUsage = await db.featureUsage.findUnique({
      where: {
        subscriptionId_featureGroupKey: {
          subscriptionId: subscription.id,
          featureGroupKey: featureGroupKey,
        },
      },
    });

    // If feature usage exists, check if increment would exceed limit
    if (existingUsage) {
      const isUnlimited = existingUsage.limit === 0;
      
      // If not unlimited, check if increment would exceed limit
      if (!isUnlimited && existingUsage.limit !== null) {
        const newUsageCount = existingUsage.usageCount + amount;
        
        if (newUsageCount > existingUsage.limit) {
          return NextResponse.json(
            { 
              success: false, 
              error: `Usage limit exceeded for ${featureGroupKey}`,
              data: {
                userId: userId,
                featureGroupKey: featureGroupKey,
                currentUsage: existingUsage.usageCount,
                limit: existingUsage.limit,
                isUnlimited: false,
                isExceeded: true,
                remainingRequests: 0,
                usagePercentage: Math.round((existingUsage.usageCount / existingUsage.limit) * 100),
                requestedIncrement: amount,
                wouldExceedBy: newUsageCount - existingUsage.limit,
              },
              message: `Cannot increment usage by ${amount}. Current usage: ${existingUsage.usageCount}/${existingUsage.limit}. Would exceed limit by ${newUsageCount - existingUsage.limit}.`
            }, 
            { status: 403 }
          );
        }
      }
    }

    // Find or create feature usage
    const featureUsage = await db.featureUsage.upsert({
      where: {
        subscriptionId_featureGroupKey: {
          subscriptionId: subscription.id,
          featureGroupKey: featureGroupKey,
        },
      },
      update: {
        usageCount: {
          increment: amount,
        },
      },
      create: {
        subscriptionId: subscription.id,
        featureGroupKey: featureGroupKey,
        limit: 100, // Default limit if not set
        usageCount: amount,
        isEnabled: true,
      },
    });

    // Check if usage exceeds limit (if limit is not unlimited)
    const isUnlimited = featureUsage.limit === 0;
    const isExceeded = !isUnlimited && featureUsage.limit !== null && featureUsage.usageCount > featureUsage.limit;

    // Log usage to UsageLog table
    try {
      await db.usageLog.create({
        data: {
          subscriptionId: subscription.id,
          featureGroupKey: featureGroupKey,
          featureKey: null, // This endpoint doesn't specify feature
          categoryKey: null,
          usageCount: amount,
          usageDate: new Date(),
          ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
          userAgent: request.headers.get('user-agent') || null,
          endpoint: '/api/increment-usage',
          responseTime: Date.now() - startTime,
          statusCode: 200,
          errorMessage: null,
        }
      });

      console.log(`✅ Usage logged: Increment usage by ${amount} for ${featureGroupKey}`);
    } catch (logError) {
      console.error('Error logging usage:', logError);
      // Don't fail the request if logging fails
    }

    // Return success response
    return NextResponse.json({
      success: true,
      message: `Usage incremented successfully for ${featureGroupKey}`,
      data: {
        userId: userId,
        featureGroupKey: featureGroupKey,
        currentUsage: featureUsage.usageCount,
        limit: isUnlimited ? 'unlimited' : (featureUsage.limit || 0),
        isUnlimited: isUnlimited,
        isExceeded: isExceeded,
        remainingRequests: isUnlimited ? 'unlimited' : Math.max(0, (featureUsage.limit || 0) - featureUsage.usageCount),
        usagePercentage: isUnlimited ? 0 : Math.round((featureUsage.usageCount / (featureUsage.limit || 1)) * 100),
      },
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    console.error('Error incrementing usage:', error);
    
    // Log failed usage attempt to UsageLog table
    try {
      await db.usageLog.create({
        data: {
          subscriptionId: subscription?.id || 'unknown',
          featureGroupKey: featureGroupKey || 'unknown',
          featureKey: null,
          categoryKey: null,
          usageCount: 0, // No usage since it failed
          usageDate: new Date(),
          ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
          userAgent: request.headers.get('user-agent') || null,
          endpoint: '/api/increment-usage',
          responseTime: Date.now() - startTime,
          statusCode: 500,
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
        }
      });
    } catch (logError) {
      console.error('Error logging failed usage:', logError);
    }
    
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