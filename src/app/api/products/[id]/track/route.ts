import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { z } from "zod";

// Validation schemas
const trackUsageSchema = z.object({
  customerId: z.string().min(1, "Customer ID is required"),
  eventType: z.enum(["view", "try_on", "purchase"], {
    errorMap: () => ({ message: "Event type must be 'view', 'try_on', or 'purchase'" }),
  }),
});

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

// POST /api/products/[id]/track - Track product usage
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get("apiKey") || request.headers.get("authorization")?.replace("Bearer ", "");

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 401 });
    }

    const keyData = await validateApiKey(apiKey);
    const subscription = keyData.subscription;
    const { id } = await params;

    // Check if product exists and belongs to subscription
    const product = await db.product.findFirst({
      where: {
        id: id,
        subscriptionId: subscription.id,
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const body = await request.json();
    const validatedData = trackUsageSchema.parse(body);

    // Check if customer exists and belongs to subscription
    const customer = await db.customer.findFirst({
      where: {
        id: validatedData.customerId,
        subscriptionId: subscription.id,
      },
    });

    if (!customer) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }

    // Create product usage record
    const usage = await db.productUsage.create({
      data: {
        productId: id,
        customerId: validatedData.customerId,
        eventType: validatedData.eventType,
      },
    });

    // Update product statistics based on event type
    const updateData: any = {};

    if (validatedData.eventType === "purchase") {
      updateData.sales = { increment: 1 };
      updateData.stock = { decrement: 1 };
    }

    // Update product
    await db.product.update({
      where: { id: id },
      data: updateData,
    });

    // Recalculate try-on rate and conversion rate
    const totalUsages = await db.productUsage.count({
      where: { productId: id },
    });

    const tryOns = await db.productUsage.count({
      where: {
        productId: id,
        eventType: "try_on",
      },
    });

    const purchases = await db.productUsage.count({
      where: {
        productId: id,
        eventType: "purchase",
      },
    });

    const views = await db.productUsage.count({
      where: {
        productId: id,
        eventType: "view",
      },
    });

    // Calculate rates
    const tryOnRate = views > 0 ? (tryOns / views) * 100 : 0;
    const conversionRate = tryOns > 0 ? (purchases / tryOns) * 100 : 0;

    // Update rates
    await db.product.update({
      where: { id: id },
      data: {
        tryOnRate: Math.round(tryOnRate * 100) / 100,
        conversionRate: Math.round(conversionRate * 100) / 100,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        usage,
        productStats: {
          totalUsages,
          tryOns,
          purchases,
          views,
          tryOnRate: Math.round(tryOnRate * 100) / 100,
          conversionRate: Math.round(conversionRate * 100) / 100,
        },
      },
    });
  } catch (error) {
    console.error("Error tracking product usage:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}

// GET /api/products/[id]/track - Get product usage analytics
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get("apiKey") || request.headers.get("authorization")?.replace("Bearer ", "");

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 401 });
    }

    const keyData = await validateApiKey(apiKey);
    const subscription = keyData.subscription;
    const { id } = await params;

    // Check if product exists and belongs to subscription
    const product = await db.product.findFirst({
      where: {
        id: id,
        subscriptionId: subscription.id,
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Get usage analytics
    const totalUsages = await db.productUsage.count({
      where: { productId: id },
    });

    const tryOns = await db.productUsage.count({
      where: {
        productId: id,
        eventType: "try_on",
      },
    });

    const purchases = await db.productUsage.count({
      where: {
        productId: id,
        eventType: "purchase",
      },
    });

    const views = await db.productUsage.count({
      where: {
        productId: id,
        eventType: "view",
      },
    });

    // Get recent usage history
    const recentUsages = await db.productUsage.findMany({
      where: { productId: id },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        customerId: true,
        eventType: true,
        createdAt: true,
      },
    });

    // Get unique customers
    const uniqueCustomers = await db.productUsage.findMany({
      where: { productId: id },
      select: { customerId: true },
      distinct: ["customerId"],
    });

    // Calculate rates
    const tryOnRate = views > 0 ? (tryOns / views) * 100 : 0;
    const conversionRate = tryOns > 0 ? (purchases / tryOns) * 100 : 0;

    return NextResponse.json({
      success: true,
      data: {
        productId: id,
        analytics: {
          totalUsages,
          uniqueCustomers: uniqueCustomers.length,
          views,
          tryOns,
          purchases,
          tryOnRate: Math.round(tryOnRate * 100) / 100,
          conversionRate: Math.round(conversionRate * 100) / 100,
        },
        recentUsages,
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
