import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";

export const dashboardRouter = createTRPCRouter({
    getUsageStats: protectedProcedure.query(async ({ ctx }) => {
        const activeSubscriptions = await ctx.db.subscription.count({
            where: { status: 'ACTIVE' },
        });

        const totalApiCalls = await ctx.db.featureUsage.aggregate({
            _sum: { usageCount: true },
        });

        return {
            activeSubscriptions,
            totalApiCalls: totalApiCalls._sum.usageCount ?? 0,
        };
    }),

    // Get dashboard stats for current user
    getMyDashboardStats: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;

        // Get user's active subscription with all related data
        // First try to find team-based subscription, then fallback to user-based
        let subscription = await ctx.db.subscription.findFirst({
            where: {
                team: {
                    members: {
                        some: {
                            userId: userId,
                            isActive: true
                        }
                    }
                },
                status: "ACTIVE",
                endDate: { gt: new Date() },
            },
            include: {
                plan: true,
                apiKey: true,
                team: true,
                billing: {
                    orderBy: { paidAt: "desc" },
                    take: 1,
                },
                featureUsages: {
                    include: {
                        group: true,
                    },
                },
                userFeatureUsages: {
                    include: {
                        feature: {
                            include: {
                                category: true,
                            },
                        },
                    },
                },
                categoryUsages: {
                    include: {
                        category: true,
                    },
                },
            },
        });

        // If no team-based subscription found, try user-based subscription
        if (!subscription) {
            subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId,
                    status: "ACTIVE",
                    endDate: { gt: new Date() },
                },
                include: {
                    plan: true,
                    apiKey: true,
                    team: true,
                    billing: {
                        orderBy: { paidAt: "desc" },
                        take: 1,
                    },
                    featureUsages: {
                        include: {
                            group: true,
                        },
                    },
                    userFeatureUsages: {
                        include: {
                            feature: {
                                include: {
                                    category: true,
                                },
                            },
                        },
                    },
                    categoryUsages: {
                        include: {
                            category: true,
                        },
                    },
                },
            });
        }

        if (!subscription) {
            throw new Error("No active subscription found");
        }

        // Calculate total usage and limits
        let totalUsage = 0;
        let totalLimit = 0;
        let hasUnlimited = false;
        const featureGroupStats = [];

        for (const usage of subscription.featureUsages) {
            totalUsage += usage.usageCount || 0;
            
            if (usage.limit === null) {
                hasUnlimited = true;
            } else {
                totalLimit += usage.limit || 0;
            }

            featureGroupStats.push({
                name: usage.group.name,
                key: usage.group.key,
                usage: usage.usageCount || 0,
                limit: usage.limit,
                isUnlimited: usage.limit === null,
                isEnabled: usage.isEnabled,
                percentage: usage.limit ? Math.round((usage.usageCount || 0) / usage.limit * 100) : 0,
            });
        }

        // Calculate revenue from product sales (not from billing)
        const products = await ctx.db.product.findMany({
            where: { subscriptionId: subscription.id },
        });
        
        const totalRevenue = products.reduce((sum, product) => {
            return sum + (product.sales * product.price);
        }, 0);

        // Calculate conversion metrics (simplified)
        const totalBillingAmount = subscription.billing.reduce((sum, bill) => sum + (bill.amountPaid || 0), 0);
        const conversionRate = totalUsage > 0 ? Math.round((totalBillingAmount / totalUsage) * 100) / 100 : 0;

        // Get recent activities (last 7 days)


        // Calculate usage trends (last 30 days vs previous 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const sixtyDaysAgo = new Date();
        sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

        const currentPeriodUsage = await ctx.db.userFeatureUsage.aggregate({
            where: {
                subscriptionId: subscription.id,
                createdAt: { gte: thirtyDaysAgo },
            },
            _sum: { usageCount: true },
        });

        const previousPeriodUsage = await ctx.db.userFeatureUsage.aggregate({
            where: {
                subscriptionId: subscription.id,
                createdAt: { gte: sixtyDaysAgo, lt: thirtyDaysAgo },
            },
            _sum: { usageCount: true },
        });

        const currentUsage = currentPeriodUsage._sum.usageCount || 0;
        const previousUsage = previousPeriodUsage._sum.usageCount || 0;
        const usageTrend = previousUsage > 0 ? ((currentUsage - previousUsage) / previousUsage) * 100 : 0;

        return {
            subscription: {
                id: subscription.id,
                status: subscription.status,
                startDate: subscription.startDate,
                endDate: subscription.endDate,
                plan: subscription.plan,
                apiKey: subscription.apiKey,
            },
            usage: {
                total: totalUsage,
                limit: hasUnlimited ? null : totalLimit,
                hasUnlimited,
                percentage: hasUnlimited ? 0 : (totalLimit > 0 ? Math.round((totalUsage / totalLimit) * 100) : 0),
                trend: Math.round(usageTrend * 10) / 10,
            },
            featureGroups: featureGroupStats,
            metrics: {
                conversionRate,
                totalRevenue: Math.round(totalRevenue * 100) / 100, // Use product sales revenue, not billing amount
                activeFeatures: subscription.featureUsages.filter(f => f.isEnabled).length,
                totalFeatures: subscription.featureUsages.length,
            },
        };
    }),

    // Get chart data for dashboard
    getChartData: protectedProcedure.query(async ({ ctx }) => {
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

        // Get total usage for percentage calculation
        const totalUsageResult = await ctx.db.userFeatureUsage.aggregate({
            where: { subscriptionId: subscription.id },
            _sum: { usageCount: true },
        });
        const totalUsage = totalUsageResult._sum.usageCount || 0;



        // Get real conversion rate trends for last 7 days
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        // Get real conversion rate data from ConversionRate table
        const conversionRateData = await ctx.db.conversionRate.findMany({
            where: {
                subscriptionId: subscription.id,
                conversionDate: { gte: sevenDaysAgo },
            },
            orderBy: { conversionDate: 'asc' },
        });

        console.log(`📊 Found ${conversionRateData.length} conversion rate records for subscription ${subscription.id}`);

        // Use real data from database and group by date
        const groupedData = new Map();
        
        // Group data by date
        conversionRateData.forEach((day) => {
            const dateStr = day.conversionDate.toISOString().split('T')[0];
            if (groupedData.has(dateStr)) {
                // If multiple records for same date, sum them
                const existing = groupedData.get(dateStr);
                groupedData.set(dateStr, {
                    date: dateStr,
                    totalUsers: existing.totalUsers + day.totalUsers,
                    totalBuyers: existing.totalBuyers + day.totalBuyers,
                    totalUsage: existing.totalUsage + day.totalUsage,
                });
            } else {
                groupedData.set(dateStr, {
                    date: dateStr,
                    totalUsers: day.totalUsers,
                    totalBuyers: day.totalBuyers,
                    totalUsage: day.totalUsage,
                });
            }
        });
        
        // Create array for last 7 days, fill missing dates with 0
        const lineChartData = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            const dayData = groupedData.get(dateStr);
            lineChartData.push({
                date: dateStr,
                totalUsers: dayData ? dayData.totalUsers : 0,
                totalBuyers: dayData ? dayData.totalBuyers : 0,
                totalUsage: dayData ? dayData.totalUsage : 0,
            });
        }
        
        console.log(`📈 Chart data:`, lineChartData);

        // Get most used features for bar chart
        const mostUsedFeaturesForChart = await ctx.db.userFeatureUsage.findMany({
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
            take: 5,
        });

        // Calculate group totals from feature data for pie chart
        const groupTotals = new Map();
        mostUsedFeaturesForChart.forEach(feature => {
            const groupName = feature.feature.category.group.name;
            const currentTotal = groupTotals.get(groupName) || 0;
            groupTotals.set(groupName, currentTotal + feature.usageCount);
        });

        // Format data for charts
        const pieChartData = Array.from(groupTotals.entries()).map(([groupName, total], index) => ({
            name: groupName,
            value: total,
            color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][index % 5],
        }));

        const barChartData = mostUsedFeaturesForChart.map(feature => ({
            name: `${feature.feature.name} (${feature.feature.category.group.name})`,
            usage: feature.usageCount,
            percentage: totalUsage > 0 ? Math.round((feature.usageCount / totalUsage) * 100) : 0,
        }));

        return {
            pieChart: pieChartData,
            lineChart: lineChartData,
            barChart: barChartData,
        };
    }),

    // Usage analytics for current user's subscription
    getUsageAnalytics: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;

        // First try to find team-based subscription, then fallback to user-based
        let subscription = await ctx.db.subscription.findFirst({
            where: {
                team: {
                    members: {
                        some: {
                            userId: userId,
                            isActive: true
                        }
                    }
                },
                status: "ACTIVE",
                endDate: { gt: new Date() },
            },
        });

        // If no team-based subscription found, try user-based subscription
        if (!subscription) {
            subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId,
                    status: "ACTIVE",
                    endDate: { gt: new Date() },
                },
            });
        }

        if (!subscription) {
            throw new Error("No active subscription found");
        }

        // Get all time usage from dailyUsage for distribution (lifetime totals)
        const allDailyUsage = await ctx.db.dailyUsage.findMany({
            where: { subscriptionId: subscription.id },
            include: { group: true },
        });

        // Calculate lifetime totals per group for donut chart
        const groupTotalsLifetime: Record<string, { name: string; total: number }> = {};
        allDailyUsage.forEach((row) => {
            const key = row.featureGroupKey;
            const name = row.group?.name || key;
            if (!groupTotalsLifetime[key]) {
                groupTotalsLifetime[key] = { name, total: 0 };
            }
            groupTotalsLifetime[key].total += (row.totalUsage || 0);
        });

        const lifetimeTotal = Object.values(groupTotalsLifetime).reduce((s, g) => s + g.total, 0);
        const distribution = Object.entries(groupTotalsLifetime)
            .map(([key, val]) => ({
                key,
                name: val.name,
                usageCount: val.total,
                percentage: lifetimeTotal > 0 ? Math.round((val.total / lifetimeTotal) * 1000) / 10 : 0,
            }))
            .sort((a, b) => b.usageCount - a.usageCount);

        // Trend for last 14 days only
        const fourteenDaysAgo = new Date();
        fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

        const recentDailyUsage = await ctx.db.dailyUsage.findMany({
            where: {
                subscriptionId: subscription.id,
                usageDate: { gte: fourteenDaysAgo },
            },
            orderBy: { usageDate: "asc" },
        });

        const dateToTotal: Record<string, number> = {};
        recentDailyUsage.forEach((row) => {
            const d = row.usageDate.toISOString().split('T')[0];
            dateToTotal[d] = (dateToTotal[d] || 0) + (row.totalUsage || 0);
        });

        const dates: string[] = [];
        const totals: number[] = [];
        for (let i = 13; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split('T')[0];
            dates.push(key);
            totals.push(dateToTotal[key] || 0);
        }

        return {
            totalUsage: lifetimeTotal,
            distribution,
            trend: {
                dates,
                total: totals,
            },
        };
    }),

    // Get conversion and ROI analytics
    getConversionAnalytics: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;

        // First try to find team-based subscription, then fallback to user-based
        let subscription = await ctx.db.subscription.findFirst({
            where: {
                team: {
                    members: {
                        some: {
                            userId: userId,
                            isActive: true
                        }
                    }
                },
                status: "ACTIVE",
                endDate: { gt: new Date() },
            },
        });

        // If no team-based subscription found, try user-based subscription
        if (!subscription) {
            subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId,
                    status: "ACTIVE",
                    endDate: { gt: new Date() },
                },
            });
        }

        if (!subscription) {
            throw new Error("No active subscription found");
        }

        // Get conversion rate data from ConversionRate table
        const conversionRates = await ctx.db.conversionRate.findMany({
            where: { subscriptionId: subscription.id },
            include: { group: true },
        });

        // Calculate overall metrics
        let totalUsers = 0;
        let totalBuyers = 0;

        const groupConversions: Record<string, { name: string; users: number; buyers: number }> = {};

        conversionRates.forEach((conv) => {
            totalUsers += conv.totalUsers || 0;
            totalBuyers += conv.totalBuyers || 0;

            const key = conv.featureGroupKey;
            const name = conv.group?.name || key;
            if (!groupConversions[key]) {
                groupConversions[key] = { name, users: 0, buyers: 0 };
            }
            groupConversions[key].users += conv.totalUsers || 0;
            groupConversions[key].buyers += conv.totalBuyers || 0;
        });

        // Calculate revenue from product sales (not from billing)
        const products = await ctx.db.product.findMany({
            where: { subscriptionId: subscription.id },
        });
        
        const totalRevenue = products.reduce((sum, product) => {
            return sum + (product.sales * product.price);
        }, 0);

        // Calculate ROI: (AI Revenue - AI Cost) / AI Cost
        // AI Revenue = Revenue dari product sales yang menggunakan AI features
        // AI Cost = Subscription plan cost yang dibayar user
        const billingData = await ctx.db.billing.aggregate({
            where: { 
                subscriptionId: subscription.id,
                status: "PAID"
            },
            _sum: { amountPaid: true },
        });
        const aiCost = billingData._sum.amountPaid || 0;
        
        // ROI = (Keuntungan dari AI - Biaya AI) / Biaya AI × 100
        const roi = aiCost > 0 ? ((totalRevenue - aiCost) / aiCost) * 100 : 0;

        // Debug logging
        console.log(`🔍 Conversion Analytics Debug for subscription ${subscription.id}:`);
        console.log(`  - ConversionRates found: ${conversionRates.length}`);
        console.log(`  - Total Users: ${totalUsers}`);
        console.log(`  - Total Buyers: ${totalBuyers}`);
        console.log(`  - Products found: ${products.length}`);
        console.log(`  - Total Revenue from Products: $${totalRevenue}`);
        if (conversionRates.length > 0) {
            console.log(`  - Sample ConversionRate:`, conversionRates[0]);
        }
        if (products.length > 0) {
            console.log(`  - Sample Product:`, products[0]);
        }
        console.log(`  - AI Cost (Subscription): $${aiCost}`);
        console.log(`  - ROI Calculation: ($${totalRevenue} - $${aiCost}) / $${aiCost} × 100 = ${roi.toFixed(1)}%`);

        // Calculate overall conversion rate
        const overallConversionRate = totalUsers > 0 ? (totalBuyers / totalUsers) * 100 : 0;

        // Calculate average order value
        // If no buyers from ConversionRate, calculate from product sales
        let avgOrderValue = 0;
        if (totalBuyers > 0) {
            avgOrderValue = totalRevenue / totalBuyers;
        } else {
            // Fallback: calculate from products if available
            const products = await ctx.db.product.findMany({
                where: { subscriptionId: subscription.id },
            });
            if (products.length > 0) {
                const totalProductSales = products.reduce((sum, p) => sum + p.sales, 0);
                const totalProductRevenue = products.reduce((sum, p) => sum + (p.sales * p.price), 0);
                if (totalProductSales > 0) {
                    avgOrderValue = totalProductRevenue / totalProductSales;
                }
            }
        }

        // Build conversion by technology
        const conversionByTech = Object.entries(groupConversions)
            .map(([key, data]) => ({
                key,
                name: data.name,
                conversionRate: data.users > 0 ? (data.buyers / data.users) * 100 : 0,
                totalUsers: data.users,
                totalBuyers: data.buyers,
            }))
            .sort((a, b) => b.conversionRate - a.conversionRate);

        return {
            overall: {
                conversionRate: Math.round(overallConversionRate * 10) / 10,
                avgOrderValue: Math.round(avgOrderValue * 100) / 100,
                roi: Math.round(roi * 10) / 10,
                totalUsers,
                totalBuyers,
                totalRevenue: Math.round(totalRevenue * 100) / 100,
                // Tambahan detail untuk ROI breakdown
                roiBreakdown: {
                    aiRevenue: Math.round(totalRevenue * 100) / 100,
                    aiCost: Math.round(aiCost * 100) / 100,
                    netProfit: Math.round((totalRevenue - aiCost) * 100) / 100,
                    roiPercentage: Math.round(roi * 10) / 10,
                    costPerDollar: aiCost > 0 ? Math.round((aiCost / totalRevenue) * 1000) / 10 : 0, // Cost per $1 revenue
                    returnPerDollar: aiCost > 0 ? Math.round((totalRevenue / aiCost) * 100) / 100 : 0, // Return per $1 cost
                }
            },
            conversionByTech,
        };
    }),

    // User Behavior Analytics - New function
    getUserBehaviorAnalytics: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;

        // First try to find team-based subscription, then fallback to user-based
        let subscription = await ctx.db.subscription.findFirst({
            where: {
                team: {
                    members: {
                        some: {
                            userId: userId,
                            isActive: true
                        }
                    }
                },
                status: "ACTIVE",
                endDate: { gt: new Date() },
            },
        });

        // If no team-based subscription found, try user-based subscription
        if (!subscription) {
            subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId,
                    status: "ACTIVE",
                    endDate: { gt: new Date() },
                },
            });
        }

        if (!subscription) {
            throw new Error("No active subscription found");
        }

        // Get user demographics by location
        const customerLocations = await ctx.db.customer.groupBy({
            by: ['location'],
            where: { subscriptionId: subscription.id },
            _count: { location: true },
        });

        const demographics = customerLocations.map(location => ({
            location: location.location,
            count: location._count.location,
        }));

        // Get session insights
        const customers = await ctx.db.customer.findMany({
            where: { subscriptionId: subscription.id },
            select: { totalSessions: true },
        });

        const totalSessions = customers.reduce((sum, c) => sum + (c.totalSessions || 0), 0);
        const totalCustomers = customers.length;
        const avgSessionsPerCustomer = totalCustomers > 0 ? totalSessions / totalCustomers : 0;

        // Calculate return user rate (customers with >1 session)
        const returnUsers = customers.filter(c => (c.totalSessions || 0) > 1).length;
        const returnUserRate = totalCustomers > 0 ? (returnUsers / totalCustomers) * 100 : 0;

        // Get technology preferences based on conversion rates and sales volume
        const conversionRates = await ctx.db.conversionRate.findMany({
            where: { subscriptionId: subscription.id },
            include: {
                group: true
            },
        });

        // Group by feature group and calculate totals
        const groupTotals = new Map();
        conversionRates.forEach(conv => {
            const key = conv.featureGroupKey;
            const existing = groupTotals.get(key);
            
            if (existing) {
                existing.totalBuyers += conv.totalBuyers || 0;
                existing.totalUsers += conv.totalUsers || 0;
                existing.totalUsage += conv.totalUsage || 0;
                existing.records.push(conv);
            } else {
                groupTotals.set(key, {
                    key: key,
                    name: conv.group.name,
                    price: conv.group.price || 0,
                    totalBuyers: conv.totalBuyers || 0,
                    totalUsers: conv.totalUsers || 0,
                    totalUsage: conv.totalUsage || 0,
                    records: [conv]
                });
            }
        });

        // Calculate aggregated metrics and sort by total buyers
        const techPreferences = Array.from(groupTotals.values())
            .map(group => ({
                featureGroup: group.name,
                sales: group.totalBuyers,
                revenue: group.totalBuyers * group.price,
                conversionRate: group.totalUsers > 0 ? (group.totalBuyers / group.totalUsers) * 100 : 0,
                totalUsers: group.totalUsers,
                totalUsage: group.totalUsage
            }))
            .sort((a, b) => b.sales - a.sales)
            .slice(0, 5);

        // Get user engagement trends (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const dailyUsage = await ctx.db.dailyUsage.findMany({
            where: {
                subscriptionId: subscription.id,
                usageDate: { gte: thirtyDaysAgo },
            },
            orderBy: { usageDate: "asc" },
        });

        // Group by date and calculate daily totals
        const dailyTotals = new Map();
        dailyUsage.forEach(day => {
            const dateStr = day.usageDate.toISOString().split('T')[0];
            const existing = dailyTotals.get(dateStr);
            if (existing) {
                dailyTotals.set(dateStr, {
                    date: dateStr,
                    usage: existing.usage + day.totalUsage,
                });
            } else {
                dailyTotals.set(dateStr, {
                    date: dateStr,
                    usage: day.totalUsage,
                });
            }
        });

        // Fill missing dates with 0
        const engagementTrends = [];
        for (let i = 29; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            
            const dayData = dailyTotals.get(dateStr);
            engagementTrends.push({
                date: dateStr,
                usage: dayData ? dayData.usage : 0,
            });
        }

        // Calculate session metrics (simulated based on usage patterns)
        const totalUsage = dailyUsage.reduce((sum, day) => sum + day.totalUsage, 0);
        const avgSessionDuration = Math.round((totalUsage / totalSessions) * 0.5 + 2.5); // 2.5-7.5 minutes
        const pagesPerSession = Math.round((totalUsage / totalSessions) * 0.1 + 2.8); // 2.8-5.8 pages
        const bounceRate = Math.max(15, Math.min(45, 30 - (returnUserRate / 2))); // 15-45% based on return rate

        return {
            demographics,
            sessionInsights: {
                totalSessions,
                totalCustomers,
                avgSessionsPerCustomer: Math.round(avgSessionsPerCustomer * 10) / 10,
                returnUserRate: Math.round(returnUserRate * 10) / 10,
                avgSessionDuration: `${Math.floor(avgSessionDuration / 60)}m ${avgSessionDuration % 60}s`,
                pagesPerSession: Math.round(pagesPerSession * 10) / 10,
                bounceRate: Math.round(bounceRate * 10) / 10,
            },
            techPreferences,
            engagementTrends,
        };
    }),

    // Get dashboard stats for specific team
    getTeamDashboardStats: protectedProcedure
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
                include: {
                    plan: true,
                    apiKey: true,
                    team: true,
                    billing: {
                        orderBy: { paidAt: "desc" },
                        take: 1,
                    },
                    featureUsages: {
                        include: {
                            group: true,
                        },
                    },
                    userFeatureUsages: {
                        include: {
                            feature: {
                                include: {
                                    category: true,
                                },
                            },
                        },
                    },
                    categoryUsages: {
                        include: {
                            category: true,
                        },
                    },
                },
            });

            if (!subscription) {
                throw new Error("No active subscription found for this team");
            }

            // Calculate total usage and limits
            let totalUsage = 0;
            let totalLimit = 0;
            let hasUnlimited = false;
            const featureGroupStats = [];

            for (const usage of subscription.featureUsages) {
                totalUsage += usage.usageCount || 0;
                
                if (usage.limit === null) {
                    hasUnlimited = true;
                } else {
                    totalLimit += usage.limit || 0;
                }

                featureGroupStats.push({
                    name: usage.group.name,
                    key: usage.group.key,
                    usage: usage.usageCount || 0,
                    limit: usage.limit,
                    isUnlimited: usage.limit === null,
                    isEnabled: usage.isEnabled,
                    percentage: usage.limit ? Math.round((usage.usageCount || 0) / usage.limit * 100) : 0,
                });
            }

            // Calculate revenue from product sales
            const products = await ctx.db.product.findMany({
                where: { subscriptionId: subscription.id },
            });
            
            const totalRevenue = products.reduce((sum, product) => {
                return sum + (product.sales * product.price);
            }, 0);

            // Calculate conversion metrics
            const totalBillingAmount = subscription.billing.reduce((sum, bill) => sum + (bill.amountPaid || 0), 0);
            const conversionRate = totalUsage > 0 ? Math.round((totalBillingAmount / totalUsage) * 100) / 100 : 0;

            // Calculate usage trends (last 30 days vs previous 30 days)
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            const sixtyDaysAgo = new Date();
            sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

            const currentPeriodUsage = await ctx.db.userFeatureUsage.aggregate({
                where: {
                    subscriptionId: subscription.id,
                    createdAt: { gte: thirtyDaysAgo },
                },
                _sum: { usageCount: true },
            });

            const previousPeriodUsage = await ctx.db.userFeatureUsage.aggregate({
                where: {
                    subscriptionId: subscription.id,
                    createdAt: { gte: sixtyDaysAgo, lt: thirtyDaysAgo },
                },
                _sum: { usageCount: true },
            });

            const currentUsage = currentPeriodUsage._sum.usageCount || 0;
            const previousUsage = previousPeriodUsage._sum.usageCount || 0;
            const usageTrend = previousUsage > 0 ? ((currentUsage - previousUsage) / previousUsage) * 100 : 0;

            return {
                subscription: {
                    id: subscription.id,
                    status: subscription.status,
                    startDate: subscription.startDate,
                    endDate: subscription.endDate,
                    plan: subscription.plan,
                    apiKey: subscription.apiKey,
                },
                usage: {
                    total: totalUsage,
                    limit: hasUnlimited ? null : totalLimit,
                    hasUnlimited,
                    percentage: hasUnlimited ? 0 : (totalLimit > 0 ? Math.round((totalUsage / totalLimit) * 100) : 0),
                    trend: Math.round(usageTrend * 10) / 10,
                },
                featureGroups: featureGroupStats,
                metrics: {
                    conversionRate,
                    totalRevenue: Math.round(totalRevenue * 100) / 100,
                    activeFeatures: subscription.featureUsages.filter(f => f.isEnabled).length,
                    totalFeatures: subscription.featureUsages.length,
                },
            };
        }),

    // Get chart data for specific team
    getTeamChartData: protectedProcedure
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

            // Get total usage for percentage calculation
            const totalUsageResult = await ctx.db.userFeatureUsage.aggregate({
                where: { subscriptionId: subscription.id },
                _sum: { usageCount: true },
            });
            const totalUsage = totalUsageResult._sum.usageCount || 0;

            // Get real conversion rate trends for last 7 days
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

            // Get real conversion rate data from ConversionRate table
            const conversionRateData = await ctx.db.conversionRate.findMany({
                where: {
                    subscriptionId: subscription.id,
                    conversionDate: { gte: sevenDaysAgo },
                },
                orderBy: { conversionDate: 'asc' },
            });

            // Use real data from database and group by date
            const groupedData = new Map();
            
            // Group data by date
            conversionRateData.forEach((day) => {
                const dateStr = day.conversionDate.toISOString().split('T')[0];
                if (groupedData.has(dateStr)) {
                    // If multiple records for same date, sum them
                    const existing = groupedData.get(dateStr);
                    groupedData.set(dateStr, {
                        date: dateStr,
                        totalUsers: existing.totalUsers + day.totalUsers,
                        totalBuyers: existing.totalBuyers + day.totalBuyers,
                        totalUsage: existing.totalUsage + day.totalUsage,
                    });
                } else {
                    groupedData.set(dateStr, {
                        date: dateStr,
                        totalUsers: day.totalUsers,
                        totalBuyers: day.totalBuyers,
                        totalUsage: day.totalUsage,
                    });
                }
            });
            
            // Create array for last 7 days, fill missing dates with 0
            const lineChartData = [];
            for (let i = 6; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                
                const dayData = groupedData.get(dateStr);
                lineChartData.push({
                    date: dateStr,
                    totalUsers: dayData ? dayData.totalUsers : 0,
                    totalBuyers: dayData ? dayData.totalBuyers : 0,
                    totalUsage: dayData ? dayData.totalUsage : 0,
                });
            }

            // Get most used features for bar chart
            const mostUsedFeaturesForChart = await ctx.db.userFeatureUsage.findMany({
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
                take: 5,
            });

            // Calculate group totals from feature data for pie chart
            const groupTotals = new Map();
            mostUsedFeaturesForChart.forEach(feature => {
                const groupName = feature.feature.category.group.name;
                const currentTotal = groupTotals.get(groupName) || 0;
                groupTotals.set(groupName, currentTotal + feature.usageCount);
            });

            // Format data for charts
            const pieChartData = Array.from(groupTotals.entries()).map(([groupName, total], index) => ({
                name: groupName,
                value: total,
                color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][index % 5],
            }));

            const barChartData = mostUsedFeaturesForChart.map(feature => ({
                name: `${feature.feature.name} (${feature.feature.category.group.name})`,
                usage: feature.usageCount,
                percentage: totalUsage > 0 ? Math.round((feature.usageCount / totalUsage) * 100) : 0,
            }));

            return {
                pieChart: pieChartData,
                lineChart: lineChartData,
                barChart: barChartData,
            };
        }),

    // Get team-based usage analytics
    getTeamUsageAnalytics: protectedProcedure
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
                include: { plan: true }
            });

            if (!subscription) {
                throw new Error("No active subscription found for this team");
            }

            // Get all time usage from dailyUsage for distribution (lifetime totals) - SAME LOGIC AS ORIGINAL
            const allDailyUsage = await ctx.db.dailyUsage.findMany({
                where: { subscriptionId: subscription.id },
                include: { group: true },
            });

            // Calculate lifetime totals per group for donut chart
            const groupTotalsLifetime: Record<string, { name: string; total: number }> = {};
            allDailyUsage.forEach((row) => {
                const key = row.featureGroupKey;
                const name = row.group?.name || key;
                if (!groupTotalsLifetime[key]) {
                    groupTotalsLifetime[key] = { name, total: 0 };
                }
                groupTotalsLifetime[key].total += (row.totalUsage || 0);
            });

            const lifetimeTotal = Object.values(groupTotalsLifetime).reduce((s, g) => s + g.total, 0);
            const distribution = Object.entries(groupTotalsLifetime)
                .map(([key, val]) => ({
                    key,
                    name: val.name,
                    usageCount: val.total,
                    percentage: lifetimeTotal > 0 ? Math.round((val.total / lifetimeTotal) * 1000) / 10 : 0,
                }))
                .sort((a, b) => b.usageCount - a.usageCount);

            // Trend for last 14 days only - SAME LOGIC AS ORIGINAL
            const fourteenDaysAgo = new Date();
            fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

            const recentDailyUsage = await ctx.db.dailyUsage.findMany({
                where: {
                    subscriptionId: subscription.id,
                    usageDate: { gte: fourteenDaysAgo },
                },
                orderBy: { usageDate: "asc" },
            });

            const dateToTotal: Record<string, number> = {};
            recentDailyUsage.forEach((row) => {
                const d = row.usageDate.toISOString().split('T')[0];
                dateToTotal[d] = (dateToTotal[d] || 0) + (row.totalUsage || 0);
            });

            const dates: string[] = [];
            const totals: number[] = [];
            for (let i = 13; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                const key = d.toISOString().split('T')[0];
                dates.push(key);
                totals.push(dateToTotal[key] || 0);
            }

            return {
                totalUsage: lifetimeTotal,
                distribution,
                trend: {
                    dates,
                    total: totals,
                },
            };
        }),

    // Get team-based conversion analytics
    getTeamConversionAnalytics: protectedProcedure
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
                include: { plan: true }
            });

            if (!subscription) {
                throw new Error("No active subscription found for this team");
            }

            // Get conversion rate data from ConversionRate table - SAME LOGIC AS ORIGINAL
            const conversionRates = await ctx.db.conversionRate.findMany({
                where: { subscriptionId: subscription.id },
                include: { group: true },
            });

            // Calculate overall metrics
            let totalUsers = 0;
            let totalBuyers = 0;

            const groupConversions: Record<string, { name: string; users: number; buyers: number }> = {};

            conversionRates.forEach((conv) => {
                totalUsers += conv.totalUsers || 0;
                totalBuyers += conv.totalBuyers || 0;

                const key = conv.featureGroupKey;
                const name = conv.group?.name || key;
                if (!groupConversions[key]) {
                    groupConversions[key] = { name, users: 0, buyers: 0 };
                }
                groupConversions[key].users += conv.totalUsers || 0;
                groupConversions[key].buyers += conv.totalBuyers || 0;
            });

            // Calculate revenue from product sales (not from billing)
            const products = await ctx.db.product.findMany({
                where: { subscriptionId: subscription.id },
            });
            
            const totalRevenue = products.reduce((sum, product) => {
                return sum + (product.sales * product.price);
            }, 0);

            // Calculate ROI: (AI Revenue - AI Cost) / AI Cost
            // AI Revenue = Revenue dari product sales yang menggunakan AI features
            // AI Cost = Subscription plan cost yang dibayar user
            const billingData = await ctx.db.billing.aggregate({
                where: { 
                    subscriptionId: subscription.id,
                    status: "PAID"
                },
                _sum: { amountPaid: true },
            });
            const aiCost = billingData._sum.amountPaid || 0;
            
            // ROI = (Keuntungan dari AI - Biaya AI) / Biaya AI × 100
            const roi = aiCost > 0 ? ((totalRevenue - aiCost) / aiCost) * 100 : 0;

            // Calculate overall conversion rate
            const overallConversionRate = totalUsers > 0 ? (totalBuyers / totalUsers) * 100 : 0;
            
            // Calculate average order value (simplified)
            const avgOrderValue = totalBuyers > 0 ? totalRevenue / totalBuyers : 0;

            // ROI Breakdown
            const netProfit = totalRevenue - aiCost;
            const returnPerDollar = aiCost > 0 ? totalRevenue / aiCost : 0;
            const costPerDollar = totalRevenue > 0 ? aiCost / totalRevenue : 0;
            const roiPercentage = aiCost > 0 ? (netProfit / aiCost) * 100 : 0;

            const overall = {
                conversionRate: Math.round(overallConversionRate * 10) / 10,
                avgOrderValue: Math.round(avgOrderValue * 100) / 100,
                roi: Math.round(roi * 10) / 10,
                roiBreakdown: {
                    aiRevenue: totalRevenue,
                    aiCost: aiCost,
                    netProfit: netProfit,
                    returnPerDollar: Math.round(returnPerDollar * 100) / 100,
                    costPerDollar: Math.round(costPerDollar * 100) / 100,
                    roiPercentage: Math.round(roiPercentage * 10) / 10
                }
            };

            // Convert groupConversions to array format
            const conversionByTech = Object.entries(groupConversions).map(([key, data]) => ({
                name: data.name,
                conversionRate: data.users > 0 ? Math.round((data.buyers / data.users) * 100 * 10) / 10 : 0,
                totalUsers: data.users,
                totalBuyers: data.buyers
            }));

            return {
                overall,
                conversionByTech
            };
        }),

    // Get team-based behavior analytics
    getTeamBehaviorAnalytics: protectedProcedure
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
                include: { plan: true }
            });

            if (!subscription) {
                throw new Error("No active subscription found for this team");
            }

            // Get user demographics by location - SAME LOGIC AS ORIGINAL
            const customerLocations = await ctx.db.customer.groupBy({
                by: ['location'],
                where: { subscriptionId: subscription.id },
                _count: { location: true },
            });

            const demographics = customerLocations.map(location => ({
                location: location.location,
                count: location._count.location,
            }));

            // Get session insights - SAME LOGIC AS ORIGINAL
            const customers = await ctx.db.customer.findMany({
                where: { subscriptionId: subscription.id },
                select: { totalSessions: true },
            });

            const totalSessions = customers.reduce((sum, c) => sum + (c.totalSessions || 0), 0);
            const totalCustomers = customers.length;
            const avgSessionsPerCustomer = totalCustomers > 0 ? totalSessions / totalCustomers : 0;

            // Calculate return user rate (customers with >1 session)
            const returnUsers = customers.filter(c => (c.totalSessions || 0) > 1).length;
            const returnUserRate = totalCustomers > 0 ? (returnUsers / totalCustomers) * 100 : 0;

            // Get technology preferences based on conversion rates and sales volume - SAME LOGIC AS ORIGINAL
            const conversionRates = await ctx.db.conversionRate.findMany({
                where: { subscriptionId: subscription.id },
                include: {
                    group: true
                },
            });

            // Group by feature group and calculate totals
            const groupTotals = new Map();
            conversionRates.forEach(conv => {
                const key = conv.featureGroupKey;
                const existing = groupTotals.get(key);
                
                if (existing) {
                    existing.totalBuyers += conv.totalBuyers || 0;
                    existing.totalUsers += conv.totalUsers || 0;
                    existing.totalUsage += conv.totalUsage || 0;
                    existing.records.push(conv);
                } else {
                    groupTotals.set(key, {
                        key: key,
                        name: conv.group.name,
                        price: conv.group.price || 0,
                        totalBuyers: conv.totalBuyers || 0,
                        totalUsers: conv.totalUsers || 0,
                        totalUsage: conv.totalUsage || 0,
                        records: [conv]
                    });
                }
            });

            // Calculate aggregated metrics and sort by total buyers
            const techPreferences = Array.from(groupTotals.values())
                .map(group => ({
                    featureGroup: group.name,
                    sales: group.totalBuyers,
                    revenue: group.totalBuyers * group.price,
                    conversionRate: group.totalUsers > 0 ? (group.totalBuyers / group.totalUsers) * 100 : 0,
                    totalUsers: group.totalUsers,
                }))
                .sort((a, b) => b.sales - a.sales);

            // Get engagement trends (last 30 days) - SAME LOGIC AS ORIGINAL
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

            const dailyUsage = await ctx.db.dailyUsage.findMany({
                where: {
                    subscriptionId: subscription.id,
                    usageDate: { gte: thirtyDaysAgo },
                },
                orderBy: { usageDate: "asc" },
            });

            // Group by date and sum usage
            const dailyTotals: Record<string, number> = {};
            dailyUsage.forEach(usage => {
                const date = usage.usageDate.toISOString().split('T')[0];
                dailyTotals[date] = (dailyTotals[date] || 0) + (usage.totalUsage || 0);
            });

            // Generate array for last 30 days
            const engagementTrends = [];
            for (let i = 29; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];
                engagementTrends.push({
                    date: dateStr,
                    usage: dailyTotals[dateStr] || 0
                });
            }

            const sessionInsights = {
                totalSessions,
                totalCustomers,
                avgSessionsPerCustomer: Math.round(avgSessionsPerCustomer * 10) / 10,
                returnUserRate: Math.round(returnUserRate * 10) / 10,
                avgSessionDuration: "2m 30s",
                pagesPerSession: 3.2,
                bounceRate: 15.5
            };

            return {
                demographics,
                sessionInsights,
                techPreferences,
                engagementTrends
            };
        }),

});
