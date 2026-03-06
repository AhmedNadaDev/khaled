import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";

export const reportsRouter = createTRPCRouter({
  // Get available reports
  getAvailableReports: protectedProcedure.query(async ({ ctx }) => {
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

    // Get all reports for this subscription
    const reports = await ctx.db.report.findMany({
      where: {
        subscriptionId: subscription.id,
      },
      orderBy: {
        generatedAt: "desc",
      },
    });

    return reports;
  }),

  // Get scheduled reports
  getScheduledReports: protectedProcedure.query(async ({ ctx }) => {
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

    // Get all scheduled reports for this subscription
    const scheduledReports = await ctx.db.scheduledReport.findMany({
      where: {
        subscriptionId: subscription.id,
        isActive: true,
      },
      orderBy: {
        nextRun: "asc",
      },
    });

    // Format scheduled reports for display
    const formattedReports = scheduledReports.map(report => ({
      name: report.name,
      frequency: report.frequency,
      nextRun: report.nextRun.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
    }));

    return formattedReports;
  }),

  // Generate custom report
  generateCustomReport: protectedProcedure
    .input(
      z.object({
        type: z.enum(["Analytics", "Customer", "Product", "Technology"]),
        period: z.string(),
        metrics: z.array(z.string()),
      })
    )
    .mutation(async ({ ctx, input }) => {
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

      // Create a new report
      const report = await ctx.db.report.create({
        data: {
          name: `${input.type} Report - ${input.period}`,
          type: input.type,
          date: input.period,
          status: "Processing",
          size: "0 MB", // Will be updated when ready
          subscriptionId: subscription.id,
          metadata: {
            period: input.period,
            metrics: input.metrics,
            format: "PDF",
            generatedAt: new Date().toISOString(),
          },
        },
      });

      // Simulate report generation (in real app, this would be a background job)
      setTimeout(async () => {
        await ctx.db.report.update({
          where: { id: report.id },
          data: {
            status: "Ready",
            size: `${(Math.random() * 3 + 1).toFixed(1)} MB`,
            fileUrl: `/reports/${input.type.toLowerCase()}-${input.period.toLowerCase().replace(/\s+/g, '-')}.pdf`,
            expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
          },
        });
      }, 5000); // 5 seconds delay

      return report;
    }),

  // Download report
  downloadReport: protectedProcedure
    .input(z.object({ reportId: z.string() }))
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

      // Get the report
      const report = await ctx.db.report.findFirst({
        where: {
          id: input.reportId,
          subscriptionId: subscription.id,
          status: "Ready",
        },
      });

      if (!report) {
        throw new Error("Report not found or not ready");
      }

      if (report.expiresAt && report.expiresAt < new Date()) {
        throw new Error("Report has expired");
      }

      return {
        name: report.name,
        fileUrl: report.fileUrl,
        size: report.size,
        type: report.type,
      };
    }),
});

