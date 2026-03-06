import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const productsRouter = createTRPCRouter({
  // Get all products for the current user's subscription with pagination and filters
  getMyProducts: protectedProcedure
    .input(
      z.object({
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(50).default(5),
        category: z.string().optional(),
        search: z.string().optional(),
        sortBy: z.enum(["name", "sales", "rating", "price", "tryOnRate", "conversionRate"]).default("sales"),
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

    if (input.category) {
      whereClause.category = input.category;
    }

    if (input.search) {
      whereClause.OR = [
        { name: { contains: input.search, mode: "insensitive" } },
        { category: { contains: input.search, mode: "insensitive" } },
      ];
    }

    // Build order by clause
    const orderByClause: any = {};
    orderByClause[input.sortBy] = input.sortOrder;

    // Get total count for pagination
    const totalCount = await ctx.db.product.count({
      where: whereClause,
    });

    // Calculate pagination
    const skip = (input.page - 1) * input.limit;
    const totalPages = Math.ceil(totalCount / input.limit);

    // Get products with pagination
    const products = await ctx.db.product.findMany({
      where: whereClause,
      include: {
        usages: {
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
            },
          },
        },
      },
      orderBy: orderByClause,
      skip: skip,
      take: input.limit,
    });

    // Calculate additional metrics for each product
    const productsWithMetrics = products.map((product) => {
      const views = product.usages.filter(u => u.eventType === "view").length;
      const tryOns = product.usages.filter(u => u.eventType === "try_on").length;
      const purchases = product.usages.filter(u => u.eventType === "purchase").length;

      // Calculate real try-on rate and conversion rate from usage data
      const realTryOnRate = views > 0 ? (tryOns / views) * 100 : 0;
      const realConversionRate = tryOns > 0 ? (purchases / tryOns) * 100 : 0;

      return {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        stock: product.stock,
        sales: product.sales,
        rating: product.rating,
        tryOnRate: realTryOnRate > 0 ? realTryOnRate : product.tryOnRate,
        conversionRate: realConversionRate > 0 ? realConversionRate : product.conversionRate,
        views: views,
        tryOns: tryOns,
        purchases: purchases,
      };
    });

    return {
      products: productsWithMetrics,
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

  // Get product performance statistics (GLOBAL - not affected by pagination or filters)
  getProductStats: protectedProcedure.query(async ({ ctx }) => {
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

    // Get ALL products for this subscription (GLOBAL STATS - not paginated)
    const products = await ctx.db.product.findMany({
      where: {
        subscriptionId: subscription.id,
      },
      include: {
        usages: {
          where: {
            createdAt: {
              gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
            },
          },
        },
      },
    });

    // Calculate overall statistics from ALL products (GLOBAL)
    const totalProducts = products.length;
    const totalSales = products.reduce((sum, product) => sum + product.sales, 0);
    const totalRevenue = products.reduce((sum, product) => sum + (product.sales * product.price), 0);
    const avgRating = products.length > 0 
      ? products.reduce((sum, product) => sum + product.rating, 0) / products.length 
      : 0;

    // Calculate best sellers (products with significant sales performance)
    // Option 1: Products with sales above 75th percentile
    const salesValues = products.map(p => p.sales).sort((a, b) => a - b);
    const percentile75 = salesValues.length > 0 ? salesValues[Math.floor(salesValues.length * 0.75)] : 0;
    const bestSellers = products.filter(product => product.sales >= percentile75).length;

    // Calculate category performance
    const categoryStats = new Map();
    products.forEach(product => {
      const category = product.category;
      const revenue = product.sales * product.price;
      
      if (categoryStats.has(category)) {
        const existing = categoryStats.get(category);
        categoryStats.set(category, {
          sales: existing.sales + revenue,
          count: existing.count + 1,
        });
      } else {
        categoryStats.set(category, {
          sales: revenue,
          count: 1,
        });
      }
    });

    const topCategories = Array.from(categoryStats.entries())
      .map(([category, stats]) => ({
        category,
        sales: stats.sales,
        count: stats.count,
      }))
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 4);

    // Calculate AI technology impact from ALL products (GLOBAL)
    const totalViews = products.reduce((sum, product) => 
      sum + product.usages.filter(u => u.eventType === "view").length, 0);
    const totalTryOns = products.reduce((sum, product) => 
      sum + product.usages.filter(u => u.eventType === "try_on").length, 0);
    const totalPurchases = products.reduce((sum, product) => 
      sum + product.usages.filter(u => u.eventType === "purchase").length, 0);

    const overallTryOnRate = totalViews > 0 ? (totalTryOns / totalViews) * 100 : 0;
    const overallConversionRate = totalTryOns > 0 ? (totalPurchases / totalTryOns) * 100 : 0;

    return {
      totalProducts,
      bestSellers,
      avgRating: Math.round(avgRating * 10) / 10,
      totalSales: Math.round(totalRevenue),
      topCategories,
      aiImpact: {
        virtualTryOn: Math.round(overallTryOnRate),
        conversionRate: Math.round(overallConversionRate),
        totalViews,
        totalTryOns,
        totalPurchases,
      },
    };
  }),

  // Get available categories for filtering
  getCategories: protectedProcedure.query(async ({ ctx }) => {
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

    // Get unique categories
    const categories = await ctx.db.product.findMany({
      where: {
        subscriptionId: subscription.id,
      },
      select: {
        category: true,
      },
      distinct: ["category"],
      orderBy: {
        category: "asc",
      },
    });

    return categories.map(cat => cat.category);
  }),

  // === TEAM-BASED PRODUCT QUERIES ===

  // Get team products for the current team's subscription with pagination and filters
  getTeamProducts: protectedProcedure
    .input(
      z.object({
        teamId: z.string(),
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(50).default(5),
        category: z.string().optional(),
        search: z.string().optional(),
        sortBy: z.enum(["name", "sales", "rating", "price", "tryOnRate", "conversionRate"]).default("sales"),
        sortOrder: z.enum(["asc", "desc"]).default("desc"),
      })
    )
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

      // Build where clause for filtering
      const whereClause: any = {
        subscriptionId: subscription.id,
      };

      if (input.category) {
        whereClause.category = input.category;
      }

      if (input.search) {
        whereClause.OR = [
          { name: { contains: input.search, mode: "insensitive" } },
          { category: { contains: input.search, mode: "insensitive" } },
        ];
      }

      // Build order by clause
      const orderByClause: any = {};
      orderByClause[input.sortBy] = input.sortOrder;

      // Get total count for pagination
      const totalCount = await ctx.db.product.count({
        where: whereClause,
      });

      // Calculate pagination
      const skip = (input.page - 1) * input.limit;
      const totalPages = Math.ceil(totalCount / input.limit);

      // Get products with pagination
      const products = await ctx.db.product.findMany({
        where: whereClause,
        include: {
          usages: {
            where: {
              createdAt: {
                gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
              },
            },
          },
        },
        orderBy: orderByClause,
        skip: skip,
        take: input.limit,
      });

      // Calculate additional metrics for each product
      const productsWithMetrics = products.map((product) => {
        const views = product.usages.filter(u => u.eventType === "view").length;
        const tryOns = product.usages.filter(u => u.eventType === "try_on").length;
        const purchases = product.usages.filter(u => u.eventType === "purchase").length;

        // Calculate real try-on rate and conversion rate from usage data
        const realTryOnRate = views > 0 ? (tryOns / views) * 100 : 0;
        const realConversionRate = tryOns > 0 ? (purchases / tryOns) * 100 : 0;

        return {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          stock: product.stock,
          sales: product.sales,
          rating: product.rating,
          tryOnRate: realTryOnRate > 0 ? realTryOnRate : product.tryOnRate,
          conversionRate: realConversionRate > 0 ? realConversionRate : product.conversionRate,
          views: views,
          tryOns: tryOns,
          purchases: purchases,
        };
      });

      return {
        products: productsWithMetrics,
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

  // Get team product performance statistics (GLOBAL - not affected by pagination or filters)
  getTeamProductStats: protectedProcedure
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

      // Get ALL products for this subscription (GLOBAL STATS - not paginated)
      const products = await ctx.db.product.findMany({
        where: {
          subscriptionId: subscription.id,
        },
        include: {
          usages: {
            where: {
              createdAt: {
                gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
              },
            },
          },
        },
      });

      // Calculate overall statistics from ALL products (GLOBAL)
      const totalProducts = products.length;
      const totalSales = products.reduce((sum, product) => sum + product.sales, 0);
      const totalRevenue = products.reduce((sum, product) => sum + (product.sales * product.price), 0);
      const avgRating = products.length > 0 
        ? products.reduce((sum, product) => sum + product.rating, 0) / products.length 
        : 0;

      // Calculate best sellers (products with significant sales performance)
      const salesValues = products.map(p => p.sales).sort((a, b) => a - b);
      const percentile75 = salesValues.length > 0 ? salesValues[Math.floor(salesValues.length * 0.75)] : 0;
      const bestSellers = products.filter(product => product.sales >= percentile75).length;

      // Calculate category performance
      const categoryStats = new Map();
      products.forEach(product => {
        const category = product.category;
        const revenue = product.sales * product.price;
        
        if (categoryStats.has(category)) {
          const existing = categoryStats.get(category);
          categoryStats.set(category, {
            sales: existing.sales + revenue,
            count: existing.count + 1,
          });
        } else {
          categoryStats.set(category, {
            sales: revenue,
            count: 1,
          });
        }
      });

      const topCategories = Array.from(categoryStats.entries())
        .map(([category, stats]) => ({
          category,
          sales: stats.sales,
          count: stats.count,
        }))
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 4);

      // Calculate AI technology impact from ALL products (GLOBAL)
      const totalViews = products.reduce((sum, product) => 
        sum + product.usages.filter(u => u.eventType === "view").length, 0);
      const totalTryOns = products.reduce((sum, product) => 
        sum + product.usages.filter(u => u.eventType === "try_on").length, 0);
      const totalPurchases = products.reduce((sum, product) => 
        sum + product.usages.filter(u => u.eventType === "purchase").length, 0);

      const overallTryOnRate = totalViews > 0 ? (totalTryOns / totalViews) * 100 : 0;
      const overallConversionRate = totalTryOns > 0 ? (totalPurchases / totalTryOns) * 100 : 0;

      return {
        totalProducts,
        bestSellers,
        avgRating: Math.round(avgRating * 10) / 10,
        totalSales: Math.round(totalRevenue),
        topCategories,
        aiImpact: {
          virtualTryOn: Math.round(overallTryOnRate),
          conversionRate: Math.round(overallConversionRate),
          totalViews,
          totalTryOns,
          totalPurchases,
        },
      };
    }),

  // Get team available categories for filtering
  getTeamCategories: protectedProcedure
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

      // Get unique categories
      const categories = await ctx.db.product.findMany({
        where: {
          subscriptionId: subscription.id,
        },
        select: {
          category: true,
        },
        distinct: ["category"],
        orderBy: {
          category: "asc",
        },
      });

      return categories.map(cat => cat.category);
    }),
});
