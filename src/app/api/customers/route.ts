import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';
import { logApiCall, getClientInfo, calculateResponseTime } from '@/lib/api-logger';
import { createCorsResponse, createCorsErrorResponse, handleCorsPreflight } from '@/lib/cors';
import { z } from 'zod';

// Validation schemas
const createCustomerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  age: z.number().min(1, 'Age must be at least 1').max(120, 'Age must be at most 120'),
  gender: z.string().min(1, 'Gender is required'),
  location: z.string().min(1, 'Location is required'),
  totalSessions: z.number().min(0).default(0),
  avgSessionDuration: z.number().min(0).default(0),
  totalTryOns: z.number().min(0).default(0),
  totalPurchases: z.number().min(0).default(0),
  conversionRate: z.number().min(0).max(100).default(0),
  segment: z.string().default('New User'),
  lastActive: z.string().datetime().optional(),
});

const updateCustomerSchema = createCustomerSchema.partial().extend({
  id: z.string().uuid('Invalid customer ID'),
});

// Helper function to authenticate API key
async function authenticateApiKey(apiKey: string) {
  const apiKeyRecord = await db.apiKey.findFirst({
    where: {
      key: apiKey,
    },
    include: {
      subscription: {
        include: {
          plan: true,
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
    throw new Error('Invalid API key');
  }

  if (apiKeyRecord.subscription.status !== "ACTIVE") {
    throw new Error('Subscription is not active');
  }

  return apiKeyRecord;
}

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return handleCorsPreflight();
}

// GET - Retrieve customers
export async function GET(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const segment = searchParams.get('segment');
    const search = searchParams.get('search');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    // Build where clause for filtering
    const whereClause: any = {
      subscriptionId: subscription.id,
    };

    if (segment) {
      whereClause.segment = segment;
    }

    if (search) {
      whereClause.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
      ];
    }

    // Get total count for pagination
    const totalCount = await db.customer.count({
      where: whereClause,
    });

    // Calculate pagination
    const skip = (page - 1) * limit;
    const totalPages = Math.ceil(totalCount / limit);

    // Get customers with pagination
    const customers = await db.customer.findMany({
      where: whereClause,
      orderBy: {
        createdAt: 'desc',
      },
      skip: skip,
      take: limit,
    });

    // Calculate statistics
    const stats = await db.customer.aggregate({
      where: { subscriptionId: subscription.id },
      _count: { id: true },
      _avg: {
        avgSessionDuration: true,
        conversionRate: true,
      },
    });

    const activeCustomers = await db.customer.count({
      where: {
        subscriptionId: subscription.id,
        lastActive: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
        },
      },
    });

    const responseData = {
      success: true,
      message: 'Customers retrieved successfully',
      data: {
        customers: customers.map(customer => ({
          id: customer.id,
          name: customer.name,
          email: customer.email,
          age: customer.age,
          gender: customer.gender,
          location: customer.location,
          totalSessions: customer.totalSessions,
          avgSessionDuration: customer.avgSessionDuration,
          totalTryOns: customer.totalTryOns,
          totalPurchases: customer.totalPurchases,
          conversionRate: customer.conversionRate,
          segment: customer.segment,
          lastActive: customer.lastActive,
          createdAt: customer.createdAt,
          updatedAt: customer.updatedAt,
        })),
        pagination: {
          page,
          limit,
          totalCount,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
        statistics: {
          totalCustomers: stats._count.id,
          activeCustomers,
          avgSessionDuration: Math.round(stats._avg.avgSessionDuration || 0),
          avgConversionRate: Math.round((stats._avg.conversionRate || 0) * 10) / 10,
        }
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'GET_CUSTOMERS',
      description: `Customers retrieved for subscription: ${subscription.id}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/customers',
      method: 'GET',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error retrieving customers:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'GET_CUSTOMERS_FAILED',
      description: `Failed to retrieve customers: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customers',
      method: 'GET',
    });
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}

// POST - Create new customer
export async function POST(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters for authentication
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    // Parse and validate request body
    const body = await request.json();
    const validatedData = createCustomerSchema.parse(body);

    // Check if customer with same email already exists
    const existingCustomer = await db.customer.findFirst({
      where: {
        email: validatedData.email,
        subscriptionId: subscription.id,
      },
    });

    if (existingCustomer) {
      return createCorsErrorResponse('Customer with this email already exists', 409);
    }

    // Create customer
    const customer = await db.customer.create({
      data: {
        ...validatedData,
        subscriptionId: subscription.id,
        lastActive: validatedData.lastActive ? new Date(validatedData.lastActive) : new Date(),
      },
    });

    const responseData = {
      success: true,
      message: 'Customer created successfully',
      data: {
        customer: {
          id: customer.id,
          name: customer.name,
          email: customer.email,
          age: customer.age,
          gender: customer.gender,
          location: customer.location,
          totalSessions: customer.totalSessions,
          avgSessionDuration: customer.avgSessionDuration,
          totalTryOns: customer.totalTryOns,
          totalPurchases: customer.totalPurchases,
          conversionRate: customer.conversionRate,
          segment: customer.segment,
          lastActive: customer.lastActive,
          createdAt: customer.createdAt,
          updatedAt: customer.updatedAt,
        }
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'CREATE_CUSTOMER',
      description: `Customer created: ${customer.name} (${customer.email})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '201',
      endpoint: '/api/customers',
      method: 'POST',
    });

    return createCorsResponse(responseData, 201);

  } catch (error) {
    console.error('Error creating customer:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'CREATE_CUSTOMER_FAILED',
      description: `Failed to create customer: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customers',
      method: 'POST',
    });
    
    if (error instanceof z.ZodError) {
      return createCorsErrorResponse('Validation error: ' + JSON.stringify(error.errors), 400);
    }
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}

// PUT - Update customer
export async function PUT(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters for authentication
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    // Parse and validate request body
    const body = await request.json();
    const validatedData = updateCustomerSchema.parse(body);

    // Check if customer exists and belongs to this subscription
    const existingCustomer = await db.customer.findFirst({
      where: {
        id: validatedData.id,
        subscriptionId: subscription.id,
      },
    });

    if (!existingCustomer) {
      return createCorsErrorResponse('Customer not found', 404);
    }

    // Check if email is being changed and if new email already exists
    if (validatedData.email && validatedData.email !== existingCustomer.email) {
      const emailExists = await db.customer.findFirst({
        where: {
          email: validatedData.email,
          subscriptionId: subscription.id,
          id: { not: validatedData.id },
        },
      });

      if (emailExists) {
        return createCorsResponse(
          { 
            success: false, 
            error: 'Customer with this email already exists' 
          }, 
          { status: 409 }
        );
      }
    }

    // Update customer
    const { id, ...updateData } = validatedData;
    const customer = await db.customer.update({
      where: { id },
      data: {
        ...updateData,
        lastActive: updateData.lastActive ? new Date(updateData.lastActive) : undefined,
      },
    });

    const responseData = {
      success: true,
      message: 'Customer updated successfully',
      data: {
        customer: {
          id: customer.id,
          name: customer.name,
          email: customer.email,
          age: customer.age,
          gender: customer.gender,
          location: customer.location,
          totalSessions: customer.totalSessions,
          avgSessionDuration: customer.avgSessionDuration,
          totalTryOns: customer.totalTryOns,
          totalPurchases: customer.totalPurchases,
          conversionRate: customer.conversionRate,
          segment: customer.segment,
          lastActive: customer.lastActive,
          createdAt: customer.createdAt,
          updatedAt: customer.updatedAt,
        }
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'UPDATE_CUSTOMER',
      description: `Customer updated: ${customer.name} (${customer.email})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/customers',
      method: 'PUT',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error updating customer:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'UPDATE_CUSTOMER_FAILED',
      description: `Failed to update customer: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customers',
      method: 'PUT',
    });
    
    if (error instanceof z.ZodError) {
      return createCorsErrorResponse('Validation error: ' + JSON.stringify(error.errors), 400);
    }
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}

// DELETE - Delete customer
export async function DELETE(request: NextRequest) {
  const startTime = Date.now();
  const clientInfo = getClientInfo(request);
  
  try {
    // Get query parameters for authentication
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');
    const customerId = searchParams.get('customerId');

    // Validate required parameters
    if (!apiKey) {
      return createCorsErrorResponse('API key is required', 400);
    }

    if (!customerId) {
      return createCorsErrorResponse('Customer ID is required', 400);
    }

    // Authenticate API key
    const apiKeyRecord = await authenticateApiKey(apiKey);
    const subscription = apiKeyRecord.subscription;

    // Check if customer exists and belongs to this subscription
    const existingCustomer = await db.customer.findFirst({
      where: {
        id: customerId,
        subscriptionId: subscription.id,
      },
    });

    if (!existingCustomer) {
      return createCorsErrorResponse('Customer not found', 404);
    }

    // Delete customer
    await db.customer.delete({
      where: { id: customerId },
    });

    const responseData = {
      success: true,
      message: 'Customer deleted successfully',
      data: {
        deletedCustomer: {
          id: existingCustomer.id,
          name: existingCustomer.name,
          email: existingCustomer.email,
        }
      },
      timestamp: new Date().toISOString()
    };

    // Log successful API call
    await logApiCall({
      userId: subscription.userId,
      brandId: subscription.user.brand?.id,
      action: 'DELETE_CUSTOMER',
      description: `Customer deleted: ${existingCustomer.name} (${existingCustomer.email})`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '200',
      endpoint: '/api/customers',
      method: 'DELETE',
    });

    return createCorsResponse(responseData);

  } catch (error) {
    console.error('Error deleting customer:', error);
    
    // Log failed API call
    await logApiCall({
      action: 'DELETE_CUSTOMER_FAILED',
      description: `Failed to delete customer: ${error instanceof Error ? error.message : 'Unknown error'}`,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: clientInfo.userAgent,
      type: 'API_CALLS',
      timeResponse: calculateResponseTime(startTime),
      status: '500',
      endpoint: '/api/customers',
      method: 'DELETE',
    });
    
    return createCorsErrorResponse(
      error instanceof Error ? error.message : 'Internal server error',
      error instanceof Error && error.message.includes('Invalid') ? 401 : 500
    );
  }
}
