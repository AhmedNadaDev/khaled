import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";
import { formatDistanceToNowStrict } from "date-fns";
import { TRPCError } from "@trpc/server";
import { generateApiKey } from "@/utils/generateApiKey";
import z from "zod";

export const apiKeyRouter = createTRPCRouter({
    getMyApiKey: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;

        // Get user's teams to find the active team
        const userTeams = await ctx.db.team.findMany({
            where: {
                members: {
                    some: {
                        userId: userId,
                        isActive: true
                    }
                }
            },
            include: {
                subscription: {
                    where: {
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                    include: {
                        apiKey: true
                    }
                }
            }
        });

        // Find the team with active subscription and API key
        const teamWithApiKey = userTeams.find(team => 
            team.subscription.length > 0 && 
            team.subscription[0].apiKey
        );

        if (teamWithApiKey?.subscription[0].apiKey) {
            return {
                id: teamWithApiKey.subscription[0].apiKey.id,
                key: teamWithApiKey.subscription[0].apiKey.key,
                secret: teamWithApiKey.subscription[0].apiKey.secret,
                subscriptionId: teamWithApiKey.subscription[0].id,
                teamId: teamWithApiKey.id,
                teamName: teamWithApiKey.name,
            };
        }

        // If no team-based subscription found, try user-based subscription
        const userSubscription = await ctx.db.subscription.findFirst({
            where: {
                userId,
                status: "ACTIVE",
                endDate: { gt: new Date() },
            },
            include: {
                apiKey: true,
            },
        });

        if (userSubscription && userSubscription.apiKey) {
            return {
                id: userSubscription.apiKey.id,
                key: userSubscription.apiKey.key,
                secret: userSubscription.apiKey.secret,
                subscriptionId: userSubscription.id,
                teamId: null,
                teamName: null,
            };
        }

        // No subscription or API key found
        throw new TRPCError({
            code: "NOT_FOUND",
            message: "No active subscription or API key found.",
        });
    }),

    getTeamApiKey: protectedProcedure
        .input(z.object({ teamId: z.string() }))
        .query(async ({ ctx, input }) => {
            const { teamId } = input;
            const userId = ctx.session.user.id;

            // Check if user is member of this team
            const team = await ctx.db.team.findFirst({
                where: {
                    id: teamId,
                    members: {
                        some: {
                            userId: userId,
                            isActive: true
                        }
                    }
                },
                include: {
                    subscriptions: {
                        where: {
                            status: "ACTIVE",
                            endDate: { gt: new Date() }
                        },
                        include: {
                            apiKey: true
                        }
                    }
                }
            });

            if (!team) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "Team not found or you don't have access to this team.",
                });
            }

            if (team.subscriptions.length === 0) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: `Team "${team.name}" doesn't have an active subscription.`,
                });
            }

            if (!team.subscriptions[0].apiKey) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: `Team "${team.name}" doesn't have an API key.`,
                });
            }

            return {
                id: team.subscriptions[0].apiKey.id,
                key: team.subscriptions[0].apiKey.key,
                secret: team.subscriptions[0].apiKey.secret,
                subscriptionId: team.subscriptions[0].id,
                teamId: team.id,
                teamName: team.name,
            };
        }),

    list: protectedProcedure.query(async ({ ctx }) => {
        const subscriptions = await ctx.db.subscription.findMany({
            where: { userId: ctx.session.user.id },
            include: {
                apiKey: true,
                plan: true,
                user: true,
            },
        });

        const result = subscriptions.map((s) => {
            return {
                id: s.apiKey?.id || "-",
                name: `${s.user.name} - ${s.plan.name}`,
                brand: s.user.name,
                created: s.apiKey?.createdAt.toISOString().split("T")[0],
                // lastUsed: formatDistanceToNowStrict(new Date(s.updatedAt || s.apiKey?.createdAt), { addSuffix: true }),
                lastUsed: formatDistanceToNowStrict(new Date(s.apiKey?.createdAt || s.createdAt), { addSuffix: true }),
                status: s.status.toLowerCase(),
                requests: formatRequestCount(s.currentUsage),
            };
        });

        return result;
    }),

    listAll: protectedProcedure
        // // Jika hanya admin yang boleh akses
        // .use(async ({ ctx, next }) => {
        //     if (ctx.session.user.role !== "ADMIN") {
        //         throw new TRPCError({ code: "FORBIDDEN", message: "Not allowed" });
        //     }
        //     return next();
        // })
        .query(async ({ ctx }) => {
            const subscriptions = await ctx.db.subscription.findMany({
                include: {
                    apiKey: true,
                    plan: true,
                    user: true,
                },
            });

            const result = subscriptions.map((s) => {
                return {
                    id: s.apiKey?.id || "-",
                    api_key: s.apiKey?.key,
                    sec_key: s.apiKey?.secret,
                    name: `${s.user.name} - ${s.plan.name}`,
                    brand: s.user.name,
                    created: s.apiKey?.createdAt.toISOString().split("T")[0],
                    lastUsed: formatDistanceToNowStrict(new Date(s.apiKey?.createdAt || s.createdAt), { addSuffix: true }),
                    status: s.status.toLowerCase(),
                    requests: formatRequestCount(s.currentUsage),
                };
            });

            return result;
        }),

    regenerate: protectedProcedure
        .input(
            z.object({
                id: z.string(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const { id } = input;
            const { key, secret } = generateApiKey();

            // Cek apakah data ApiKey sudah ada
            const existing = await ctx.db.apiKey.findUnique({
                where: { id },
                include: {
                    subscription: {
                        include: {
                            user: true
                        }
                    }
                }
            });

            if (!existing) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "API Key not found.",
                });
            }

            // Verify user owns this API key
            if (existing.subscription.userId !== ctx.session.user.id) {
                throw new TRPCError({
                    code: "FORBIDDEN",
                    message: "You can only regenerate your own API keys.",
                });
            }

            // Update with new keys
            const updated = await ctx.db.apiKey.update({
                where: { id },
                data: {
                    key: key,
                    secret: secret,
                },
            });

            return {
                id: updated.id,
                key: updated.key,
                secret: updated.secret,
            };
        }),

    disconnect: protectedProcedure
        .input(
            z.object({
                id: z.string(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const { id } = input;

            // Cek apakah data ApiKey sudah ada
            const existing = await ctx.db.apiKey.findUnique({
                where: { id },
                include: {
                    subscription: {
                        include: {
                            user: true
                        }
                    }
                }
            });

            if (!existing) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "API Key not found.",
                });
            }

            // Verify user owns this API key
            if (existing.subscription.userId !== ctx.session.user.id) {
                throw new TRPCError({
                    code: "FORBIDDEN",
                    message: "You can only disconnect your own API keys.",
                });
            }

            // Generate invalid keys (disconnected state)
            const invalidKey = `DISCONNECTED_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            const invalidSecret = `DISCONNECTED_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

            // Update with invalid keys (disconnected)
            const updated = await ctx.db.apiKey.update({
                where: { id },
                data: {
                    key: invalidKey,
                    secret: invalidSecret,
                },
            });

            return {
                id: updated.id,
                key: updated.key,
                secret: updated.secret,
                disconnected: true,
            };
        }),

    reconnect: protectedProcedure
        .input(
            z.object({
                id: z.string(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const { id } = input;

            // Cek apakah data ApiKey sudah ada
            const existing = await ctx.db.apiKey.findUnique({
                where: { id },
                include: {
                    subscription: {
                        include: {
                            user: true
                        }
                    }
                }
            });

            if (!existing) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "API Key not found.",
                });
            }

            // Verify user owns this API key
            if (existing.subscription.userId !== ctx.session.user.id) {
                throw new TRPCError({
                    code: "FORBIDDEN",
                    message: "You can only reconnect your own API keys.",
                });
            }

            // Generate new valid keys
            const { key, secret } = generateApiKey();

            // Update with new valid keys
            const updated = await ctx.db.apiKey.update({
                where: { id },
                data: {
                    key: key,
                    secret: secret,
                },
            });

            return {
                id: updated.id,
                key: updated.key,
                secret: updated.secret,
                reconnected: true,
            };
        }),

});

// Helper untuk format 12500 => "12.5K"
function formatRequestCount(num: number): string {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
}
