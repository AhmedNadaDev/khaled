import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";

export const notificationRouter = createTRPCRouter({
  // Get user notifications with pagination
  getUserNotifications: protectedProcedure
    .input(
      z.object({
        page: z.number().min(1).default(1),
        limit: z.number().min(1).max(50).default(10),
        read: z.boolean().optional(),
        category: z.enum([
          "API_ALERT",
          "USAGE_ALERT", 
          "BILLING_ALERT",
          "SECURITY_ALERT",
          "PRODUCT_UPDATE",
          "MARKETING",
          "SYSTEM"
        ]).optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const { page, limit, read, category } = input;
      const offset = (page - 1) * limit;

      const where = {
        userId: ctx.session.user.id,
        ...(read !== undefined && { read }),
        ...(category && { category }),
      };

      const [notifications, totalCount] = await Promise.all([
        ctx.db.notification.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip: offset,
          take: limit,
        }),
        ctx.db.notification.count({ where }),
      ]);

      const totalPages = Math.ceil(totalCount / limit);
      const hasNext = page < totalPages;
      const hasPrev = page > 1;

      return {
        notifications,
        pagination: {
          page,
          limit,
          totalCount,
          totalPages,
          hasNext,
          hasPrev,
        },
      };
    }),

  // Get unread notifications count
  getUnreadCount: protectedProcedure.query(async ({ ctx }) => {
    const count = await ctx.db.notification.count({
      where: {
        userId: ctx.session.user.id,
        read: false,
      },
    });

    return { unreadCount: count };
  }),

  // Mark notification as read
  markAsRead: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const notification = await ctx.db.notification.findFirst({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });

      if (!notification) {
        throw new Error("Notification not found");
      }

      return await ctx.db.notification.update({
        where: { id: input.id },
        data: {
          read: true,
          readAt: new Date(),
        },
      });
    }),

  // Mark all notifications as read
  markAllAsRead: protectedProcedure.mutation(async ({ ctx }) => {
    const result = await ctx.db.notification.updateMany({
      where: {
        userId: ctx.session.user.id,
        read: false,
      },
      data: {
        read: true,
        readAt: new Date(),
      },
    });

    return { updatedCount: result.count };
  }),

  // Delete notification
  deleteNotification: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const notification = await ctx.db.notification.findFirst({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });

      if (!notification) {
        throw new Error("Notification not found");
      }

      await ctx.db.notification.delete({
        where: { id: input.id },
      });

      return { success: true };
    }),

  // Delete all read notifications
  deleteAllRead: protectedProcedure.mutation(async ({ ctx }) => {
    const result = await ctx.db.notification.deleteMany({
      where: {
        userId: ctx.session.user.id,
        read: true,
      },
    });

    return { deletedCount: result.count };
  }),

    // Create notification (for admin use)
  createNotification: protectedProcedure
    .input(
      z.object({
        userId: z.string(),
        type: z.enum(["SUCCESS", "WARNING", "ERROR", "INFO"]),
        category: z.enum([
          "API_ALERT",
          "USAGE_ALERT",
          "BILLING_ALERT",
          "SECURITY_ALERT",
          "PRODUCT_UPDATE",
          "MARKETING",
          "SYSTEM"
        ]),
        title: z.string().min(1),
        message: z.string().min(1),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Check if user is admin
      const user = await ctx.db.user.findUnique({
        where: { id: ctx.session.user.id },
      });

      if (user?.role !== "ADMIN") {
        throw new Error("Unauthorized: Only admins can create notifications");
      }

      return await ctx.db.notification.create({
        data: {
          userId: input.userId,
          type: input.type,
          category: input.category,
          title: input.title,
          message: input.message,
        },
      });
    }),

  // Create test notification for all users
  createTestNotificationForAllUsers: protectedProcedure
    .input(
      z.object({
        type: z.enum(["SUCCESS", "WARNING", "ERROR", "INFO"]),
        category: z.enum([
          "API_ALERT",
          "USAGE_ALERT",
          "BILLING_ALERT",
          "SECURITY_ALERT",
          "PRODUCT_UPDATE",
          "MARKETING",
          "SYSTEM"
        ]),
        title: z.string().min(1),
        message: z.string().min(1),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Get all users
      const allUsers = await ctx.db.user.findMany({
        select: { id: true },
      });

      if (allUsers.length === 0) {
        throw new Error("No users found");
      }

      // Create notification for each user
      const notifications = await Promise.all(
        allUsers.map((user) =>
          ctx.db.notification.create({
            data: {
              userId: user.id,
              type: input.type,
              category: input.category,
              title: input.title,
              message: input.message,
            },
          })
        )
      );

      return {
        success: true,
        createdCount: notifications.length,
        message: `Created ${notifications.length} test notifications for all users`,
      };
    }),

  // Get notification statistics
  getNotificationStats: protectedProcedure.query(async ({ ctx }) => {
    const [
      totalCount,
      unreadCount,
      readCount,
      categoryStats,
    ] = await Promise.all([
      ctx.db.notification.count({
        where: { userId: ctx.session.user.id },
      }),
      ctx.db.notification.count({
        where: { userId: ctx.session.user.id, read: false },
      }),
      ctx.db.notification.count({
        where: { userId: ctx.session.user.id, read: true },
      }),
      ctx.db.notification.groupBy({
        by: ["category"],
        where: { userId: ctx.session.user.id },
        _count: { category: true },
      }),
    ]);

    return {
      totalCount,
      unreadCount,
      readCount,
      categoryStats: categoryStats.map((stat) => ({
        category: stat.category,
        count: stat._count.category,
      })),
    };
  }),

  // Get notification settings
  getNotificationSettings: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.db.user.findUnique({
      where: { id: ctx.session.user.id },
      select: {
        emailNotifications: true,
        pushNotifications: true,
        salesAlerts: true,
        weeklyReports: true,
        lowStockAlerts: true,
        emailApiAlerts: true,
        emailUsageAlerts: true,
        emailBillingAlerts: true,
        emailSecurityAlerts: true,
        emailProductUpdates: true,
        emailMarketing: true,
        pushApiAlerts: true,
        pushUsageAlerts: true,
        pushBillingAlerts: true,
        pushSecurityAlerts: true,
        webhookEnabled: true,
        webhookUrl: true,
        webhookEvents: true,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    return {
      email: {
        enabled: user.emailNotifications,
        apiAlerts: user.emailApiAlerts,
        usageAlerts: user.emailUsageAlerts,
        billingAlerts: user.emailBillingAlerts,
        securityAlerts: user.emailSecurityAlerts,
        productUpdates: user.emailProductUpdates,
        marketing: user.emailMarketing,
      },
      push: {
        enabled: user.pushNotifications,
        apiAlerts: user.pushApiAlerts,
        usageAlerts: user.pushUsageAlerts,
        billingAlerts: user.pushBillingAlerts,
        securityAlerts: user.pushSecurityAlerts,
      },
      webhook: {
        enabled: user.webhookEnabled,
        url: user.webhookUrl || "",
        events: user.webhookEvents,
      },
    };
  }),

  // Update notification settings
  updateNotificationSettings: protectedProcedure
    .input(
      z.object({
        email: z.object({
          enabled: z.boolean(),
          apiAlerts: z.boolean(),
          usageAlerts: z.boolean(),
          billingAlerts: z.boolean(),
          securityAlerts: z.boolean(),
          productUpdates: z.boolean(),
          marketing: z.boolean(),
        }),
        push: z.object({
          enabled: z.boolean(),
          apiAlerts: z.boolean(),
          usageAlerts: z.boolean(),
          billingAlerts: z.boolean(),
          securityAlerts: z.boolean(),
        }),
        webhook: z.object({
          enabled: z.boolean(),
          url: z.string().optional(),
          events: z.array(z.string()),
        }),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updateData = {
        emailNotifications: input.email.enabled,
        pushNotifications: input.push.enabled,
        emailApiAlerts: input.email.apiAlerts,
        emailUsageAlerts: input.email.usageAlerts,
        emailBillingAlerts: input.email.billingAlerts,
        emailSecurityAlerts: input.email.securityAlerts,
        emailProductUpdates: input.email.productUpdates,
        emailMarketing: input.email.marketing,
        pushApiAlerts: input.push.apiAlerts,
        pushUsageAlerts: input.push.usageAlerts,
        pushBillingAlerts: input.push.billingAlerts,
        pushSecurityAlerts: input.push.securityAlerts,
        webhookEnabled: input.webhook.enabled,
        webhookUrl: input.webhook.url,
        webhookEvents: input.webhook.events,
      };

      return await ctx.db.user.update({
        where: { id: ctx.session.user.id },
        data: updateData,
      });
    }),
});
