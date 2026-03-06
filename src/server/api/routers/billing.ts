import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "@/server/api/trpc";

export const BillingRouter = createTRPCRouter({
  // Get revenue statistics
  getRevenueStats: publicProcedure.query(async ({ ctx }) => {
    // Get all billing records
    const billingRecords = await ctx.db.billing.findMany({
      include: {
        user: {
          include: {
            brand: true
          }
        },
        subscription: {
          include: {
            plan: true
          }
        }
      }
    });

    // Calculate total revenue
    const totalRevenue = billingRecords.reduce((sum, record) => sum + record.amountPaid, 0);

    // Get active subscriptions
    const activeSubscriptions = await ctx.db.subscription.findMany({
      where: {
        status: "ACTIVE"
      },
      include: {
        user: {
          include: {
            brand: true
          }
        },
        plan: true
      }
    });

    // Calculate paying brands (unique brands with active subscriptions)
    const payingBrands = new Set(activeSubscriptions.map(sub => sub.user.brand?.name ?? sub.user.name)).size;

    // Calculate average revenue per brand
    const avgRevenuePerBrand = payingBrands > 0 ? Math.round(totalRevenue / payingBrands) : 0;

    // Calculate growth rate (mock data for now)
    const monthlyGrowth = 15.7;

    // Get recent transactions
    const recentTransactions = await ctx.db.billing.findMany({
      take: 10,
      orderBy: {
        paidAt: 'desc'
      },
      include: {
        user: {
          include: {
            brand: true
          }
        },
        subscription: {
          include: {
            plan: true
          }
        }
      }
    });

    // Transform transactions for frontend
    const transactions = recentTransactions.map(record => ({
      id: record.id,
      brand: record.user.brand?.name ?? record.user.name,
      plan: record.subscription.plan.name,
      amount: record.amountPaid,
      status: record.status || 'paid',
      date: record.paidAt.toISOString().split('T')[0],
      paymentMethod: record.method,
      invoiceId: record.id.substring(0, 8).toUpperCase()
    }));

    return {
      totalRevenue,
      monthlyGrowth,
      payingBrands,
      avgRevenuePerBrand,
      transactions
    };
  }),

  // Get billing plans with active brands count
  getBillingPlans: publicProcedure.query(async ({ ctx }) => {
    const plans = await ctx.db.servicePlan.findMany({
      where: {
        custom: false
      },
      include: {
        planGroups: {
          include: {
            group: true
          }
        },
        planCategories: {
          include: {
            category: true
          }
        },
        planFeatures: {
          include: {
            feature: true
          }
        },
        planSubFeatures: {
          include: {
            subFeature: true
          }
        },
        planOptions: {
          include: {
            option: true
          }
        },
        planVariants: {
          include: {
            variant: true
          }
        }
      },
      orderBy: {
        number: 'asc'
      }
    });

    // Get active subscriptions for each plan
    const plansWithActiveBrands = await Promise.all(
      plans.map(async (plan) => {
        const activeSubscriptions = await ctx.db.subscription.count({
          where: {
            planId: plan.id,
            status: "ACTIVE"
          }
        });

        return {
          ...plan,
          activeBrands: activeSubscriptions
        };
      })
    );

    return plansWithActiveBrands;
  }),

  // Get all transactions with pagination
  getTransactions: publicProcedure
    .input(z.object({
      search: z.string().optional(),
      status: z.string().optional(),
      plan: z.string().optional(),
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(5)
    }))
    .query(async ({ input, ctx }) => {
      const { search, status, plan, page, limit } = input;
      const skip = (page - 1) * limit;

      const where: any = {};

      if (status && status !== 'all') {
        where.status = status;
      }

      if (plan && plan !== 'all') {
        where.subscription = {
          plan: {
            name: {
              contains: plan,
              mode: 'insensitive'
            }
          }
        };
      }

      // Get total count for pagination
      const totalCount = await ctx.db.billing.count({ where });

      // Get transactions with pagination
      const transactions = await ctx.db.billing.findMany({
        where,
        include: {
          user: {
            include: {
              brand: true
            }
          },
          subscription: {
            include: {
              plan: true
            }
          }
        },
        orderBy: {
          paidAt: 'desc'
        },
        skip,
        take: limit
      });

      // Filter by search term (after pagination for better performance)
      let filteredTransactions = transactions;
      if (search) {
        filteredTransactions = transactions.filter(transaction => 
          transaction.user.brand?.name?.toLowerCase().includes(search.toLowerCase()) ||
          transaction.user.name.toLowerCase().includes(search.toLowerCase()) ||
          transaction.id.toLowerCase().includes(search.toLowerCase())
        );
      }

      const transformedTransactions = filteredTransactions.map(record => ({
        id: record.id,
        brand: record.user.brand?.name || record.user.name,
        plan: record.subscription.plan.name,
        amount: record.amountPaid,
        status: record.status || 'paid',
        date: record.paidAt.toISOString().split('T')[0],
        paymentMethod: record.method,
        invoiceId: record.id.substring(0, 8).toUpperCase()
      }));

      return {
        transactions: transformedTransactions,
        pagination: {
          page,
          limit,
          totalCount,
          totalPages: Math.ceil(totalCount / limit),
          hasNextPage: page < Math.ceil(totalCount / limit),
          hasPrevPage: page > 1
        }
      };
    }),

  // Export revenue data without pagination
  exportRevenue: publicProcedure
    .input(z.object({
      search: z.string().optional(),
      status: z.string().optional(),
      plan: z.string().optional()
    }))
    .query(async ({ input, ctx }) => {
      const { search, status, plan } = input;

      const where: any = {};

      if (status && status !== 'all') {
        where.status = status;
      }

      if (plan && plan !== 'all') {
        where.subscription = {
          plan: {
            name: {
              contains: plan,
              mode: 'insensitive'
            }
          }
        };
      }

      // Get all transactions for export (no pagination)
      const transactions = await ctx.db.billing.findMany({
        where,
        include: {
          user: {
            include: {
              brand: true
            }
          },
          subscription: {
            include: {
              plan: true
            }
          }
        },
        orderBy: {
          paidAt: 'desc'
        }
      });

      console.log(`Found ${transactions.length} transactions for export`);
      console.log('Sample transaction structure:', transactions[0] ? {
        id: transactions[0].id,
        hasUser: !!transactions[0].user,
        hasSubscription: !!transactions[0].subscription,
        hasPlan: !!transactions[0].subscription?.plan,
        paidAt: transactions[0].paidAt,
        createdAt: transactions[0].createdAt
      } : 'No transactions found');

      // Filter by search term
      let filteredTransactions = transactions;
      if (search) {
        filteredTransactions = transactions.filter(transaction => 
          (transaction.user?.brand?.name?.toLowerCase() || '').includes(search.toLowerCase()) ||
          (transaction.user?.name?.toLowerCase() || '').includes(search.toLowerCase()) ||
          (transaction.id?.toLowerCase() || '').includes(search.toLowerCase())
        );
      }

      // Transform for CSV export with validation
      const exportData = filteredTransactions
        .filter(record => record && record.id) // Filter out invalid records
        .map(record => ({
          transactionId: record.id || 'N/A',
          brand: record.user?.brand?.name || record.user?.name || 'Unknown Brand',
          plan: record.subscription?.plan?.name || 'Unknown Plan',
          amount: record.amountPaid || 0,
          status: record.status || 'paid',
          date: record.paidAt ? record.paidAt.toISOString().split('T')[0] : 'N/A',
          paymentMethod: record.method || 'unknown',
          invoiceId: (record.id || 'N/A').substring(0, 8).toUpperCase(),
          userEmail: record.user?.email || 'No Email',
          subscriptionStatus: record.subscription?.status || 'Unknown',
          planPrice: record.subscription?.plan?.price || 0,
          createdAt: record.createdAt ? record.createdAt.toISOString() : 'N/A',
          paidAt: record.paidAt ? record.paidAt.toISOString() : 'N/A'
        }));

      // Calculate summary statistics
      const totalAmount = exportData.reduce((sum, t) => sum + t.amount, 0);
      const paidTransactions = exportData.filter(t => t.status === 'paid');
      const totalPaidAmount = paidTransactions.reduce((sum, t) => sum + t.amount, 0);
      const pendingTransactions = exportData.filter(t => t.status === 'pending');
      const failedTransactions = exportData.filter(t => t.status === 'failed');

      return {
        transactions: exportData,
        total: exportData.length,
        summary: {
          totalAmount,
          totalPaidAmount,
          totalPaidTransactions: paidTransactions.length,
          totalPendingTransactions: pendingTransactions.length,
          totalFailedTransactions: failedTransactions.length
        },
        filters: {
          search: search || '',
          status: status || 'all',
          plan: plan || 'all'
        }
      };
    })
});
