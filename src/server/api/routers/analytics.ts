import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";

export const analyticsRouter = createTRPCRouter({
    getConversionMetrics: protectedProcedure.query(async ({ ctx }) => {
        const purchases = await ctx.db.billing.aggregate({
            _sum: { amountPaid: true },
        });

        const totalTryOnUsage = await ctx.db.featureUsage.aggregate({
            where: { featureGroupKey: 'virtual_tryon' }, // Sesuaikan key
            _sum: { usageCount: true },
        });

        const conversionRate = (purchases._sum.amountPaid ?? 0) /
            ((totalTryOnUsage._sum.usageCount ?? 1) * 100); // Contoh rasio

        return {
            totalRevenue: purchases._sum.amountPaid,
            totalTryOnUsage: totalTryOnUsage._sum.usageCount,
            conversionRate,
        };
    }),

    // Get brand performance metrics
    getBrandPerformance: protectedProcedure
        .input(z.object({ brandId: z.string() }))
        .query(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new Error("Brand not found");
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                return {
                    totalUsage: 0,
                    activeFeatures: 0,
                    uniqueUsers: 0,
                    conversionRate: 0,
                };
            }

            // Get usage metrics
            const totalUsage = await ctx.db.featureUsage.aggregate({
                where: { subscriptionId: subscription.id },
                _sum: { usageCount: true },
            });

            // Get active features count
            const activeFeatures = await ctx.db.userFeatureUsage.count({
                where: {
                    subscriptionId: subscription.id,
                    isEnabled: true,
                },
            });

            // Get unique users (from usage logs)
            const uniqueUsers = await ctx.db.usageLog.aggregate({
                where: {
                    subscriptionId: subscription.id,
                    usageDate: {
                        gte: new Date(new Date().setMonth(new Date().getMonth() - 1)), // Last month
                    },
                },
                _count: { subscriptionId: true },
            });

            // Get conversion rate (simplified)
            const conversionRate = Math.random() * 100; // Placeholder - implement real calculation

            return {
                totalUsage: totalUsage._sum.usageCount || 0,
                activeFeatures,
                uniqueUsers: uniqueUsers._count.subscriptionId || 0,
                conversionRate: Number(conversionRate.toFixed(1)),
            };
        }),

    // Get team performance metrics
    getTeamPerformance: protectedProcedure
        .input(z.object({ teamId: z.string() }))
        .query(async ({ ctx, input }) => {
            // Get team's subscription
            const team = await ctx.db.team.findUnique({
                where: { id: input.teamId },
                include: { 
                    subscriptions: {
                        where: { status: "ACTIVE" },
                        include: { plan: true }
                    }
                }
            });

            if (!team) {
                throw new Error("Team not found");
            }

            const activeSubscription = team.subscriptions[0];
            if (!activeSubscription) {
                return {
                    totalUsage: 0,
                    activeFeatures: 0,
                    uniqueUsers: 0,
                    conversionRate: 0,
                };
            }

            // Get usage metrics
            const totalUsage = await ctx.db.featureUsage.aggregate({
                where: { subscriptionId: activeSubscription.id },
                _sum: { usageCount: true },
            });

            // Get active features count
            const activeFeatures = await ctx.db.userFeatureUsage.count({
                where: {
                    subscriptionId: activeSubscription.id,
                    isEnabled: true,
                },
            });

            // Get unique users (from usage logs)
            const uniqueUsers = await ctx.db.usageLog.aggregate({
                where: {
                    subscriptionId: activeSubscription.id,
                    usageDate: {
                        gte: new Date(new Date().setMonth(new Date().getMonth() - 1)), // Last month
                    },
                },
                _count: { subscriptionId: true },
            });

            // ✅ Calculate real conversion rate from ConversionRate table
            const conversionData = await ctx.db.conversionRate.findMany({
                where: { 
                    subscriptionId: activeSubscription.id,
                    conversionDate: {
                        gte: new Date(new Date().setMonth(new Date().getMonth() - 1)), // Last month
                    }
                }
            });

            // Calculate overall conversion rate
            let totalUsers = 0;
            let totalBuyers = 0;
            
            conversionData.forEach((conv) => {
                totalUsers += conv.totalUsers || 0;
                totalBuyers += conv.totalBuyers || 0;
            });

            // ✅ Calculate conversion rate from Product data (try-on to purchase)
            const productStats = await ctx.db.product.aggregate({
                where: { subscriptionId: activeSubscription.id },
                _sum: { 
                    sales: true,
                    tryOnRate: true 
                },
                _avg: {
                    conversionRate: true
                }
            });

            // Use product conversion rate if available, otherwise use conversion data
            let finalConversionRate = 0;
            if (productStats._avg.conversionRate && productStats._avg.conversionRate > 0) {
                finalConversionRate = productStats._avg.conversionRate;
            } else if (totalUsers > 0) {
                finalConversionRate = (totalBuyers / totalUsers) * 100;
            }

            return {
                totalUsage: totalUsage._sum.usageCount || 0,
                activeFeatures,
                uniqueUsers: uniqueUsers._count.subscriptionId || 0,
                conversionRate: Number(finalConversionRate.toFixed(1)),
            };
        }),
});
