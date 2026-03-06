import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";


export const featureUsageRouter = createTRPCRouter({
    getAllBySubscription: protectedProcedure
        .input(z.object({ subscriptionId: z.string() }))
        .query(async ({ ctx, input }) => {
            return ctx.db.featureUsage.findMany({
                where: { subscriptionId: input.subscriptionId },
                include: { group: true },
            });
        }),

    getUsageRates: protectedProcedure
        .query(async ({ ctx }) => {
            const usages = await ctx.db.featureUsage.findMany();
            const grouped = usages.reduce((acc, usage) => {
                const key = usage.featureGroupKey;
                acc[key] = acc[key] || { total: 0, count: 0 };
                acc[key].total += usage.usageCount;
                acc[key].count++;
                return acc;
            }, {} as Record<string, { total: number; count: number }>);

            return Object.entries(grouped).map(([key, val]) => ({
                featureGroupKey: key,
                averageUsage: val.total / val.count,
            }));
        }),

});
