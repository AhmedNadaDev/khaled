import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";

export const securityRouter = createTRPCRouter({
  // Ambil konfigurasi security
  getConfig: protectedProcedure.query(async ({ ctx }) => {
    const config = await ctx.db.securityConfiguration.findFirst({
      orderBy: { createdAt: "desc" },
    });
    return config;
  }),

  // Update konfigurasi security
  updateConfig: protectedProcedure.input(
    z.object({
      enforce2FA: z.boolean(),
      apiRateLimit: z.boolean(),
      suspiciousActivityMonitoring: z.boolean(),
      ipWhitelisting: z.boolean(),
    })
  ).mutation(async ({ ctx, input }) => {
    // Ambil config terbaru
    const config = await ctx.db.securityConfiguration.findFirst({
      orderBy: { createdAt: "desc" },
    });
    if (config) {
      return await ctx.db.securityConfiguration.update({
        where: { id: config.id },
        data: input,
      });
    } else {
      return await ctx.db.securityConfiguration.create({
        data: input,
      });
    }
  }),

  // Ambil metrik security
  getMetrics: protectedProcedure.query(async ({ ctx }) => {
    // Failed login attempts (dari AuditLog, action: "LOGIN_FAILED")
    const failedLoginAttempts = await ctx.db.auditLog.count({
      where: { action: "LOGIN_FAILED" },
    });
    // Active sessions (Session belum expired)
    const now = new Date();
    const activeSessions = await ctx.db.session.count({
      where: { expires: { gt: now } },
    });
    // Suspicious activities (dari AuditLog, action: "SUSPICIOUS_ACTIVITY")
    const suspiciousActivities = await ctx.db.auditLog.count({
      where: { action: "SUSPICIOUS_ACTIVITY" },
    });
    // API Key Compromises (sementara 0, belum ada model)
    const apiKeyCompromises = 0;
    return {
      failedLoginAttempts,
      activeSessions,
      apiKeyCompromises,
      suspiciousActivities,
    };
  }),

  // Ambil recent security events (limit bisa diatur, default 3)
  getRecentSecurityEvents: protectedProcedure.input(
    z.object({ limit: z.number().min(1).max(100).default(3) }).optional()
  ).query(async ({ ctx, input }) => {
    const limit = input?.limit ?? 3;
    const events = await ctx.db.auditLog.findMany({
      where: { type: "SECURITY" },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return events;
  }),

  // Ambil semua security events
  getAllSecurityEvents: protectedProcedure.query(async ({ ctx }) => {
    const events = await ctx.db.auditLog.findMany({
      where: { type: "SECURITY" },
      orderBy: { createdAt: "desc" },
    });
    return events;
  }),

  // CRUD IP Whitelist
  getAllIpWhitelist: protectedProcedure.query(async ({ ctx }) => {
    // Untuk admin: ambil semua IP whitelist
    return await ctx.db.ipWhitelist.findMany({ orderBy: { createdAt: "desc" } });
  }),
  createIpWhitelist: protectedProcedure.input(
    z.object({
      ipAddress: z.string().min(7).max(45),
      description: z.string().optional(),
      enabled: z.boolean().optional(),
    })
  ).mutation(async ({ ctx, input }) => {
    return await ctx.db.ipWhitelist.create({
      data: {
        ipAddress: input.ipAddress,
        description: input.description,
        enabled: input.enabled ?? true,
      },
    });
  }),
  updateIpWhitelist: protectedProcedure.input(
    z.object({
      id: z.string(),
      ipAddress: z.string().min(7).max(45).optional(),
      description: z.string().optional(),
      enabled: z.boolean().optional(),
    })
  ).mutation(async ({ ctx, input }) => {
    return await ctx.db.ipWhitelist.update({
      where: { id: input.id },
      data: {
        ipAddress: input.ipAddress,
        description: input.description,
        enabled: input.enabled,
      },
    });
  }),
  deleteIpWhitelist: protectedProcedure.input(
    z.object({ id: z.string() })
  ).mutation(async ({ ctx, input }) => {
    return await ctx.db.ipWhitelist.delete({ where: { id: input.id } });
  }),
}); 