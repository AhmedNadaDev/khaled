import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { z } from "zod";

// Validation schemas
const updateProductSchema = z.object({
  name: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  price: z.number().min(0).optional(),
  stock: z.number().min(0).optional(),
  sales: z.number().min(0).optional(),
  rating: z.number().min(0).max(5).optional(),
  tryOnRate: z.number().min(0).max(100).optional(),
  conversionRate: z.number().min(0).max(100).optional(),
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

// GET /api/products/[id] - Get single product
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

    const product = await db.product.findFirst({
      where: {
        id: id,
        subscriptionId: subscription.id,
      },
      include: {
        usages: {
          select: {
            id: true,
            customerId: true,
            eventType: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT /api/products/[id] - Update product
export async function PUT(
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
    const existingProduct = await db.product.findFirst({
      where: {
        id: id,
        subscriptionId: subscription.id,
      },
    });

    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const body = await request.json();
    const validatedData = updateProductSchema.parse(body);

    const product = await db.product.update({
      where: { id: id },
      data: validatedData,
      include: {
        usages: {
          select: {
            id: true,
            customerId: true,
            eventType: true,
            createdAt: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Error updating product:", error);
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

// DELETE /api/products/[id] - Delete product
export async function DELETE(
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
    const existingProduct = await db.product.findFirst({
      where: {
        id: id,
        subscriptionId: subscription.id,
      },
    });

    if (!existingProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Delete product (this will also delete related ProductUsage records due to cascade)
    await db.product.delete({
      where: { id: id },
    });

    return NextResponse.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
