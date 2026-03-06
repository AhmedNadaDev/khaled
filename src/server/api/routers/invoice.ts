import { TRPCError } from "@trpc/server";
import { protectedProcedure, createTRPCRouter } from "@/server/api/trpc";
import { z } from "zod";

export const invoiceRouter = createTRPCRouter({
  getInvoices: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    const invoices = await ctx.db.billing.findMany({
      where: { userId },
      orderBy: { paidAt: "desc" },
      include: {
        subscription: {
          include: {
            plan: true,
          },
        },
      },
    });

    return invoices.map((invoice, idx) => ({
      id: `INV-${invoice.paidAt.getFullYear()}-${String(idx + 1).padStart(3, "0")}`,
      date: invoice.paidAt.toISOString().split("T")[0], // format 'YYYY-MM-DD'
      amount: invoice.amountPaid, // misal stored in cents
      status: invoice.status ?? "unpaid",
      description: `${invoice.subscription.plan.name} Plan - ${invoice.paidAt.toLocaleString("default", {
        month: "long",
        year: "numeric",
      })}`,
    }));
  }),

  getTeamInvoices: protectedProcedure
    .input(z.object({ teamId: z.string() }))
    .query(async ({ ctx, input }) => {
      const { teamId } = input;
      const userId = ctx.session.user.id;

      // Check if user is member of the team
      const teamMember = await ctx.db.teamUser.findFirst({
        where: {
          teamId,
          userId,
          isActive: true
        }
      });

      if (!teamMember) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You are not a member of this team",
        });
      }

      // Find team-based subscription
      const teamSubscription = await ctx.db.subscription.findFirst({
        where: {
          teamId,
          status: "ACTIVE",
          endDate: {
            gt: new Date(),
          },
        },
      });

      if (!teamSubscription) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "No active subscription found for this team",
        });
      }

      // Get invoices for the team subscription
      const invoices = await ctx.db.billing.findMany({
        where: { 
          subscriptionId: teamSubscription.id 
        },
        orderBy: { paidAt: "desc" },
        include: {
          subscription: {
            include: {
              plan: true,
            },
          },
        },
      });

      return invoices.map((invoice, idx) => ({
        id: `INV-${invoice.paidAt.getFullYear()}-${String(idx + 1).padStart(3, "0")}`,
        date: invoice.paidAt.toISOString().split("T")[0], // format 'YYYY-MM-DD'
        amount: invoice.amountPaid, // misal stored in cents
        status: invoice.status ?? "unpaid",
        description: `${invoice.subscription.plan.name} Plan - ${invoice.paidAt.toLocaleString("default", {
          month: "long",
          year: "numeric",
        })}`,
      }));
    }),
});
