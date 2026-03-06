import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const adminRouter = createTRPCRouter({
  getDashboardStats: protectedProcedure.query(async ({ ctx }) => {
    // Cek apakah user adalah admin
    if (ctx.session?.user?.role !== "ADMIN") {
      throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
    }

    try {
      // Starting admin dashboard stats calculation
      
      // 1. Total Brands (aktif)
      const totalBrands = await ctx.db.brand.count({
        where: { isActive: true }
      });
      // Total brands calculated

      // 2. External Users (brand managers only, EXCLUDING admin users)
      // Admin users tidak dihitung karena mereka adalah internal platform
      const totalUsers = await ctx.db.user.count({
        where: { role: "BRAND_MANAGER" } // Hanya brand managers, bukan admin
      });
      // Total external users calculated

      // 3. Monthly Revenue (dari billing bulan ini)
      const currentMonth = new Date();
      const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
      const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

      // Hitung tanggal untuk bulan lalu (untuk trend calculation)
      const lastMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
      const endOfLastMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 0);

      // Monthly Revenue (dari billing bulan ini)
      // Berdasarkan debug output, status yang benar adalah 'PAID' (uppercase)
      const monthlyRevenue = await ctx.db.billing.aggregate({
        where: {
          paidAt: {
            gte: startOfMonth,
            lte: endOfMonth
          },
          status: "PAID" // Status yang benar berdasarkan debug output
        },
        _sum: { amountPaid: true }
      });
      // Monthly revenue calculated

      // 4. API Calls Today - dari AuditLog dengan type API_CALLS
      // Setiap kali API dipanggil, sistem akan membuat record di AuditLog:
      // await ctx.db.auditLog.create({
      //   data: {
      //     userId: "user-id",
      //     action: "API_CALL",
      //     description: "Virtual Try-On API called",
      //     type: "API_CALLS",
      //     ipAddress: "192.168.1.1",
      //     userAgent: "Mozilla/5.0..."
      //   }
      // });
      
      const today = new Date();
      const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

      // Coba hitung dari AuditLog dulu, jika kosong gunakan fallback
      let apiCallsToday = 0;
      try {
        apiCallsToday = await ctx.db.auditLog.count({
          where: {
            type: "API_CALLS",
            createdAt: {
              gte: startOfDay,
              lt: endOfDay
            }
          }
        });
        // API calls today from AuditLog
      } catch (error) {
        // AuditLog query failed, using fallback
        // Fallback: hitung dari FeatureUsage jika AuditLog gagal
        try {
          const fallbackApiCalls = await ctx.db.featureUsage.aggregate({
            where: {
              createdAt: {
                gte: startOfDay,
                lt: endOfDay
              }
            },
            _sum: { usageCount: true }
          });
          apiCallsToday = fallbackApiCalls._sum.usageCount || 0;
          // API calls today from FeatureUsage fallback
        } catch (fallbackError) {
          // Fallback also failed
          apiCallsToday = 0; // Default value
        }
      }

      // Hitung trend untuk API Calls (bulan ini vs bulan lalu)
      let apiCallsLastMonth = 0;
      try {
        // Coba dari AuditLog dulu
        apiCallsLastMonth = await ctx.db.auditLog.count({
          where: {
            type: "API_CALLS",
            createdAt: {
              gte: lastMonth,
              lte: endOfLastMonth
            }
          }
        });
        // API calls last month from AuditLog
      } catch (error) {
        // AuditLog last month query failed, using fallback
        // Fallback: hitung dari FeatureUsage
        try {
          const fallbackApiCallsLastMonth = await ctx.db.featureUsage.aggregate({
            where: {
              createdAt: {
                gte: lastMonth,
                lte: endOfLastMonth
              }
            },
            _sum: { usageCount: true }
          });
          apiCallsLastMonth = fallbackApiCallsLastMonth._sum.usageCount || 0;
          // API calls last month from FeatureUsage fallback
        } catch (fallbackError) {
          // Fallback last month also failed
          apiCallsLastMonth = 0;
        }
      }

      // Hitung API calls trend
      const apiCallsTrend = apiCallsLastMonth > 0 
        ? ((apiCallsToday - apiCallsLastMonth) / apiCallsLastMonth) * 100
        : 0;
      
      // API calls trend calculated

      // 5. Trend data (bandingkan dengan bulan sebelumnya)
      const lastMonthRevenue = await ctx.db.billing.aggregate({
        where: {
          paidAt: {
            gte: lastMonth,
            lte: endOfLastMonth
          },
          status: "PAID" // Status yang sama dengan monthly revenue
        },
        _sum: { amountPaid: true }
      });

      const lastMonthBrands = await ctx.db.brand.count({
        where: {
          createdAt: {
            gte: lastMonth,
            lte: endOfLastMonth
          }
        }
      });

      // Hitung trend untuk External Users (brand managers)
      // Membandingkan jumlah brand managers bulan ini vs bulan lalu
      const lastMonthUsers = await ctx.db.user.count({
        where: { 
          role: "BRAND_MANAGER",
          createdAt: {
            gte: lastMonth,
            lte: endOfLastMonth
          }
        }
      });

      // Hitung trend percentage
      const revenueTrend = lastMonthRevenue._sum.amountPaid 
        ? ((monthlyRevenue._sum.amountPaid || 0) - lastMonthRevenue._sum.amountPaid) / lastMonthRevenue._sum.amountPaid * 100
        : 0;

      const brandsTrend = lastMonthBrands 
        ? ((totalBrands - lastMonthBrands) / lastMonthBrands) * 100
        : 0;

      const usersTrend = lastMonthUsers 
        ? ((totalUsers - lastMonthUsers) / lastMonthUsers) * 100
        : 0;

      // Monthly comparison data calculated

      // 6. Role-based user counts
      const adminUsers = await ctx.db.user.count({
        where: { role: "ADMIN" }
      });

      const brandManagers = await ctx.db.user.count({
        where: { role: "BRAND_MANAGER" }
      });

      // Hitung total team members dari TeamUser yang terkait dengan brand
      const totalTeamMembers = await ctx.db.teamUser.count({
        where: {
          team: {
            brandId: { not: null } // Hanya team yang terkait dengan brand
          }
        }
      });

      // 7. Security stats
      // Hitung 2FA hanya dari user non-admin (BRAND_MANAGER dan team members)
      const nonAdminUsersWith2FA = await ctx.db.user.count({
        where: { 
          twoFactorEnabled: true,
          role: { not: "ADMIN" }
        }
      });

      const totalNonAdminUsers = brandManagers + totalTeamMembers;
      const twoFactorPercentage = totalNonAdminUsers > 0 ? (nonAdminUsersWith2FA / totalNonAdminUsers) * 100 : 0;

      // Hitung security metrics lainnya
      const usersWithLoginNotification = await ctx.db.user.count({
        where: { 
          loginNotificationEnabled: true,
          role: { not: "ADMIN" }
        }
      });

      const loginNotificationPercentage = totalNonAdminUsers > 0 ? (usersWithLoginNotification / totalNonAdminUsers) * 100 : 0;

      // Check recent security events
      const recentSecurityEvents = await ctx.db.auditLog.count({
        where: {
          type: "SECURITY",
          createdAt: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
          }
        }
      });

      const result = {
        // Main stats untuk 4 card
        totalBrands: {
          value: totalBrands,
          trend: { value: Math.round(brandsTrend * 10) / 10, isPositive: brandsTrend >= 0 }
        },
        activeUsers: {
          value: totalUsers,
          trend: { value: Math.round(usersTrend * 10) / 10, isPositive: usersTrend >= 0 }
        },
        monthlyRevenue: {
          value: monthlyRevenue._sum.amountPaid || 0,
          trend: { value: Math.round(revenueTrend * 10) / 10, isPositive: revenueTrend >= 0 }
        },
        apiCallsToday: {
          value: apiCallsToday || 0,
          trend: { value: Math.round(apiCallsTrend * 10) / 10, isPositive: apiCallsTrend >= 0 }
        },
        
        // Additional stats untuk section lainnya
        roleStats: {
          adminUsers,
          brandManagers,
          totalTeamMembers,
          totalExternalUsers: brandManagers + totalTeamMembers
        },
        securityStats: {
          twoFactorPercentage: Math.round(twoFactorPercentage * 10) / 10,
          twoFactorEnabled: nonAdminUsersWith2FA,
          totalNonAdminUsers,
          loginNotificationPercentage: Math.round(loginNotificationPercentage * 10) / 10,
          loginNotificationEnabled: usersWithLoginNotification,
          recentSecurityEvents,
          gdprCompliant: true,
          dataRetention: "7 days"
        }
      };

      // Final dashboard stats result calculated
      return result;
    } catch (error) {
      console.error("Error fetching admin dashboard stats:", error);
      throw new TRPCError({ 
        code: "INTERNAL_SERVER_ERROR", 
        message: "Failed to fetch dashboard statistics" 
      });
    }
  }),

  getActiveBrands: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.session?.user?.role !== "ADMIN") {
      throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
    }

    try {
      const activeBrands = await ctx.db.brand.findMany({
        where: { isActive: true },
        include: {
          user: {
            select: {
              name: true,
              email: true
            }
          }
        },
        orderBy: { createdAt: "desc" },
        take: 10
      });

      // Get subscription data for each brand's user
      const brandsWithSubscriptions = await Promise.all(
        activeBrands.map(async (brand) => {
          const subscription = await ctx.db.subscription.findFirst({
            where: { 
              userId: brand.userId,
              status: "ACTIVE"
            },
            include: {
              plan: {
                select: {
                  name: true,
                  price: true
                }
              }
            }
          });

          return {
            id: brand.id,
            name: brand.name,
            plan: subscription?.plan?.name || "No Plan",
            users: 1, // Placeholder - bisa dihitung dari team members
            status: subscription?.status || "INACTIVE",
            revenue: subscription?.plan?.price || 0,
            owner: brand.user.name,
            createdAt: brand.createdAt
          };
        })
      );

      return brandsWithSubscriptions;
    } catch (error) {
      console.error("Error fetching active brands:", error);
      throw new TRPCError({ 
        code: "INTERNAL_SERVER_ERROR", 
        message: "Failed to fetch active brands" 
      });
    }
  }),

  getSystemAlerts: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.session?.user?.role !== "ADMIN") {
      throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
    }

    try {
      const alerts = [];
      const now = new Date();
      const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

      // 1. Check for payment failures
      const failedPayments = await ctx.db.billing.count({
        where: {
          statusBilling: "FAILED",
          paidAt: { gte: last24Hours }
        }
      });

      if (failedPayments > 0) {
        alerts.push({
          type: "error" as const,
          message: `${failedPayments} payment(s) failed in the last 24 hours`,
          time: "1 day ago",
          count: failedPayments
        });
      }

      // 2. Check for new brand registrations
      const newBrands = await ctx.db.brand.count({
        where: { createdAt: { gte: last24Hours } }
      });

      if (newBrands > 0) {
        alerts.push({
          type: "info" as const,
          message: `${newBrands} new brand(s) registered in the last 24 hours`,
          time: "2 hours ago",
          count: newBrands
        });
      }

      // 3. Check for subscription expirations (within 7 days)
      const expiringSubscriptions = await ctx.db.subscription.count({
        where: {
          status: "ACTIVE",
          endDate: {
            gte: now,
            lte: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
          }
        }
      });

      if (expiringSubscriptions > 0) {
        alerts.push({
          type: "warning" as const,
          message: `${expiringSubscriptions} subscription(s) expiring within 7 days`,
          time: "1 day ago",
          count: expiringSubscriptions
        });
      }

      // 4. Check for high API usage
      try {
        const highApiUsageUsers = await ctx.db.auditLog.findMany({
          where: {
            type: "API_CALLS",
            createdAt: { gte: last24Hours }
          },
          select: { userId: true }
        });

        const userApiCounts = highApiUsageUsers.reduce((acc, log) => {
          if (log.userId) {
            acc[log.userId] = (acc[log.userId] || 0) + 1;
          }
          return acc;
        }, {} as Record<string, number>);

        const highUsageUserIds = Object.entries(userApiCounts)
          .filter(([_, count]) => count > 1000)
          .map(([userId, _]) => userId);

        if (highUsageUserIds.length > 0) {
          const users = await ctx.db.user.findMany({
            where: { id: { in: highUsageUserIds } },
            include: { brand: true }
          });

          const brandNames = users.map(user => 
            user.brand?.name || user.name || "Unknown User"
          );
          
          alerts.push({
            type: "warning" as const,
            message: `High API usage detected for: ${brandNames.join(", ")}`,
            time: "5 min ago",
            count: highUsageUserIds.length
          });
        }
      } catch (error) {
        // High API usage check failed
      }

      // 5. Check for security events
      const securityEvents = await ctx.db.auditLog.count({
        where: {
          type: "SECURITY",
          createdAt: { gte: last24Hours }
        }
      });

      if (securityEvents > 0) {
        alerts.push({
          type: "warning" as const,
          message: `${securityEvents} security event(s) detected in the last 24 hours`,
          time: "1 hour ago",
          count: securityEvents
        });
      }

      // 6. Check for failed login attempts
      const failedLogins = await ctx.db.auditLog.count({
        where: {
          action: "LOGIN_FAILED",
          createdAt: { gte: last24Hours }
        }
      });

      if (failedLogins > 10) { // Only alert if more than 10 failed logins
        alerts.push({
          type: "error" as const,
          message: `${failedLogins} failed login attempts in the last 24 hours`,
          time: "1 hour ago",
          count: failedLogins
        });
      }

      // 7. Check for inactive brands (no activity in 30 days)
      const inactiveBrands = await ctx.db.brand.count({
        where: {
          isActive: true,
          updatedAt: { lt: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000) }
        }
      });

      if (inactiveBrands > 0) {
        alerts.push({
          type: "info" as const,
          message: `${inactiveBrands} brand(s) inactive for more than 30 days`,
          time: "1 week ago",
          count: inactiveBrands
        });
      }

      // Return default alert if no real alerts found
      if (alerts.length === 0) {
        alerts.push({
          type: "info" as const,
          message: "All systems operating normally",
          time: "Just now",
          count: 0
        });
      }

      return alerts;
    } catch (error) {
      console.error("Error fetching system alerts:", error);
      return [
        {
          type: "error" as const,
          message: "Failed to fetch system alerts",
          time: "Just now",
          count: 0
        }
      ];
    }
  }),

  getApiEndpoints: protectedProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(5),
      search: z.string().optional(),
      category: z.string().optional(),
      method: z.string().optional(),
      requiresAuth: z.boolean().optional(),
      isActive: z.boolean().optional()
    }))
    .query(async ({ ctx, input }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const { page, limit, search, category, method, requiresAuth, isActive } = input;
        const skip = (page - 1) * limit;

        // Build where clause
        const where: any = {};
        
        if (search) {
          where.OR = [
            { name: { contains: search, mode: 'insensitive' } },
            { endpoint: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } }
          ];
        }
        
        if (category && category !== 'all') {
          where.category = category;
        }
        
        if (method && method !== 'all') {
          where.method = method;
        }
        
        if (requiresAuth !== undefined) {
          where.requiresAuth = requiresAuth;
        }
        
        if (isActive !== undefined) {
          where.isActive = isActive;
        }

        // Get total count
        const total = await ctx.db.apiEndpoint.count({ where });

        // Get endpoints with pagination
        const endpoints = await ctx.db.apiEndpoint.findMany({
          where,
          skip,
          take: limit,
          orderBy: [
            { category: 'asc' },
            { name: 'asc' }
          ]
        });

        // Get unique categories for filter dropdown
        const categories = await ctx.db.apiEndpoint.findMany({
          select: { category: true },
          distinct: ['category'],
          orderBy: { category: 'asc' }
        });

        return {
          endpoints,
          total,
          page,
          limit,
          categories: categories.map(c => c.category)
        };
      } catch (error) {
        console.error("Error fetching API endpoints:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch API endpoints" });
      }
    }),

  getApiEndpointLogs: protectedProcedure
    .input(z.object({
      endpoint: z.string(),
      method: z.string(),
      limit: z.number().min(1).max(100).default(50),
      days: z.number().min(1).max(30).default(1) // Default 1 hari terakhir
    }))
    .query(async ({ ctx, input }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const { endpoint, method, limit, days } = input;
        
        // Hitung tanggal mulai (X hari yang lalu)
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        // Ambil logs dari auditLog berdasarkan endpoint dan method
        const logs = await ctx.db.auditLog.findMany({
          where: {
            type: "API_CALLS",
            endpoint: endpoint,
            method: method,
            createdAt: {
              gte: startDate
            }
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            brand: {
              select: {
                id: true,
                name: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          },
          take: limit
        });

        // Hitung statistik
        const totalCalls = logs.length;
        const successfulCalls = logs.filter(log => log.status === '200' || log.status === '201').length;
        const errorCalls = totalCalls - successfulCalls;
        const avgResponseTime = logs.length > 0 
          ? Math.round(logs.reduce((sum, log) => sum + (log.timeResponse || 0), 0) / logs.length)
          : 0;

        return {
          logs,
          stats: {
            totalCalls,
            successfulCalls,
            errorCalls,
            successRate: totalCalls > 0 ? Math.round((successfulCalls / totalCalls) * 100) : 0,
            avgResponseTime,
            errorRate: totalCalls > 0 ? Math.round((errorCalls / totalCalls) * 100) : 0
          }
        };
      } catch (error) {
        console.error("Error fetching API endpoint logs:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch API endpoint logs" });
      }
    }),

  getApiStats: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.session?.user?.role !== "ADMIN") {
      throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
    }

    try {
      // Get all API call logs from the last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      // Search for API calls with different possible patterns
      const apiLogs = await ctx.db.auditLog.findMany({
        where: {
          OR: [
            { type: "API_CALLS" },
            { action: "API_CALL" },
            { 
              AND: [
                { endpoint: { not: null } },
                { method: { not: null } }
              ]
            }
          ],
          createdAt: {
            gte: thirtyDaysAgo
          }
        },
        select: {
          timeResponse: true,
          status: true,
          createdAt: true,
          action: true,
          type: true,
          endpoint: true,
          method: true
        }
      });

      // Found API logs and sample processed

      // Calculate statistics
      const totalRequests = apiLogs.length;
      
      // Calculate total requests in millions (or show as thousands if less than 1M)
      let totalRequestsDisplay;
      if (totalRequests >= 1000000) {
        totalRequestsDisplay = (totalRequests / 1000000).toFixed(1);
      } else if (totalRequests >= 1000) {
        totalRequestsDisplay = (totalRequests / 1000).toFixed(1);
      } else {
        totalRequestsDisplay = totalRequests.toString();
      }
      
      // Calculate average response time
      const validResponseTimes = apiLogs.filter(log => log.timeResponse && log.timeResponse > 0);
      const avgResponseTime = validResponseTimes.length > 0 
        ? (validResponseTimes.reduce((sum, log) => sum + (log.timeResponse || 0), 0) / validResponseTimes.length / 1000).toFixed(1)
        : "0";
      
      // Calculate success rate
      const successfulRequests = apiLogs.filter(log => log.status === '200' || log.status === '201').length;
      const successRate = totalRequests > 0 ? ((successfulRequests / totalRequests) * 100).toFixed(1) : "0";

      // Get active API keys count
      const activeApiKeys = await ctx.db.apiKey.count({
        where: {
          subscription: {
            status: "ACTIVE"
          }
        }
      });

      return {
        totalRequests: totalRequestsDisplay,
        avgResponseTime: `${avgResponseTime}s`,
        successRate: `${successRate}%`,
        activeApiKeys
      };
    } catch (error) {
      console.error("Error fetching API stats:", error);
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch API stats" });
    }
  }),

  getSystemLogs: protectedProcedure
    .input(z.object({
      page: z.number().min(1).default(1),
      limit: z.number().min(1).max(100).default(5),
      search: z.string().optional(),
      type: z.string().optional(),
      action: z.string().optional(),
      days: z.number().min(1).max(90).default(7),
      userId: z.string().optional(),
      brandId: z.string().optional(),
      startDateTime: z.string().optional(),
      endDateTime: z.string().optional()
    }))
    .query(async ({ ctx, input }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const { page, limit, search, type, action, days } = input;
        const skip = (page - 1) * limit;

        // Calculate date range
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        // Build where clause
        const where: any = {};

        // Handle date filtering
        if (input.startDateTime && input.endDateTime) {
          // Use specific datetime range if provided
          where.createdAt = {
            gte: new Date(input.startDateTime),
            lte: new Date(input.endDateTime)
          };
        } else {
          // Use days filter as fallback
          where.createdAt = {
            gte: startDate
          };
        }

        // Add search filter
        if (search) {
          where.OR = [
            { action: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
            { ipAddress: { contains: search, mode: 'insensitive' } }
          ];
        }

        // Add type filter
        if (type && type !== 'all') {
          where.type = type;
        }

        // Add action filter
        if (action && action !== 'all') {
          where.action = action;
        }

        // Add user filter
        if (input.userId && input.userId !== 'all') {
          where.userId = input.userId;
        }

        // Add brand filter
        if (input.brandId && input.brandId !== 'all') {
          where.brandId = input.brandId;
        }

        // Get total count
        const total = await ctx.db.auditLog.count({ where });

        // Get logs with pagination
        const logs = await ctx.db.auditLog.findMany({
          where,
          skip,
          take: limit,
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            brand: {
              select: {
                id: true,
                name: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        });

        // Get unique types and actions for filters
        const types = await ctx.db.auditLog.findMany({
          select: { type: true },
          distinct: ['type'],
          where: where
        });

        const actions = await ctx.db.auditLog.findMany({
          select: { action: true },
          distinct: ['action'],
          where: where
        });

        return {
          logs,
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          types: types.map(t => t.type).filter(Boolean),
          actions: actions.map(a => a.action).filter(Boolean)
        };
      } catch (error) {
        console.error("Error fetching system logs:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch system logs" });
      }
    }),

  getLogStats: protectedProcedure
    .input(z.object({
      days: z.number().min(1).max(90).default(1)
    }))
    .query(async ({ ctx, input }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const { days } = input;
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        // Get logs for the specified period
        const logs = await ctx.db.auditLog.findMany({
          where: {
            createdAt: { gte: startDate }
          },
          select: {
            type: true,
            action: true,
            status: true,
            timeResponse: true
          }
        });

        // Calculate statistics
        const totalLogs = logs.length;
        
        // Count by type
        const errorLogs = logs.filter(log => 
          log.action?.includes('FAILED') || 
          log.action?.includes('ERROR') || 
          log.status === '400' || 
          log.status === '500'
        ).length;

        const warningLogs = logs.filter(log => 
          log.action?.includes('WARNING') || 
          log.action?.includes('SUSPICIOUS')
        ).length;

        const infoLogs = logs.filter(log => 
          log.action?.includes('LOGIN') || 
          log.action?.includes('SUCCESS') || 
          log.status === '200' || 
          log.status === '201'
        ).length;

        // Calculate average response time for API calls
        const apiLogs = logs.filter(log => log.timeResponse && log.timeResponse > 0);
        const avgResponseTime = apiLogs.length > 0 
          ? (apiLogs.reduce((sum, log) => sum + (log.timeResponse || 0), 0) / apiLogs.length / 1000).toFixed(1)
          : "0";

        return {
          totalLogs,
          errorLogs,
          warningLogs,
          infoLogs,
          avgResponseTime: `${avgResponseTime}s`
        };
      } catch (error) {
        console.error("Error fetching log stats:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch log stats" });
      }
    }),

  getUsers: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const users = await ctx.db.user.findMany({
          select: {
            id: true,
            name: true,
            email: true,
            role: true
          },
          orderBy: { name: 'asc' }
        });

        return { users };
      } catch (error) {
        console.error("Error fetching users:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch users" });
      }
    }),

  getBrands: protectedProcedure
    .query(async ({ ctx }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const brands = await ctx.db.brand.findMany({
          select: {
            id: true,
            name: true,
            description: true
          },
          orderBy: { name: 'asc' }
        });

        return { brands };
      } catch (error) {
        console.error("Error fetching brands:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch brands" });
      }
    }),

  getErrorSources: protectedProcedure
    .input(z.object({
      days: z.number().min(1).max(90).default(7),
      userId: z.string().optional(),
      brandId: z.string().optional(),
      startDateTime: z.string().optional(),
      endDateTime: z.string().optional()
    }))
    .query(async ({ ctx, input }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        // Build where clause for error logs
        const where: any = {};

        // Handle date filtering
        if (input.startDateTime && input.endDateTime) {
          where.createdAt = {
            gte: new Date(input.startDateTime),
            lte: new Date(input.endDateTime)
          };
        } else {
          const startDate = new Date();
          startDate.setDate(startDate.getDate() - input.days);
          where.createdAt = {
            gte: startDate
          };
        }

        // Add user filter
        if (input.userId && input.userId !== 'all') {
          where.userId = input.userId;
        }

        // Add brand filter
        if (input.brandId && input.brandId !== 'all') {
          where.brandId = input.brandId;
        }

        // Get all error logs for analysis
        const errorLogs = await ctx.db.auditLog.findMany({
          where: {
            ...where,
            OR: [
              { action: { contains: 'FAILED', mode: 'insensitive' } },
              { action: { contains: 'ERROR', mode: 'insensitive' } },
              { status: { in: ['400', '401', '403', '404', '500', '502', '503'] } }
            ]
          },
          select: {
            type: true,
            action: true,
            status: true,
            userId: true,
            brandId: true,
            endpoint: true
          }
        });

        // Analyze error sources
        const errorSources = {
          authentication: errorLogs.filter(log => 
            log.action?.includes('LOGIN') || 
            log.action?.includes('AUTH') || 
            log.status === '401' || 
            log.status === '403'
          ).length,
          apiCalls: errorLogs.filter(log => 
            log.type === 'API_CALLS' || 
            log.endpoint || 
            log.status === '400' || 
            log.status === '500'
          ).length,
          systemEvents: errorLogs.filter(log => 
            !log.action?.includes('LOGIN') && 
            !log.action?.includes('AUTH') && 
            log.type !== 'API_CALLS' && 
            !log.endpoint
          ).length,
          totalErrors: errorLogs.length
        };

        return errorSources;
      } catch (error) {
        console.error("Error fetching error sources:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to fetch error sources" });
      }
    }),

  exportLogs: protectedProcedure
    .input(z.object({
      search: z.string().optional(),
      type: z.string().optional(),
      action: z.string().optional(),
      days: z.number().min(1).max(90).default(7),
      userId: z.string().optional(),
      brandId: z.string().optional(),
      startDateTime: z.string().optional(),
      endDateTime: z.string().optional()
    }))
    .query(async ({ ctx, input }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        // Build where clause (same logic as getSystemLogs but without pagination)
        const where: any = {};

        // Handle date filtering
        if (input.startDateTime && input.endDateTime) {
          where.createdAt = {
            gte: new Date(input.startDateTime),
            lte: new Date(input.endDateTime)
          };
        } else {
          const startDate = new Date();
          startDate.setDate(startDate.getDate() - input.days);
          where.createdAt = {
            gte: startDate
          };
        }

        // Add search filter
        if (input.search) {
          where.OR = [
            { action: { contains: input.search, mode: 'insensitive' } },
            { description: { contains: input.search, mode: 'insensitive' } },
            { ipAddress: { contains: input.search, mode: 'insensitive' } }
          ];
        }

        // Add type filter
        if (input.type && input.type !== 'all') {
          where.type = input.type;
        }

        // Add action filter
        if (input.action && input.action !== 'all') {
          where.action = input.action;
        }

        // Add user filter
        if (input.userId && input.userId !== 'all') {
          where.userId = input.userId;
        }

        // Add brand filter
        if (input.brandId && input.brandId !== 'all') {
          where.brandId = input.brandId;
        }

        // Get all logs for export (no pagination)
        const logs = await ctx.db.auditLog.findMany({
          where,
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true
              }
            },
            brand: {
              select: {
                id: true,
                name: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        });

        // Transform logs for CSV export
        const exportData = logs.map(log => ({
          timestamp: log.createdAt.toISOString(),
          type: log.type || 'SYSTEM',
          action: log.action || 'UNKNOWN',
          description: log.description || log.action || '',
          user: log.user?.name || log.user?.email || 'System',
          brand: log.brand?.name || 'System',
          ipAddress: log.ipAddress || '',
          status: log.status || '',
          responseTime: log.timeResponse ? `${log.timeResponse}ms` : '',
          endpoint: log.endpoint || ''
        }));

        return {
          logs: exportData,
          total: exportData.length,
          filters: {
            search: input.search || '',
            type: input.type || 'all',
            action: input.action || 'all',
            days: input.days,
            userId: input.userId || 'all',
            brandId: input.brandId || 'all',
            startDateTime: input.startDateTime || '',
            endDateTime: input.endDateTime || ''
          }
        };
      } catch (error) {
        console.error("Error exporting logs:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to export logs" });
      }
    }),

    // ===== ADMIN PERMISSIONS =====

    // Get admin permissions for current user
    getAdminPermissions: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const adminPermissions = await ctx.db.adminPermission.findMany({
          where: {
            userId: ctx.session.user.id,
            granted: true
          },
          include: {
            grantedByUser: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          },
          orderBy: {
            permissionType: 'asc'
          }
        });

        return adminPermissions;
      } catch (error) {
        console.error("Error fetching admin permissions:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch admin permissions"
        });
      }
    }),

    // Get all admin permissions (for admin management)
    getAllAdminPermissions: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const allAdminPermissions = await ctx.db.adminPermission.findMany({
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true
              }
            },
            grantedByUser: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          },
          orderBy: [
            { user: { name: 'asc' } },
            { permissionType: 'asc' }
          ]
        });

        return allAdminPermissions;
      } catch (error) {
        console.error("Error fetching all admin permissions:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch all admin permissions"
        });
      }
    }),

    // Get admin permissions for specific user
    getUserAdminPermissions: protectedProcedure
      .input(z.object({ userId: z.string() }))
      .query(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          // Get existing permissions from database
          const existingPermissions = await ctx.db.adminPermission.findMany({
            where: {
              userId: input.userId
            },
            include: {
              grantedByUser: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            },
            orderBy: {
              permissionType: 'asc'
            }
          });

          // Define all possible admin permission types
          const allAdminPermissionTypes = [
            "DASHBOARD_VIEW",
            "BRAND_MANAGEMENT",
            "USER_ANALYTICS",
            "TECHNOLOGY_CONTROL",
            "TECHNOLOGY_MANAGEMENT",
            "BILLING_REVENUE",
            "API_MANAGEMENT",
            "SYSTEM_LOGS",
            "SECURITY_CENTER",
            "PLATFORM_SETTINGS",
            "SUPPORT_CENTER",
            "USER_MANAGEMENT"
          ];

          // Create a map of existing permissions
          const existingPermissionsMap = new Map(
            existingPermissions.map(p => [p.permissionType, p])
          );

          // Return all permission types with their status
          const allPermissions = allAdminPermissionTypes.map(permissionType => {
            const existing = existingPermissionsMap.get(permissionType);
            return existing || {
              id: null,
              userId: input.userId,
              permissionType: permissionType,
              granted: false,
              grantedBy: null,
              grantedAt: null,
              expiresAt: null,
              createdAt: null,
              updatedAt: null,
              user: null,
              grantedByUser: null
            };
          });

          return allPermissions;
        } catch (error) {
          console.error("Error fetching user admin permissions:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to fetch user admin permissions"
          });
        }
      }),

    // Grant admin permission
    grantAdminPermission: protectedProcedure
      .input(z.object({
        userId: z.string(),
        permissionType: z.enum([
          "DASHBOARD_VIEW",
          "BRAND_MANAGEMENT",
          "USER_ANALYTICS",
          "TECHNOLOGY_CONTROL",
          "TECHNOLOGY_MANAGEMENT",
          "BILLING_REVENUE",
          "API_MANAGEMENT",
          "SYSTEM_LOGS",
          "SECURITY_CENTER",
          "PLATFORM_SETTINGS",
          "SUPPORT_CENTER",
          "USER_MANAGEMENT"
        ]),
        expiresAt: z.string().optional()
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          const adminPermission = await ctx.db.adminPermission.upsert({
            where: {
              userId_permissionType: {
                userId: input.userId,
                permissionType: input.permissionType
              }
            },
            update: {
              granted: true,
              grantedBy: ctx.session.user.id,
              grantedAt: new Date(),
              expiresAt: input.expiresAt ? new Date(input.expiresAt) : null
            },
            create: {
              userId: input.userId,
              permissionType: input.permissionType,
              granted: true,
              grantedBy: ctx.session.user.id,
              expiresAt: input.expiresAt ? new Date(input.expiresAt) : null
            },
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              },
              grantedByUser: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            }
          });

          return {
            success: true,
            message: "Admin permission granted successfully",
            data: adminPermission
          };
        } catch (error) {
          console.error("Error granting admin permission:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to grant admin permission"
          });
        }
      }),

    // Revoke admin permission
    revokeAdminPermission: protectedProcedure
      .input(z.object({
        userId: z.string(),
        permissionType: z.enum([
          "DASHBOARD_VIEW",
          "BRAND_MANAGEMENT",
          "USER_ANALYTICS",
          "TECHNOLOGY_CONTROL",
          "TECHNOLOGY_MANAGEMENT",
          "BILLING_REVENUE",
          "API_MANAGEMENT",
          "SYSTEM_LOGS",
          "SECURITY_CENTER",
          "PLATFORM_SETTINGS",
          "SUPPORT_CENTER",
          "USER_MANAGEMENT"
        ])
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          const adminPermission = await ctx.db.adminPermission.upsert({
            where: {
              userId_permissionType: {
                userId: input.userId,
                permissionType: input.permissionType
              }
            },
            update: {
              granted: false,
              grantedBy: ctx.session.user.id,
              grantedAt: new Date()
            },
            create: {
              userId: input.userId,
              permissionType: input.permissionType,
              granted: false,
              grantedBy: ctx.session.user.id
            },
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              },
              grantedByUser: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            }
          });

          return {
            success: true,
            message: "Admin permission revoked successfully",
            data: adminPermission
          };
        } catch (error) {
          console.error("Error revoking admin permission:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to revoke admin permission"
          });
        }
      }),

    // ===== USER PERMISSIONS =====

    // Get user permissions for team
    getUserPermissions: protectedProcedure
      .input(z.object({ teamId: z.string() }))
      .query(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          const userPermissions = await ctx.db.userPermission.findMany({
            where: {
              teamId: input.teamId
            },
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  role: true
                }
              },
              team: {
                select: {
                  id: true,
                  name: true
                }
              },
              grantedByUser: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            },
            orderBy: [
              { user: { name: 'asc' } },
              { permissionType: 'asc' }
            ]
          });

          return userPermissions;
        } catch (error) {
          console.error("Error fetching user permissions:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to fetch user permissions"
          });
        }
      }),

    // Get all user permissions (for user management)
    getAllUserPermissions: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const allUserPermissions = await ctx.db.userPermission.findMany({
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true
              }
            },
            team: {
              select: {
                id: true,
                name: true
              }
            },
            grantedByUser: {
              select: {
                id: true,
                name: true,
                email: true
              }
            }
          },
          orderBy: [
            { user: { name: 'asc' } },
            { team: { name: 'asc' } },
            { permissionType: 'asc' }
          ]
        });

        return allUserPermissions;
      } catch (error) {
        console.error("Error fetching all user permissions:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch all user permissions"
        });
      }
    }),

    // Get specific user permissions
    getSpecificUserPermissions: protectedProcedure
      .input(z.object({ userId: z.string(), teamId: z.string() }))
      .query(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          // Get existing permissions from database
          const existingPermissions = await ctx.db.userPermission.findMany({
            where: {
              userId: input.userId,
              teamId: input.teamId
            },
            include: {
              grantedByUser: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            },
            orderBy: {
              permissionType: 'asc'
            }
          });

          // Define all possible permission types
          const allPermissionTypes = [
            "VIEW_PRODUCTS",
            "EDIT_PRODUCTS", 
            "VIEW_BILLING",
            "EDIT_BILLING",
            "VIEW_TEAM",
            "EDIT_TEAM",
            "VIEW_ANALYTICS",
            "EDIT_ANALYTICS",
            "VIEW_SETTINGS",
            "EDIT_SETTINGS"
          ];

          // Create a map of existing permissions
          const existingPermissionsMap = new Map(
            existingPermissions.map(p => [p.permissionType, p])
          );

          // Return all permission types with their status
          const allPermissions = allPermissionTypes.map(permissionType => {
            const existing = existingPermissionsMap.get(permissionType);
            return existing || {
              id: null,
              userId: input.userId,
              teamId: input.teamId,
              permissionType: permissionType,
              granted: false,
              grantedBy: null,
              grantedAt: null,
              expiresAt: null,
              createdAt: null,
              updatedAt: null,
              user: null,
              team: null,
              grantedByUser: null
            };
          });

          return allPermissions;
        } catch (error) {
          console.error("Error fetching specific user permissions:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to fetch specific user permissions"
          });
        }
      }),

    // Grant user permission
    grantUserPermission: protectedProcedure
      .input(z.object({
        userId: z.string(),
        teamId: z.string(),
        permissionType: z.enum([
          "VIEW_PRODUCTS",
          "EDIT_PRODUCTS",
          "VIEW_BILLING",
          "EDIT_BILLING",
          "VIEW_TEAM",
          "EDIT_TEAM",
          "VIEW_ANALYTICS",
          "EDIT_ANALYTICS",
          "VIEW_SETTINGS",
          "EDIT_SETTINGS"
        ]),
        expiresAt: z.string().optional()
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          const userPermission = await ctx.db.userPermission.upsert({
            where: {
              userId_teamId_permissionType: {
                userId: input.userId,
                teamId: input.teamId,
                permissionType: input.permissionType
              }
            },
            update: {
              granted: true,
              grantedBy: ctx.session.user.id,
              grantedAt: new Date(),
              expiresAt: input.expiresAt ? new Date(input.expiresAt) : null
            },
            create: {
              userId: input.userId,
              teamId: input.teamId,
              permissionType: input.permissionType,
              granted: true,
              grantedBy: ctx.session.user.id,
              expiresAt: input.expiresAt ? new Date(input.expiresAt) : null
            },
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              },
              team: {
                select: {
                  id: true,
                  name: true
                }
              },
              grantedByUser: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            }
          });

          return {
            success: true,
            message: "User permission granted successfully",
            data: userPermission
          };
        } catch (error) {
          console.error("Error granting user permission:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to grant user permission"
          });
        }
      }),

    // Revoke user permission
    revokeUserPermission: protectedProcedure
      .input(z.object({
        userId: z.string(),
        teamId: z.string(),
        permissionType: z.enum([
          "VIEW_PRODUCTS",
          "EDIT_PRODUCTS",
          "VIEW_BILLING",
          "EDIT_BILLING",
          "VIEW_TEAM",
          "EDIT_TEAM",
          "VIEW_ANALYTICS",
          "EDIT_ANALYTICS",
          "VIEW_SETTINGS",
          "EDIT_SETTINGS"
        ])
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          const userPermission = await ctx.db.userPermission.upsert({
            where: {
              userId_teamId_permissionType: {
                userId: input.userId,
                teamId: input.teamId,
                permissionType: input.permissionType
              }
            },
            update: {
              granted: false,
              grantedBy: ctx.session.user.id,
              grantedAt: new Date()
            },
            create: {
              userId: input.userId,
              teamId: input.teamId,
              permissionType: input.permissionType,
              granted: false,
              grantedBy: ctx.session.user.id
            },
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              },
              team: {
                select: {
                  id: true,
                  name: true
                }
              },
              grantedByUser: {
                select: {
                  id: true,
                  name: true,
                  email: true
                }
              }
            }
          });

          return {
            success: true,
            message: "User permission revoked successfully",
            data: userPermission
          };
        } catch (error) {
          console.error("Error revoking user permission:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to revoke user permission"
          });
        }
      }),

    // Get teams for specific user (admin only)
    getUserTeams: protectedProcedure
      .input(z.object({ userId: z.string() }))
      .query(async ({ ctx, input }) => {
        if (ctx.session?.user?.role !== "ADMIN") {
          throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
        }

        try {
          const teams = await ctx.db.team.findMany({
            where: {
              members: {
                some: { userId: input.userId },
              },
            },
            include: {
              members: {
                include: { user: true },
              },
              brand: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
            orderBy: {
              name: 'asc',
            },
          });

          return teams.map((team) => ({
            id: team.id,
            name: team.name,
            description: team.description,
            brand: team.brand,
            membersCount: team.members.length,
          }));
        } catch (error) {
          console.error("Error fetching user teams:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to fetch user teams"
          });
        }
      }),

    // Get all teams (admin only)
    getAllTeams: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        const teams = await ctx.db.team.findMany({
          include: {
            members: {
              include: { user: true },
            },
            brand: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: {
            name: 'asc',
          },
        });

        return teams.map((team) => ({
          id: team.id,
          name: team.name,
          description: team.description,
          brand: team.brand,
          membersCount: team.members.length,
        }));
      } catch (error) {
        console.error("Error fetching all teams:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch all teams"
        });
      }
    }),

    // Get admin analytics data (admin only)
    getAdminAnalytics: protectedProcedure
      .input(z.object({
        dateRange: z.object({
          from: z.date().optional(),
          to: z.date().optional(),
        }).optional(),
      }))
      .query(async ({ ctx, input }) => {
      if (ctx.session?.user?.role !== "ADMIN") {
        throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
      }

      try {
        // Starting admin analytics calculation

        // Set date range untuk semua queries
        let startDate: Date;
        let endDate: Date;
        
        if (input.dateRange?.from && input.dateRange?.to) {
          startDate = input.dateRange.from;
          endDate = input.dateRange.to;
        } else {
          // Default: bulan ini
          const currentMonth = new Date();
          startDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
          endDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
        }

        // Using date range for analytics

        // 1. Total API Calls (dari AuditLog dengan type API_CALLS sesuai dateRange)
        const totalApiCalls = await ctx.db.auditLog.count({
          where: {
            type: "API_CALLS",
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          }
        });
        const apiCallsTotal = totalApiCalls;
        // Total API calls calculated for date range

        // 2. Active Brands (yang dibuat dalam dateRange)
        const activeBrands = await ctx.db.brand.count({
          where: { 
            isActive: true,
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          }
        });
        // Active brands created in date range

        // 3. Monthly Revenue (dari Billing sesuai dateRange)
        const monthlyRevenue = await ctx.db.billing.aggregate({
          where: {
            paidAt: {
              gte: startDate,
              lte: endDate
            },
            status: "PAID"
          },
          _sum: { amountPaid: true }
        });
        const revenue = monthlyRevenue._sum.amountPaid || 0;
        // Revenue calculated for date range

        // 4. Platform Uptime (dari AuditLog: gagal vs berhasil API sesuai dateRange)
        const totalApiCallsAudit = await ctx.db.auditLog.count({
          where: {
            type: "API_CALLS",
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          }
        });
        
        const failedApiCalls = await ctx.db.auditLog.count({
          where: {
            type: "API_CALLS",
            action: {
              contains: "FAILED"
            },
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          }
        });
        
        let uptime: number;
        
        if (totalApiCallsAudit > 0) {
          // Ada data API calls, hitung uptime berdasarkan success rate
          const successfulApiCalls = totalApiCallsAudit - failedApiCalls;
          const successRate = (successfulApiCalls / totalApiCallsAudit) * 100;
          uptime = Math.max(95, Math.min(99.9, successRate)); // Min 95%, Max 99.9%
          
          console.log("Platform uptime calculation details:");
          console.log("- Total API calls:", totalApiCallsAudit);
          console.log("- Failed API calls:", failedApiCalls);
          console.log("- Successful API calls:", successfulApiCalls);
          console.log("- Success rate:", successRate.toFixed(2) + "%");
          console.log("- Final uptime:", uptime.toFixed(1) + "%");
        } else {
          // Tidak ada data API calls, tampilkan 0% untuk menunjukkan tidak ada data
          uptime = 0;
          console.log("No API calls data found for date range, uptime set to 0%");
        }

        // 5. Top Performing Technologies (dari DailyUsage sesuai dateRange)
        const topTechnologies = await ctx.db.dailyUsage.groupBy({
          by: ['featureGroupKey'],
          where: {
            usageDate: {
              gte: startDate,
              lte: endDate
            }
          },
          _sum: { totalUsage: true },
          orderBy: { _sum: { totalUsage: 'desc' } },
          take: 4
        });

        const technologyUsage = await Promise.all(
          topTechnologies.map(async (tech) => {
            const featureGroup = await ctx.db.featureGroup.findUnique({
              where: { key: tech.featureGroupKey },
              select: { name: true }
            });
            
            return {
              name: featureGroup?.name || tech.featureGroupKey,
              usage: tech._sum.totalUsage || 0
            };
          })
        );
        // Top technologies calculated for date range

        // 6. Brand Performance (dari brand yang dibuat dalam dateRange)
        const brandPerformance = await ctx.db.brand.findMany({
          where: { 
            isActive: true,
            createdAt: {
              gte: startDate,
              lte: endDate
            }
          },
          include: {
            user: {
              include: {
                Billing: {
                  where: {
                    status: "PAID",
                    paidAt: {
                      gte: startDate,
                      lte: endDate
                    }
                  }
                }
              }
            }
          }
        });

        // Get all active subscriptions for usage analytics
        const subscriptions = await ctx.db.subscription.findMany({
          where: { 
            status: "ACTIVE"
            // Hapus filter createdAt agar mengambil semua subscription aktif
            // untuk melihat usage mereka dalam dateRange yang dipilih
          }
        });

        const brandMetrics = brandPerformance.map(brand => {
          const totalRevenue = brand.user.Billing.reduce((sum, bill) => {
            return sum + (bill.amountPaid || 0);
          }, 0);
          
          return {
            name: brand.name,
            revenue: totalRevenue
          };
        });

        // Sort berdasarkan revenue dan ambil top 4
        const topBrands = brandMetrics
          .sort((a, b) => b.revenue - a.revenue)
          .slice(0, 4);
        
        // Top brands by revenue calculated for date range

        // 7. Usage Patterns (data real dari UsageLog sesuai dateRange)
        // Initialize usage pattern variables
        let peakHours: string;
        let mobileUsage: number;
        let apiSuccessRate: number;
        
        // Ambil data dari UsageLog sesuai dateRange untuk semua subscription aktif
        
        const usageLogData = await ctx.db.usageLog.findMany({
          where: {
            subscriptionId: { in: subscriptions.map(s => s.id) },
            usageDate: { 
              gte: startDate,
              lte: endDate
            }
          },
          orderBy: { usageDate: 'asc' }
        });
        
        console.log("UsageLog data found:", usageLogData.length, "records for date range");
        
        // Debug: tampilkan sample data jika ada
        if (usageLogData.length > 0) {
          console.log("Sample UsageLog records:", usageLogData.slice(0, 3).map(log => ({
            id: log.id,
            subscriptionId: log.subscriptionId,
            usageDate: log.usageDate,
            deviceType: log.deviceType,
            statusCode: log.statusCode,
            featureGroupKey: log.featureGroupKey
          })));
        }
        
        if (usageLogData.length > 0) {
          // Hitung peak hours berdasarkan jam dengan usage tertinggi
          const hourlyUsage = new Array(24).fill(0);
          usageLogData.forEach(usage => {
            const hour = usage.usageDate.getHours();
            hourlyUsage[hour] += 1; // Count per log entry
          });
          
          const peakHourIndex = hourlyUsage.indexOf(Math.max(...hourlyUsage));
          peakHours = `${peakHourIndex.toString().padStart(2, '0')}:00 - ${((peakHourIndex + 2) % 24).toString().padStart(2, '0')}:00`;
          
          // Hitung mobile usage dari data real device type
          const mobileLogs = usageLogData.filter(usage => usage.deviceType === 'mobile').length;
          const desktopLogs = usageLogData.filter(usage => usage.deviceType === 'desktop').length;
          const tabletLogs = usageLogData.filter(usage => usage.deviceType === 'tablet').length;
          const totalLogs = usageLogData.length;
          
          mobileUsage = totalLogs > 0 ? Math.round((mobileLogs / totalLogs) * 100) : 65;
          
          // API success rate dari data real statusCode
          const successfulLogs = usageLogData.filter(usage => usage.statusCode === 200).length;
          apiSuccessRate = totalLogs > 0 ? (successfulLogs / totalLogs) * 100 : uptime;
          
          console.log("Usage patterns calculated from UsageLog data for date range:", {
            peakHours,
            mobileUsage: `${mobileUsage}%`,
            apiSuccessRate: `${apiSuccessRate.toFixed(1)}%`,
            totalLogs,
            mobileLogs,
            desktopLogs,
            tabletLogs,
            successfulLogs,
            failedLogs: totalLogs - successfulLogs
          });
        } else {
          // Ketika tidak ada data UsageLog, tampilkan nilai yang menunjukkan tidak ada data
          peakHours = "No data available";
          mobileUsage = 0; // 0% karena tidak ada data
          apiSuccessRate = 0; // 0% karena tidak ada data
          
          console.log("No UsageLog data found for date range, showing no data indicators");
          console.log("Available subscriptions for UsageLog:", subscriptions.map(s => ({ id: s.id, status: s.status })));
        }

        return {
          platformStats: {
            totalApiCalls: apiCallsTotal,
            activeBrands,
            monthlyRevenue: revenue,
            platformUptime: uptime
          },
          topTechnologies: technologyUsage,
          brandPerformance: topBrands,
          usagePatterns: {
            peakHours: peakHours,
            mobileUsage,
            apiSuccessRate
          }
        };

      } catch (error) {
        console.error("Error calculating admin analytics:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to calculate admin analytics"
        });
      }
    }),

});
