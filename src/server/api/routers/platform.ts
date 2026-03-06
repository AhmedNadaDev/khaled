import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";

export const PlatformRouter = createTRPCRouter({
    // ===== LOCALIZATION =====
    
    // Get localization settings
    getLocalization: publicProcedure.query(async ({ ctx }) => {
        try {
            const settings = await ctx.db.platformLocalization.findFirst({
                include: {
                    updatedByUser: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            });

            if (!settings) {
                return {
                    defaultLanguage: "en",
                    timezone: "utc",
                    enableRTL: false,
                    updatedByUser: null,
                    updatedAt: new Date()
                };
            }

            return {
                defaultLanguage: settings.defaultLanguage,
                timezone: settings.timezone,
                enableRTL: settings.enableRTL,
                updatedByUser: settings.updatedByUser,
                updatedAt: settings.updatedAt
            };
        } catch (error) {
            console.error("Error fetching localization settings:", error);
            throw new TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Failed to fetch localization settings"
            });
        }
    }),

    // Save localization settings
    saveLocalization: protectedProcedure
        .input(z.object({
            defaultLanguage: z.string(),
            timezone: z.string(),
            enableRTL: z.boolean()
        }))
        .mutation(async ({ ctx, input }) => {
            try {
                const userId = ctx.session.user.id;

                // Validate admin access
                if (ctx.session.user.role !== "ADMIN") {
                    throw new TRPCError({
                        code: "FORBIDDEN",
                        message: "Only admins can modify platform settings"
                    });
                }

                // Verify user exists
                const user = await ctx.db.user.findUnique({
                    where: { id: userId }
                });

                if (!user) {
                    throw new TRPCError({
                        code: "NOT_FOUND",
                        message: "User not found in database"
                    });
                }

                // Check if settings exist
                const existingSettings = await ctx.db.platformLocalization.findFirst();

                let settings;
                if (existingSettings) {
                    settings = await ctx.db.platformLocalization.update({
                        where: { id: existingSettings.id },
                        data: {
                            ...input,
                            updatedByUserId: userId,
                            updatedAt: new Date()
                        },
                        include: {
                            updatedByUser: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true
                                }
                            }
                        }
                    });
                } else {
                    settings = await ctx.db.platformLocalization.create({
                        data: {
                            ...input,
                            updatedByUserId: userId
                        },
                        include: {
                            updatedByUser: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true
                                }
                            }
                        }
                    });
                }

                return {
                    success: true,
                    message: "Localization settings saved successfully",
                    data: {
                        defaultLanguage: settings.defaultLanguage,
                        timezone: settings.timezone,
                        enableRTL: settings.enableRTL,
                        updatedByUser: settings.updatedByUser,
                        updatedAt: settings.updatedAt
                    }
                };
            } catch (error) {
                console.error("Error saving localization settings:", error);
                if (error instanceof TRPCError) {
                    throw error;
                }
                throw new TRPCError({
                    code: "INTERNAL_SERVER_ERROR",
                    message: "Failed to save localization settings"
                });
            }
        }),

    // ===== BRANDING =====
    
    // Get branding settings
    getBranding: publicProcedure.query(async ({ ctx }) => {
        try {
            const settings = await ctx.db.platformBranding.findFirst({
                include: {
                    updatedByUser: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            });

            if (!settings) {
                return {
                    platformName: "Novagates",
                    supportEmail: "support@novagates.com",
                    logoUrl: "",
                    enableWhiteLabel: false,
                    updatedByUser: null,
                    updatedAt: new Date()
                };
            }

            return {
                platformName: settings.platformName,
                supportEmail: settings.supportEmail,
                logoUrl: settings.logoUrl || "",
                enableWhiteLabel: settings.enableWhiteLabel,
                updatedByUser: settings.updatedByUser,
                updatedAt: settings.updatedAt
            };
        } catch (error) {
            console.error("Error fetching branding settings:", error);
            throw new TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Failed to fetch branding settings"
            });
        }
    }),

    // Save branding settings
    saveBranding: protectedProcedure
        .input(z.object({
            platformName: z.string(),
            supportEmail: z.string().email(),
            logoUrl: z.string().optional(),
            enableWhiteLabel: z.boolean()
        }))
        .mutation(async ({ ctx, input }) => {
            try {
                const userId = ctx.session.user.id;

                // Validate admin access
                if (ctx.session.user.role !== "ADMIN") {
                    throw new TRPCError({
                        code: "FORBIDDEN",
                        message: "Only admins can modify platform settings"
                    });
                }

                // Verify user exists
                const user = await ctx.db.user.findUnique({
                    where: { id: userId }
                });

                if (!user) {
                    throw new TRPCError({
                        code: "NOT_FOUND",
                        message: "User not found in database"
                    });
                }

                // Check if settings exist
                const existingSettings = await ctx.db.platformBranding.findFirst();

                let settings;
                if (existingSettings) {
                    settings = await ctx.db.platformBranding.update({
                        where: { id: existingSettings.id },
                        data: {
                            ...input,
                            updatedByUserId: userId,
                            updatedAt: new Date()
                        },
                        include: {
                            updatedByUser: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true
                                }
                            }
                        }
                    });
                } else {
                    settings = await ctx.db.platformBranding.create({
                        data: {
                            ...input,
                            updatedByUserId: userId
                        },
                        include: {
                            updatedByUser: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true
                                }
                            }
                        }
                    });
                }

                return {
                    success: true,
                    message: "Branding settings saved successfully",
                    data: {
                        platformName: settings.platformName,
                        supportEmail: settings.supportEmail,
                        logoUrl: settings.logoUrl,
                        enableWhiteLabel: settings.enableWhiteLabel,
                        updatedByUser: settings.updatedByUser,
                        updatedAt: settings.updatedAt
                    }
                };
            } catch (error) {
                console.error("Error saving branding settings:", error);
                if (error instanceof TRPCError) {
                    throw error;
                }
                throw new TRPCError({
                    code: "INTERNAL_SERVER_ERROR",
                    message: "Failed to save branding settings"
                });
            }
        }),

    // ===== NOTIFICATIONS =====
    
    // Get notification settings
    getNotifications: publicProcedure.query(async ({ ctx }) => {
        try {
            const settings = await ctx.db.platformNotifications.findFirst({
                include: {
                    updatedByUser: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            });

            if (!settings) {
                return {
                    emailNotifications: true,
                    smsNotifications: false,
                    pushNotifications: true,
                    webhookAlerts: true,
                    updatedByUser: null,
                    updatedAt: new Date()
                };
            }

            return {
                emailNotifications: settings.emailNotifications,
                smsNotifications: settings.smsNotifications,
                pushNotifications: settings.pushNotifications,
                webhookAlerts: settings.webhookAlerts,
                updatedByUser: settings.updatedByUser,
                updatedAt: settings.updatedAt
            };
        } catch (error) {
            console.error("Error fetching notification settings:", error);
            throw new TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Failed to fetch notification settings"
            });
        }
    }),

    // Save notification settings
    saveNotifications: protectedProcedure
        .input(z.object({
            emailNotifications: z.boolean(),
            smsNotifications: z.boolean(),
            pushNotifications: z.boolean(),
            webhookAlerts: z.boolean()
        }))
        .mutation(async ({ ctx, input }) => {
            try {
                const userId = ctx.session.user.id;

                // Validate admin access
                if (ctx.session.user.role !== "ADMIN") {
                    throw new TRPCError({
                        code: "FORBIDDEN",
                        message: "Only admins can modify platform settings"
                    });
                }

                // Verify user exists
                const user = await ctx.db.user.findUnique({
                    where: { id: userId }
                });

                if (!user) {
                    throw new TRPCError({
                        code: "NOT_FOUND",
                        message: "User not found in database"
                    });
                }

                // Check if settings exist
                const existingSettings = await ctx.db.platformNotifications.findFirst();

                let settings;
                if (existingSettings) {
                    settings = await ctx.db.platformNotifications.update({
                        where: { id: existingSettings.id },
                        data: {
                            ...input,
                            updatedByUserId: userId,
                            updatedAt: new Date()
                        },
                        include: {
                            updatedByUser: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true
                                }
                            }
                        }
                    });
                } else {
                    settings = await ctx.db.platformNotifications.create({
                        data: {
                            ...input,
                            updatedByUserId: userId
                        },
                        include: {
                            updatedByUser: {
                                select: {
                                    id: true,
                                    name: true,
                                    email: true
                                }
                            }
                        }
                    });
                }

                return {
                    success: true,
                    message: "Notification settings saved successfully",
                    data: {
                        emailNotifications: settings.emailNotifications,
                        smsNotifications: settings.smsNotifications,
                        pushNotifications: settings.pushNotifications,
                        webhookAlerts: settings.webhookAlerts,
                        updatedByUser: settings.updatedByUser,
                        updatedAt: settings.updatedAt
                    }
                };
            } catch (error) {
                console.error("Error saving notification settings:", error);
                if (error instanceof TRPCError) {
                    throw error;
                }
                throw new TRPCError({
                    code: "INTERNAL_SERVER_ERROR",
                    message: "Failed to save notification settings"
                });
            }
        }),
});
