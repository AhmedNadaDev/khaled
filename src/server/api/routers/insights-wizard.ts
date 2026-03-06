import { z } from "zod"
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc"

export const insightsWizardRouter = createTRPCRouter({
  // Get insights data for user's subscribed technologies
  getWizardInsights: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    // Get user's active subscription
    const subscription = await ctx.db.subscription.findFirst({
      where: {
        userId,
        status: "ACTIVE",
        endDate: { gt: new Date() },
      },
      include: {
        plan: {
          include: {
            planFeatureGroups: {
              include: {
                group: true,
              },
            },
          },
        },
        featureUsages: {
          include: {
            group: true,
          },
        },
      },
    });

    if (!subscription) {
      throw new Error("No active subscription found");
    }

    // Get user's subscribed feature groups
    const subscribedGroups = subscription.plan.planFeatureGroups.map(pfg => pfg.group);

    // Get usage data for subscribed groups
    const groupUsageData = await Promise.all(
      subscribedGroups.map(async (group) => {
        const usage = await ctx.db.userFeatureUsage.aggregate({
          where: {
            subscriptionId: subscription.id,
            feature: {
              category: {
                groupId: group.id,
              },
            },
          },
          _sum: { usageCount: true },
        });

        const totalUsage = usage._sum.usageCount || 0;
        const groupLimit = subscription.featureUsages.find(fu => fu.groupId === group.id)?.usageLimit || 0;
        const percentage = groupLimit > 0 ? Math.round((totalUsage / groupLimit) * 100) : 0;

        return {
          id: group.id,
          name: group.name,
          key: group.key,
          usage: totalUsage,
          limit: groupLimit,
          percentage,
          isUnlimited: groupLimit === 0,
        };
      })
    );

    // Get usage trends over time (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const dailyUsageData = await ctx.db.dailyUsage.findMany({
      where: {
        subscriptionId: subscription.id,
        usageDate: { gte: thirtyDaysAgo },
      },
      orderBy: { usageDate: 'asc' },
    });

    // Group daily usage by date and technology
    const trendsData = new Map();
    dailyUsageData.forEach((day) => {
      const dateStr = day.usageDate.toISOString().split('T')[0];
      if (!trendsData.has(dateStr)) {
        trendsData.set(dateStr, {
          date: dateStr,
          totalUsage: 0,
          uniqueUsers: 0,
        });
      }
      const dayData = trendsData.get(dateStr);
      dayData.totalUsage += day.totalUsage;
      dayData.uniqueUsers += day.uniqueUsers;
    });

    // Fill missing dates with 0
    const trendsArray = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayData = trendsData.get(dateStr);
      trendsArray.push({
        date: dateStr,
        totalUsage: dayData ? dayData.totalUsage : 0,
        uniqueUsers: dayData ? dayData.uniqueUsers : 0,
      });
    }

    return {
      subscribedGroups: groupUsageData,
      usageTrends: trendsArray,
    };
  }),

  // Get detailed feature usage for technology distribution chart
  getFeatureUsageInsights: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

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

    // Get feature usage data with group information
    const featureUsageData = await ctx.db.userFeatureUsage.findMany({
      where: {
        subscriptionId: subscription.id,
      },
      include: {
        feature: {
          include: {
            category: {
              include: {
                group: true,
              },
            },
          },
        },
      },
      orderBy: { usageCount: "desc" },
    });

    // Group by technology and calculate totals
    const technologyDistribution = new Map();
    featureUsageData.forEach((usage) => {
      const groupName = usage.feature.category.group.name;
      const currentTotal = technologyDistribution.get(groupName) || 0;
      technologyDistribution.set(groupName, currentTotal + usage.usageCount);
    });

    return Array.from(technologyDistribution.entries()).map(([name, total]) => ({
      name,
      value: total,
    }));
  }),
});
