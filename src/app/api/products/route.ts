import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { z } from "zod";

// Validation schemas
const createProductSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  category: z.string().min(1, "Category is required"),
  price: z.number().min(0, "Price must be positive"),
  stock: z.number().min(0).default(0),
});

const updateProductSchema = createProductSchema.partial();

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

// GET /api/products - Get all products
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get("apiKey") || request.headers.get("authorization")?.replace("Bearer ", "");

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 401 });
    }

    const keyData = await validateApiKey(apiKey);
    const subscription = keyData.subscription;

    // Pagination
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    // Filters
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const sortBy = searchParams.get("sortBy") || "createdAt";
    const sortOrder = searchParams.get("sortOrder") || "desc";

    // Build where clause
    const whereClause: any = {
      subscriptionId: subscription.id,
    };

    if (category) {
      whereClause.category = category;
    }

    if (search) {
      whereClause.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { category: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    // Build order by
    const orderByClause: any = {};
    orderByClause[sortBy] = sortOrder;

    // Get products
    const products = await db.product.findMany({
      where: whereClause,
      skip,
      take: limit,
      orderBy: orderByClause,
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

    const totalProducts = await db.product.count({
      where: whereClause,
    });

    return NextResponse.json({
      success: true,
      data: {
        products,
        pagination: {
          page,
          limit,
          total: totalProducts,
          totalPages: Math.ceil(totalProducts / limit),
        },
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}

// POST /api/products - Create new product
export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get("apiKey") || request.headers.get("authorization")?.replace("Bearer ", "");

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 401 });
    }

    const keyData = await validateApiKey(apiKey);
    const subscription = keyData.subscription;

    const body = await request.json();
    const validatedData = createProductSchema.parse(body);

    const product = await db.product.create({
      data: {
        ...validatedData,
        subscriptionId: subscription.id,
      },
      include: {
        usages: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: product,
    }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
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
