import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const customersRouter = createTRPCRouter({
  // Get customer insights and statistics
  getCustomerStats: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    // Get user's active subscription
    const subscription = await ctx.db.subscription.findFirst({
      where: {
        userId,
        status: "ACTIVE",
        endDate: { gt: new Date() },
      },
    });

    if (!subscription) {
      throw new Error("No active subscription found");
    }

    // Get all customers for this subscription
    const customers = await ctx.db.customer.findMany({
      where: {
        subscriptionId: subscription.id,
      },
      include: {
        sessions: {
          where: {
            startTime: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
            },
          },
        },
      },
    });

    // Calculate overall statistics
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => 
      c.lastActive >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Active in last 7 days
    ).length;

    // Calculate average session duration
    const totalSessionDuration = customers.reduce((sum, customer) => sum + customer.avgSessionDuration, 0);
    const avgSessionDuration = totalCustomers > 0 ? totalSessionDuration / totalCustomers : 0;

    // Calculate return rate (customers with multiple sessions)
    const customersWithMultipleSessions = customers.filter(c => c.totalSessions > 1).length;
    const returnRate = totalCustomers > 0 ? (customersWithMultipleSessions / totalCustomers) * 100 : 0;

    // Calculate growth based on actual data (placeholder for now)
    const growth = 0;
    const activeGrowth = 0;
    const sessionGrowth = 0;
    const returnGrowth = 0;

    return {
      totalCustomers,
      activeCustomers,
      avgSessionDuration: Math.round(avgSessionDuration),
      returnRate: Math.round(returnRate * 10) / 10,
      growth,
      activeGrowth,
      sessionGrowth,
      returnGrowth,
    };
  }),

  // Get customer segmentation data
  getCustomerSegments: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    // Get user's active subscription
    const subscription = await ctx.db.subscription.findFirst({
      where: {
        userId,
        status: "ACTIVE",
        endDate: { gt: new Date() },
      },
    });

    if (!subscription) {
      throw new Error("No active subscription found");
    }

    // Get customers grouped by segment
    const customers = await ctx.db.customer.findMany({
      where: {
        subscriptionId: subscription.id,
      },
      select: {
        segment: true,
      },
    });

    // Count customers by segment
    const segmentCounts = new Map();
    customers.forEach(customer => {
      const count = segmentCounts.get(customer.segment) || 0;
      segmentCounts.set(customer.segment, count + 1);
    });

    // Create segment data based on actual customer segments
    const segments = Array.from(segmentCounts.entries()).map(([segment, count]) => ({
      title: segment,
      count: `${count} customers`,
      desc: `${count} customers in this segment`,
    }));

    return segments;
  }),

  // Get all customers for charts and detailed analysis
  getAllCustomers: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    // Get user's active subscription
    const subscription = await ctx.db.subscription.findFirst({
      where: {
        userId,
        status: "ACTIVE",
        endDate: { gt: new Date() },
      },
    });

    if (!subscription) {
      throw new Error("No active subscription found");
    }

    // Get all customers with full data
    const customers = await ctx.db.customer.findMany({
      where: {
        subscriptionId: subscription.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return customers;
  }),

  // Get detailed customer data
  getCustomers: protectedProcedure
    .input(
      z.object({
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(50).default(10),
        segment: z.string().optional(),
        search: z.string().optional(),
        sortBy: z.enum(["name", "totalSessions", "conversionRate", "lastActive"]).default("lastActive"),
        sortOrder: z.enum(["asc", "desc"]).default("desc"),
      })
    )
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      // Get user's active subscription
      const subscription = await ctx.db.subscription.findFirst({
        where: {
          userId,
          status: "ACTIVE",
          endDate: { gt: new Date() },
        },
      });

      if (!subscription) {
        throw new Error("No active subscription found");
      }

      // Build where clause for filtering
      const whereClause: any = {
        subscriptionId: subscription.id,
      };

      if (input.segment) {
        whereClause.segment = input.segment;
      }

      if (input.search) {
        whereClause.OR = [
          { name: { contains: input.search, mode: "insensitive" } },
          { email: { contains: input.search, mode: "insensitive" } },
          { location: { contains: input.search, mode: "insensitive" } },
        ];
      }

      // Build order by clause
      const orderByClause: any = {};
      orderByClause[input.sortBy] = input.sortOrder;

      // Get total count for pagination
      const totalCount = await ctx.db.customer.count({
        where: whereClause,
      });

      // Calculate pagination
      const skip = (input.page - 1) * input.limit;
      const totalPages = Math.ceil(totalCount / input.limit);

      // Get customers with pagination
      const customers = await ctx.db.customer.findMany({
        where: whereClause,
        orderBy: orderByClause,
        skip: skip,
        take: input.limit,
      });

      return {
        customers,
        pagination: {
          page: input.page,
          limit: input.limit,
          totalCount,
          totalPages,
          hasNextPage: input.page < totalPages,
          hasPrevPage: input.page > 1,
        },
      };
    }),

  // === TEAM-BASED CUSTOMER QUERIES ===

  // Get team customer insights and statistics
  getTeamCustomerStats: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      // Verify user is member of the team
      const teamMember = await ctx.db.teamUser.findFirst({
        where: {
          teamId: input.teamId,
          userId: userId,
          isActive: true
        }
      });

      if (!teamMember) {
        throw new Error("User is not a member of this team");
      }

      // Get team's subscription
      const subscription = await ctx.db.subscription.findFirst({
        where: {
          teamId: input.teamId,
          status: "ACTIVE",
          endDate: { gt: new Date() },
        },
      });

      if (!subscription) {
        throw new Error("No active subscription found for this team");
      }

      // Get all customers for this subscription
      const customers = await ctx.db.customer.findMany({
        where: {
          subscriptionId: subscription.id,
        },
        include: {
          sessions: {
            where: {
              startTime: {
                gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
              },
            },
          },
        },
      });

      // Calculate overall statistics
      const totalCustomers = customers.length;
      const activeCustomers = customers.filter(c => 
        c.lastActive >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Active in last 7 days
      ).length;

      // Calculate average session duration
      const totalSessionDuration = customers.reduce((sum, customer) => sum + customer.avgSessionDuration, 0);
      const avgSessionDuration = totalCustomers > 0 ? totalSessionDuration / totalCustomers : 0;

      // Calculate return rate (customers with multiple sessions)
      const customersWithMultipleSessions = customers.filter(c => c.totalSessions > 1).length;
      const returnRate = totalCustomers > 0 ? (customersWithMultipleSessions / totalCustomers) * 100 : 0;

      // Calculate growth based on actual data (placeholder for now)
      const growth = 0;
      const activeGrowth = 0;
      const sessionGrowth = 0;
      const returnGrowth = 0;

      return {
        totalCustomers,
        activeCustomers,
        avgSessionDuration: Math.round(avgSessionDuration),
        returnRate: Math.round(returnRate * 10) / 10,
        growth,
        activeGrowth,
        sessionGrowth,
        returnGrowth,
      };
    }),

  // Get team customer segmentation data
  getTeamCustomerSegments: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      // Verify user is member of the team
      const teamMember = await ctx.db.teamUser.findFirst({
        where: {
          teamId: input.teamId,
          userId: userId,
          isActive: true
        }
      });

      if (!teamMember) {
        throw new Error("User is not a member of this team");
      }

      // Get team's subscription
      const subscription = await ctx.db.subscription.findFirst({
        where: {
          teamId: input.teamId,
          status: "ACTIVE",
          endDate: { gt: new Date() },
        },
      });

      if (!subscription) {
        throw new Error("No active subscription found for this team");
      }

      // Get customers grouped by segment
      const customers = await ctx.db.customer.findMany({
        where: {
          subscriptionId: subscription.id,
        },
        select: {
          segment: true,
        },
      });

      // Count customers by segment
      const segmentCounts = new Map();
      customers.forEach(customer => {
        const count = segmentCounts.get(customer.segment) || 0;
        segmentCounts.set(customer.segment, count + 1);
      });

      // Create segment data based on actual customer segments
      const segments = Array.from(segmentCounts.entries()).map(([segment, count]) => ({
        title: segment,
        count: `${count} customers`,
        desc: `${count} customers in this segment`,
      }));

      return segments;
    }),

  // Get all team customers for charts and detailed analysis
  getTeamAllCustomers: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      // Verify user is member of the team
      const teamMember = await ctx.db.teamUser.findFirst({
        where: {
          teamId: input.teamId,
          userId: userId,
          isActive: true
        }
      });

      if (!teamMember) {
        throw new Error("User is not a member of this team");
      }

      // Get team's subscription
      const subscription = await ctx.db.subscription.findFirst({
        where: {
          teamId: input.teamId,
          status: "ACTIVE",
          endDate: { gt: new Date() },
        },
      });

      if (!subscription) {
        throw new Error("No active subscription found for this team");
      }

      // Get all customers with full data
      const customers = await ctx.db.customer.findMany({
        where: {
          subscriptionId: subscription.id,
        },
        orderBy: {
          createdAt: 'desc',
        },
      });

      return customers;
    }),
});

