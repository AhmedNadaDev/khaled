import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";

// Validate API key
async function validateApiKey(apiKey: string) {
  if (!apiKey) {
    throw new Error("API key is required");
  }

  const key = await db.apiKey.findUnique({
    where: { key: apiKey },
    include: {
      subscription: {
        include: {
          plan: true,
          team: {
            include: {
              members: true,
            },
          },
        },
      },
    },
  });

  if (!key) {
    throw new Error("Invalid API key");
  }

  if (key.subscription.status !== "ACTIVE") {
    throw new Error("Subscription is not active");
  }

  return key;
}

// GET /api/analytics/products - Get product analytics
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get("apiKey") || request.headers.get("authorization")?.replace("Bearer ", "");

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 401 });
    }

    const keyData = await validateApiKey(apiKey);
    const subscription = keyData.subscription;

    // Date range filters
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const productId = searchParams.get("productId");

    // Build date filter
    const dateFilter: any = {};
    if (startDate) {
      dateFilter.gte = new Date(startDate);
    }
    if (endDate) {
      dateFilter.lte = new Date(endDate);
    }

    // Get product usage analytics
    const whereClause: any = {
      product: {
        subscriptionId: subscription.id,
      },
    };

    if (productId) {
      whereClause.productId = productId;
    }

    if (Object.keys(dateFilter).length > 0) {
      whereClause.createdAt = dateFilter;
    }

    // Get usage statistics
    const totalUsages = await db.productUsage.count({
      where: whereClause,
    });

    const views = await db.productUsage.count({
      where: {
        ...whereClause,
        eventType: "view",
      },
    });

    const tryOns = await db.productUsage.count({
      where: {
        ...whereClause,
        eventType: "try_on",
      },
    });

    const purchases = await db.productUsage.count({
      where: {
        ...whereClause,
        eventType: "purchase",
      },
    });

    // Get unique customers
    const uniqueCustomers = await db.productUsage.findMany({
      where: whereClause,
      select: { customerId: true },
      distinct: ["customerId"],
    });

    // Get top products by usage
    const topProducts = await db.productUsage.groupBy({
      by: ["productId"],
      where: whereClause,
      _count: {
        id: true,
      },
      orderBy: {
        _count: {
          id: "desc",
        },
      },
      take: 10,
    });

    // Get product details for top products
    const topProductDetails = await db.product.findMany({
      where: {
        id: {
          in: topProducts.map(p => p.productId),
        },
        subscriptionId: subscription.id,
      },
      select: {
        id: true,
        name: true,
        category: true,
        price: true,
        sales: true,
        rating: true,
        tryOnRate: true,
        conversionRate: true,
      },
    });

    // Get usage by event type
    const usageByEventType = await db.productUsage.groupBy({
      by: ["eventType"],
      where: whereClause,
      _count: {
        id: true,
      },
    });

    // Get daily usage trends (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const dailyUsage = await db.productUsage.groupBy({
      by: ["createdAt"],
      where: {
        ...whereClause,
        createdAt: {
          gte: thirtyDaysAgo,
        },
      },
      _count: {
        id: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    // Calculate conversion rates
    const tryOnRate = views > 0 ? (tryOns / views) * 100 : 0;
    const conversionRate = tryOns > 0 ? (purchases / tryOns) * 100 : 0;

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalUsages,
          uniqueCustomers: uniqueCustomers.length,
          views,
          tryOns,
          purchases,
          tryOnRate: Math.round(tryOnRate * 100) / 100,
          conversionRate: Math.round(conversionRate * 100) / 100,
        },
        topProducts: topProductDetails.map((product, index) => ({
          ...product,
          usageCount: topProducts[index]?._count.id || 0,
        })),
        usageByEventType: usageByEventType.map(item => ({
          eventType: item.eventType,
          count: item._count.id,
        })),
        dailyTrends: dailyUsage.map(item => ({
          date: item.createdAt.toISOString().split('T')[0],
          count: item._count.id,
        })),
      },
    });
  } catch (error) {
    console.error("Error fetching product analytics:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
