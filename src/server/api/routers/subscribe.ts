import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { addDays } from "date-fns";
import { z } from "zod";
import { generateApiKey } from "@/utils/generateApiKey";

const createSubscriptionSchema = z.object({
    planId: z.string().nullable().optional(), // Allow null for custom plans
    selections: z.object({
        groups: z.array(
            z.object({
                key: z.string(),
                limit: z.number().nullable().optional(),
            })
        ).optional(),
        categories: z.array(
            z.object({
                key: z.string(),
                limit: z.number().nullable().optional(),
            })
        ).optional(),
        features: z.array(
            z.object({
                key: z.string(),
                limit: z.number().nullable().optional(),
            })
        ).optional(),
        subFeatures: z.array(
            z.object({
                key: z.string(),
                limit: z.number().nullable().optional(),
            })
        ).optional(),
        options: z.array(
            z.object({
                key: z.string(),
                limit: z.number().nullable().optional(),
            })
        ).optional(),
        variants: z.array(
            z.object({
                key: z.string(),
                limit: z.number().nullable().optional(),
            })
        ).optional(),
    }),
    price: z.number(),
    periodInDays: z.number().optional().default(30),
    isCustomPlan: z.boolean().optional().default(false),
    teamId: z.string().optional(), // Tambahkan teamId untuk create subscription
});

const upgradePlanSchema = z.object({
    planId: z.string(),
    features: z.array(
        z.object({
            key: z.string(),
            limit: z.number().nullable().optional(),
        })
    ),
    price: z.number(),
    periodInDays: z.number().optional().default(30),
    teamId: z.string().optional(), // Tambahkan teamId untuk upgrade
});

export const subscriptionRouter = createTRPCRouter({
    createSubscription: protectedProcedure
        .input(createSubscriptionSchema)
        .mutation(async ({ ctx, input }) => {
            const { planId, selections, price, periodInDays, isCustomPlan, teamId } = input;
            const userId = ctx.session.user.id; // check session userId
            const { key, secret } = generateApiKey();

            // ✅ VALIDASI LANGGANAN AKTIF SEBELUMNYA
            // Jika teamId ada, skip validasi user subscription
            if (!teamId) {
                const existingSub = await ctx.db.subscription.findFirst({
                    where: {
                        userId,
                        status: "ACTIVE",
                        endDate: {
                            gt: new Date(), // Masih aktif
                        },
                    },
                });

                if (existingSub) {
                    throw new TRPCError({
                        code: "BAD_REQUEST",
                        message: "You already have an active subscription. Please use the upgrade feature to change your plan.",
                    });
                }
            }

            // ✅ Cek apakah team sudah memiliki subscription aktif
            if (teamId) {
                const existingTeamSub = await ctx.db.subscription.findFirst({
                    where: {
                        teamId: teamId,
                        status: "ACTIVE",
                        endDate: { gt: new Date() },
                    },
                });

                if (existingTeamSub) {
                    throw new TRPCError({
                        code: "BAD_REQUEST",
                        message: "This team already has an active subscription. Please use the upgrade feature to change your plan.",
                    });
                }
            }

            const user = await ctx.db.user.findUnique({
                where: { id: userId },
            });

            if (!user) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "User tidak ditemukan.",
                });
            }

            let finalPlanId = planId;

            // If custom plan, create a custom service plan
            if (isCustomPlan && !planId) {
                const customPlan = await ctx.db.servicePlan.create({
                    data: {
                        name: `Custom Plan - ${user.companyName || user.name}`,
                        description: "Custom plan created by user",
                        price: price,
                        custom: true,
                        ownerId: userId,
                        // Create plan groups
                        planGroups: selections.groups ? {
                            create: selections.groups.map((group) => ({
                                isEnabled: true,
                                requestLimit: group.limit || 100,
                                isUnlimited: false,
                                group: {
                                    connect: {
                                        key: group.key
                                    }
                                }
                            }))
                        } : undefined,
                        // Create plan categories
                        planCategories: selections.categories ? {
                            create: selections.categories.map((category) => ({
                                isEnabled: true,
                                requestLimit: category.limit || 100,
                                isUnlimited: false,
                                category: {
                                    connect: {
                                        key: category.key
                                    }
                                }
                            }))
                        } : undefined,
                        // Create plan features
                        planFeatures: selections.features ? {
                            create: selections.features.map((feature) => ({
                                isEnabled: true,
                                requestLimit: feature.limit || 100,
                                isUnlimited: false,
                                feature: {
                                    connect: {
                                        key: feature.key
                                    }
                                }
                            }))
                        } : undefined,
                        // Create plan sub features
                        planSubFeatures: selections.subFeatures ? {
                            create: selections.subFeatures.map((subFeature) => ({
                                isEnabled: true,
                                requestLimit: subFeature.limit || 100,
                                isUnlimited: false,
                                subFeature: {
                                    connect: {
                                        key: subFeature.key
                                    }
                                }
                            }))
                        } : undefined,
                        // Create plan options
                        planOptions: selections.options ? {
                            create: selections.options.map((option) => ({
                                isEnabled: true,
                                requestLimit: option.limit || 100,
                                isUnlimited: false,
                                option: {
                                    connect: {
                                        key: option.key
                                    }
                                }
                            }))
                        } : undefined,
                        // Create plan variants
                        planVariants: selections.variants ? {
                            create: selections.variants.map((variant) => ({
                                isEnabled: true,
                                requestLimit: variant.limit || 100,
                                isUnlimited: false,
                                variant: {
                                    connect: {
                                        key: variant.key
                                    }
                                }
                            }))
                        } : undefined,
                    }
                });
                finalPlanId = customPlan.id;
            }

            // ✅ Pastikan teamId yang dikirim valid
            let targetTeamId = teamId;
            let targetUserId = userId; // Default ke admin
            
            if (!targetTeamId) {
                // Fallback: cari team default user
                const userDefaultTeam = await ctx.db.team.findFirst({
                    where: {
                        members: {
                            some: {
                                userId: userId,
                                role: "OWNER"
                            }
                        }
                    }
                });
                targetTeamId = userDefaultTeam?.id;
            }

            // ✅ Jika teamId ada, cari user pemilik brand dari team
            if (targetTeamId) {
                const team = await ctx.db.team.findUnique({
                    where: { id: targetTeamId },
                    include: { 
                        brand: { 
                            include: { user: true } 
                        } 
                    }
                });
                
                if (team?.brand?.user) {
                    targetUserId = team.brand.user.id; // ✅ Set ke user pemilik brand
                }
            }

            const subscription = await ctx.db.subscription.create({
                data: {
                    userId: targetUserId, // ✅ Sekarang menggunakan user pemilik brand
                    planId: finalPlanId!,
                    status: "ACTIVE",
                    startDate: new Date(),
                    endDate: addDays(new Date(), periodInDays),
                    requestLimit: 0,
                    teamId: targetTeamId, // Gunakan teamId yang dikirim dari frontend
                    billing: {
                        create: {
                            userId: targetUserId, // ✅ Gunakan user pemilik brand untuk billing
                            amountPaid: price,
                            method: "manual",
                            paidAt: new Date(),
                            status: "PAID",
                        },
                    },
                },
                include: {
                    billing: true,
                },
            });

            // Update team with subscription ID if team exists
            if (targetTeamId) {
                await ctx.db.team.update({
                    where: { id: targetTeamId },
                    data: { subscriptionId: subscription.id }
                });
            }

            await ctx.db.apiKey.create({
                data: {
                    subscriptionId: subscription.id,
                    key: key,
                    secret: secret,
                }
            });

            await ctx.db.subscriptionHistory.create({
                data: {
                    subscriptionId: subscription.id,
                    startDate: subscription.startDate,
                    endDate: subscription.endDate,
                    status: "ACTIVE"
                }
            })

            // Get the plan details to create proper feature usage records
            const planDetails = await ctx.db.servicePlan.findUnique({
                where: { id: finalPlanId! },
                include: {
                    planGroups: {
                        include: {
                            group: true,
                        },
                    },
                },
            });

            if (planDetails) {
                // Create feature usage records based on the plan's feature groups
                const featureUsageData = planDetails.planGroups.map((planGroup) => ({
                    subscriptionId: subscription.id,
                    featureGroupKey: planGroup.group.key,
                    usageCount: 0,
                    limit: planGroup.isUnlimited ? null : (planGroup.requestLimit || 100),
                    isEnabled: planGroup.isEnabled || true,
                }));

                await ctx.db.featureUsage.createMany({
                    data: featureUsageData,
                    skipDuplicates: true,
                });

                // 🔥 AUTO-GENERATE USERFEATUREUSAGE RECORDS UNTUK SETIAP FEATURE
                console.log('🚀 Auto-generating UserFeatureUsage records for all features...');
                
                // Get all features from the selected feature groups
                // Structure: FeatureGroup → FeatureCategory → Feature
                const allFeatures = await ctx.db.feature.findMany({
                    where: {
                        category: {
                            group: {
                                key: { in: planDetails.planGroups.map(pg => pg.group.key) }
                            }
                        }
                    },
                    include: {
                        category: {
                            include: {
                                group: true
                            }
                        },
                        subFeatures: true
                    }
                });

                // Create UserFeatureUsage records for each feature
                for (const feature of allFeatures) {
                    try {
                        await ctx.db.userFeatureUsage.create({
                            data: {
                                subscriptionId: subscription.id,
                                featureKey: feature.key,
                                usageCount: 0,
                                isEnabled: true,
                                currentTryons: 0,
                                currentSKUs: 0,
                                currentUniqueUsers: 0,
                                maxTryons: null, // Will be set based on plan limits
                                maxSKUs: null,    // Will be set based on plan limits
                                maxUniqueUsers: null
                            }
                        });
                        console.log(`✅ UserFeatureUsage created for feature: ${feature.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserFeatureUsage for feature ${feature.key}:`, error);
                        // Continue with other features even if one fails
                    }
                }

                // 🔥 AUTO-GENERATE USERCATEGORYUSAGE RECORDS UNTUK SETIAP CATEGORY
                console.log('🚀 Auto-generating UserCategoryUsage records for all categories...');
                
                // Get all categories from the selected feature groups
                const allCategories = await ctx.db.featureCategory.findMany({
                    where: {
                        group: {
                            key: { in: planDetails.planGroups.map(pg => pg.group.key) }
                        }
                    }
                });

                // Create UserCategoryUsage records for each category
                for (const category of allCategories) {
                    try {
                        await ctx.db.userCategoryUsage.create({
                            data: {
                                subscriptionId: subscription.id,
                                categoryKey: category.key,
                                usageCount: 0,
                                isEnabled: true,
                                limit: null // Will be set based on plan limits
                            }
                        });
                        console.log(`✅ UserCategoryUsage created for category: ${category.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserCategoryUsage for category ${category.key}:`, error);
                        // Continue with other categories even if one fails
                    }
                }

                console.log(`🎉 Successfully auto-generated usage records for ${allFeatures.length} features and ${allCategories.length} categories`);

            } else {
                // Fallback: create feature usage for custom plan features
                const validFeatureKeys = await ctx.db.featureGroup.findMany({
                    select: { key: true },
                });

                const validKeys = validFeatureKeys.map((f) => f.key);
                const safeFeatures = features.filter((f) => validKeys.includes(f.key));

                await ctx.db.featureUsage.createMany({
                    data: safeFeatures.map((f) => ({
                        subscriptionId: subscription.id,
                        featureGroupKey: f.key,
                        usageCount: 0,
                        limit: f.limit ?? 100,
                        isEnabled: true,
                    })),
                    skipDuplicates: true,
                });

                // 🔥 AUTO-GENERATE USERFEATUREUSAGE RECORDS UNTUK CUSTOM PLAN
                console.log('🚀 Auto-generating UserFeatureUsage records for custom plan...');
                
                // Get all features from the selected feature groups for custom plan
                // Structure: FeatureGroup → FeatureCategory → Feature
                const customPlanFeatures = await ctx.db.feature.findMany({
                    where: {
                        category: {
                            group: {
                                key: { in: safeFeatures.map(f => f.key) }
                            }
                        }
                    },
                    include: {
                        category: {
                            include: {
                                group: true
                            }
                        },
                        subFeatures: true
                    }
                });

                // Create UserFeatureUsage records for each feature in custom plan
                for (const feature of customPlanFeatures) {
                    try {
                        await ctx.db.userFeatureUsage.create({
                            data: {
                                subscriptionId: subscription.id,
                                featureKey: feature.key,
                                usageCount: 0,
                                isEnabled: true,
                                currentTryons: 0,
                                currentSKUs: 0,
                                currentUniqueUsers: 0,
                                maxTryons: null,
                                maxSKUs: null,
                                maxUniqueUsers: null
                            }
                        });
                        console.log(`✅ UserFeatureUsage created for custom plan feature: ${feature.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserFeatureUsage for custom plan feature ${feature.key}:`, error);
                    }
                }

                // 🔥 AUTO-GENERATE USERCATEGORYUSAGE RECORDS UNTUK CUSTOM PLAN
                console.log('🚀 Auto-generating UserCategoryUsage records for custom plan...');
                
                const customPlanCategories = await ctx.db.featureCategory.findMany({
                    where: {
                        group: {
                            key: { in: safeFeatures.map(f => f.key) }
                        }
                    }
                });

                for (const category of customPlanCategories) {
                    try {
                        await ctx.db.userCategoryUsage.create({
                            data: {
                                subscriptionId: subscription.id,
                                categoryKey: category.key,
                                usageCount: 0,
                                isEnabled: true,
                                limit: null
                            }
                        });
                        console.log(`✅ UserCategoryUsage created for custom plan category: ${category.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserCategoryUsage for custom plan category ${category.key}:`, error);
                    }
                }

                console.log(`🎉 Successfully auto-generated usage records for custom plan: ${customPlanFeatures.length} features and ${customPlanCategories.length} categories`);
            }

            // Create success notification for user
            try {
                await ctx.db.notification.create({
                    data: {
                        userId,
                        type: "SUCCESS",
                        category: "BILLING_ALERT",
                        title: "Subscription Successful! 🎉",
                        message: `Congratulations! Your subscription has been activated successfully. You now have access to all the features included in your plan.`,
                    },
                });
            } catch (notificationError) {
                // Log error, but don't fail the subscription process
                console.error('Failed to create notification:', notificationError);
            }

            return {
                message: "Subscription created successfully",
                subscriptionId: subscription.id,
            };
        }),

    getTeamSubscription: protectedProcedure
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
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    teamId,
                    status: "ACTIVE",
                    endDate: {
                        gt: new Date(),
                    },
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
                },
            });

            // Debug logging
            console.log(`🔍 getTeamSubscription Debug:`);
            console.log(`- Team ID: ${teamId}`);
            console.log(`- User ID: ${userId}`);
            console.log(`- Found subscription:`, subscription ? 'YES' : 'NO');
            if (subscription) {
                console.log(`- Subscription status: ${subscription.status}`);
                console.log(`- Subscription end date: ${subscription.endDate}`);
                console.log(`- Plan name: ${subscription.plan?.name}`);
            }

            return subscription;
        }),

    getMySubscription: protectedProcedure.query(async ({ ctx }) => {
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
                status: "ACTIVE", // kamu bisa hilangkan ini kalau mau semua status
                endDate: {
                    gt: new Date(), // masih aktif
                },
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
            },
        });

        // If no team-based subscription found, try user-based subscription
        if (!subscription) {
            subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId,
                    status: "ACTIVE", // kamu bisa hilangkan ini kalau mau semua status
                    endDate: {
                        gt: new Date(), // masih aktif
                    },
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
                },
            });
        }

        // error apabila user baru
        if (!subscription) {
            throw new TRPCError({
                code: "NOT_FOUND",
                message: "You don't have an active subscription.",
            });
        }

        return subscription;
    }),

    upgradePlan: protectedProcedure
        .input(upgradePlanSchema)
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { planId, features, price, periodInDays, teamId } = input;

            // ✅ Cek subscription aktif saat ini - prioritaskan team subscription jika teamId disediakan
            let currentSub;
            if (teamId) {
                // Check if user is member of the team
                const teamMember = await ctx.db.teamUser.findFirst({
                    where: {
                        teamId,
                        userId,
                        isActive: true,
                    },
                });

                if (!teamMember) {
                    throw new TRPCError({ 
                        code: "FORBIDDEN", 
                        message: "You are not a member of this team" 
                    });
                }

                // Get team's subscription with API key
                currentSub = await ctx.db.subscription.findFirst({
                    where: { 
                        teamId: teamId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                    include: {
                        plan: true,
                        apiKey: true, // Include existing API key
                    },
                });
            } else {
                // Get user's individual subscription with API key
                currentSub = await ctx.db.subscription.findFirst({
                    where: { 
                        userId: userId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                    include: {
                        plan: true,
                        apiKey: true, // Include existing API key
                    },
                });
            }

            if (!currentSub) {
                const subscriptionType = teamId ? "team" : "user";
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: `You don't have an active ${subscriptionType} subscription to upgrade.`,
                });
            }

            // ✅ Validasi: hanya upgrade ke plan lebih mahal
            if (price <= currentSub.plan.price) {
                throw new TRPCError({
                    code: "BAD_REQUEST",
                    message: "You can only upgrade to a higher-priced plan.",
                });
            }

            // ✅ Pastikan teamId yang dikirim valid
            let targetTeamId = teamId;
            if (!targetTeamId) {
                // Fallback: cari team default user
                const userDefaultTeam = await ctx.db.team.findFirst({
                    where: {
                        members: {
                            some: {
                                userId: userId,
                                role: "OWNER"
                            }
                        }
                    }
                });
                targetTeamId = userDefaultTeam?.id;
            }

            // ✅ Nonaktifkan subscription aktif lain di team (selain subscription yang sedang di-upgrade)
            if (targetTeamId) {
                await ctx.db.subscription.updateMany({
                    where: {
                        teamId: targetTeamId,
                        status: "ACTIVE",
                        endDate: { gt: new Date() },
                        id: { not: currentSub.id } // Exclude current subscription
                    },
                    data: {
                        status: "INACTIVE"
                    }
                });
            }

            // ❌ Tandai subscription lama jadi INACTIVE
            await ctx.db.subscription.update({
                where: { id: currentSub.id },
                data: { 
                    status: "INACTIVE"
                },
            });

            // ✅ Buat subscription baru (upgrade)
            const newSubscription = await ctx.db.subscription.create({
                data: {
                    userId,
                    planId,
                    status: "ACTIVE",
                    startDate: new Date(),
                    endDate: addDays(new Date(), periodInDays),
                    requestLimit: 0,
                    teamId: targetTeamId, // Gunakan teamId yang dikirim dari frontend
                    billing: {
                        create: {
                            userId, // ✅ Gunakan userId yang sudah ada di function ini
                            amountPaid: price,
                            method: "manual",
                            paidAt: new Date(),
                            status: "PAID",
                        },
                    },
                },
                include: { billing: true },
            });

            // Update team with new subscription ID if team exists
            if (targetTeamId) {
                await ctx.db.team.update({
                    where: { id: targetTeamId },
                    data: { subscriptionId: newSubscription.id }
                });
            }

            // ✅ Gunakan API key yang sudah ada dari subscription lama
            if (currentSub.apiKey) {
                await ctx.db.apiKey.update({
                    where: { id: currentSub.apiKey.id },
                    data: {
                        subscriptionId: newSubscription.id, // Update subscription reference
                    },
                });
            } else {
                // Fallback: jika tidak ada API key lama, buat yang baru
                const { key, secret } = generateApiKey();
                await ctx.db.apiKey.create({
                    data: {
                        subscriptionId: newSubscription.id,
                        key,
                        secret,
                    },
                });
            }

            await ctx.db.subscriptionHistory.create({
                data: {
                    subscriptionId: newSubscription.id,
                    startDate: newSubscription.startDate,
                    endDate: newSubscription.endDate,
                    status: "ACTIVE",
                },
            });

            // Get the plan details to create proper feature usage records
            const planDetails = await ctx.db.servicePlan.findUnique({
                where: { id: planId },
                include: {
                    planGroups: {
                        include: {
                            group: true,
                        },
                    },
                },
            });

            if (planDetails) {
                // Create feature usage records based on the plan's feature groups
                const featureUsageData = planDetails.planGroups.map((planGroup) => ({
                    subscriptionId: newSubscription.id,
                    featureGroupKey: planGroup.group.key,
                    usageCount: 0,
                    limit: planGroup.isUnlimited ? null : (planGroup.requestLimit || 100),
                    isEnabled: planGroup.isEnabled || true,
                }));

                await ctx.db.featureUsage.createMany({
                    data: featureUsageData,
                    skipDuplicates: true,
                });

                // 🔥 AUTO-GENERATE USERFEATUREUSAGE RECORDS UNTUK SETIAP FEATURE (UPGRADE)
                console.log('🚀 Auto-generating UserFeatureUsage records for upgrade plan...');
                
                // Get all features from the plan's feature groups
                // Structure: FeatureGroup → FeatureCategory → Feature
                const allFeatures = await ctx.db.feature.findMany({
                    where: {
                        category: {
                            group: {
                                key: { in: planDetails.planGroups.map(pg => pg.group.key) }
                            }
                        }
                    },
                    include: {
                        category: {
                            include: {
                                group: true
                            }
                        },
                        subFeatures: true
                    }
                });

                // Create UserFeatureUsage records for each feature
                for (const feature of allFeatures) {
                    try {
                        await ctx.db.userFeatureUsage.create({
                            data: {
                                subscriptionId: newSubscription.id,
                                featureKey: feature.key,
                                usageCount: 0,
                                isEnabled: true,
                                currentTryons: 0,
                                currentSKUs: 0,
                                currentUniqueUsers: 0,
                                maxTryons: null,
                                maxSKUs: null,
                                maxUniqueUsers: null
                            }
                        });
                        console.log(`✅ UserFeatureUsage created for upgrade plan feature: ${feature.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserFeatureUsage for upgrade plan feature ${feature.key}:`, error);
                    }
                }

                // 🔥 AUTO-GENERATE USERCATEGORYUSAGE RECORDS UNTUK SETIAP CATEGORY (UPGRADE)
                console.log('🚀 Auto-generating UserCategoryUsage records for upgrade plan...');
                
                const allCategories = await ctx.db.featureCategory.findMany({
                    where: {
                        group: {
                            key: { in: planDetails.planGroups.map(pg => pg.group.key) }
                        }
                    }
                });

                for (const category of allCategories) {
                    try {
                        await ctx.db.userCategoryUsage.create({
                            data: {
                                subscriptionId: newSubscription.id,
                                categoryKey: category.key,
                                usageCount: 0,
                                isEnabled: true,
                                limit: null
                            }
                        });
                        console.log(`✅ UserCategoryUsage created for upgrade plan category: ${category.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserCategoryUsage for upgrade plan category ${category.key}:`, error);
                    }
                }

                console.log(`🎉 Successfully auto-generated usage records for upgrade plan: ${allFeatures.length} features and ${allCategories.length} categories`);

            } else {
                // Fallback: create feature usage for custom plan features
                await ctx.db.featureUsage.createMany({
                    data: features.map((f) => ({
                        subscriptionId: newSubscription.id,
                        featureGroupKey: f.key,
                        usageCount: 0,
                        limit: f.limit ?? 100,
                        isEnabled: true,
                    })),
                    skipDuplicates: true,
                });

                // 🔥 AUTO-GENERATE USERFEATUREUSAGE RECORDS UNTUK CUSTOM PLAN UPGRADE
                console.log('🚀 Auto-generating UserFeatureUsage records for custom plan upgrade...');
                
                // Structure: FeatureGroup → FeatureCategory → Feature
                const customPlanFeatures = await ctx.db.feature.findMany({
                    where: {
                        category: {
                            group: {
                                key: { in: features.map(f => f.key) }
                            }
                        }
                    },
                    include: {
                        category: {
                            include: {
                                group: true
                            }
                        },
                        subFeatures: true
                    }
                });

                for (const feature of customPlanFeatures) {
                    try {
                        await ctx.db.userFeatureUsage.create({
                            data: {
                                subscriptionId: newSubscription.id,
                                featureKey: feature.key,
                                usageCount: 0,
                                isEnabled: true,
                                currentTryons: 0,
                                currentSKUs: 0,
                                currentUniqueUsers: 0,
                                maxTryons: null,
                                maxSKUs: null,
                                maxUniqueUsers: null
                            }
                        });
                        console.log(`✅ UserFeatureUsage created for custom plan upgrade feature: ${feature.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserFeatureUsage for custom plan upgrade feature ${feature.key}:`, error);
                    }
                }

                // 🔥 AUTO-GENERATE USERCATEGORYUSAGE RECORDS UNTUK CUSTOM PLAN UPGRADE
                console.log('🚀 Auto-generating UserCategoryUsage records for custom plan upgrade...');
                
                const customPlanCategories = await ctx.db.featureCategory.findMany({
                    where: {
                        group: {
                            key: { in: features.map(f => f.key) }
                        }
                    }
                });

                for (const category of customPlanCategories) {
                    try {
                        await ctx.db.userCategoryUsage.create({
                            data: {
                                subscriptionId: newSubscription.id,
                                categoryKey: category.key,
                                usageCount: 0,
                                isEnabled: true,
                                limit: null
                            }
                        });
                        console.log(`✅ UserCategoryUsage created for custom plan upgrade category: ${category.key}`);
                    } catch (error) {
                        console.error(`❌ Failed to create UserCategoryUsage for custom plan upgrade category ${category.key}:`, error);
                    }
                }

                console.log(`🎉 Successfully auto-generated usage records for custom plan upgrade: ${customPlanFeatures.length} features and ${customPlanCategories.length} categories`);
            }

            // Create success notification for plan upgrade
            try {
                await ctx.db.notification.create({
                    data: {
                        userId,
                        type: "SUCCESS",
                        category: "BILLING_ALERT",
                        title: "Plan Upgrade Successful! 🚀",
                        message: `Your plan has been upgraded successfully! You now have access to more features and higher limits.`,
                    },
                });
            } catch (notificationError) {
                // Log error, but don't fail the upgrade process
                console.error('Failed to create notification:', notificationError);
            }

            return {
                message: "Upgrade berhasil",
                subscriptionId: newSubscription.id,
            };
        }),

    getUserPlan: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;

        // Ambil subscription aktif user
        const subscription = await ctx.db.subscription.findFirst({
            where: {
                userId,
                status: "ACTIVE", // atau sesuaikan enum kamu
            },
            include: {
                plan: {
                    include: {
                        planGroups: {
                            include: {
                                group: true,
                            },
                        },
                    },
                },
            },
        });

        if (!subscription?.plan) return null;

        const plan = subscription.plan;

        return {
            id: plan.number ?? 1,
            name: plan.name,
            description: plan.description,
            // icon: plan.icon ?? null,
            enabled: false,
            usage: subscription.currentUsage, // ambil dari Subscription
            features: plan.planGroups.map((pf) => pf.group.name),
        };
    }),

    // Sync missing feature usage for existing subscriptions
    syncMissingFeatureUsage: protectedProcedure.mutation(async ({ ctx }) => {
        const userId = ctx.session.user.id;
        
        // Get user's active subscription
        const subscription = await ctx.db.subscription.findFirst({
            where: {
                userId,
                status: "ACTIVE",
            },
            include: {
                plan: {
                    include: {
                        planGroups: {
                            include: {
                                group: true,
                            },
                        },
                    },
                },
            },
        });

        if (!subscription) {
            throw new TRPCError({
                code: "NOT_FOUND",
                message: "No active subscription found.",
            });
        }

        // Get existing feature usage records
        const existingFeatureUsages = await ctx.db.featureUsage.findMany({
            where: { subscriptionId: subscription.id },
            select: { featureGroupKey: true },
        });

        const existingKeys = existingFeatureUsages.map(fu => fu.featureGroupKey);

        // Find missing feature groups from the plan
        const missingFeatureGroups = subscription.plan.planGroups.filter(
            planGroup => !existingKeys.includes(planGroup.group.key)
        );

        if (missingFeatureGroups.length === 0) {
            return { message: "All feature usage records are already synced." };
        }

        // Create missing feature usage records
        const newFeatureUsages = missingFeatureGroups.map((planGroup) => ({
            subscriptionId: subscription.id,
            featureGroupKey: planGroup.group.key,
            usageCount: 0,
            limit: planGroup.isUnlimited ? null : (planGroup.requestLimit || 100),
            isEnabled: planGroup.isEnabled || true,
        }));

        await ctx.db.featureUsage.createMany({
            data: newFeatureUsages,
            skipDuplicates: true,
        });

        return {
            message: `Synced ${missingFeatureGroups.length} missing feature usage records.`,
            syncedFeatures: missingFeatureGroups.map(fg => fg.group.key),
        };
    }),

    // Admin: Sync all missing feature usage records
    adminSyncAllFeatureUsage: protectedProcedure
        .input(z.object({
            subscriptionId: z.string().optional(), // Optional: sync specific subscription
        }))
        .mutation(async ({ ctx, input }) => {
            // Check if user is admin
            if (ctx.session.user.role !== "ADMIN") {
                throw new TRPCError({
                    code: "FORBIDDEN",
                    message: "Only admins can perform this action.",
                });
            }

            let subscriptions;
            
            if (input.subscriptionId) {
                // Sync specific subscription
                subscriptions = await ctx.db.subscription.findMany({
                    where: { id: input.subscriptionId },
                    include: {
                        plan: {
                            include: {
                                planGroups: {
                                    include: {
                                        group: true,
                                    },
                                },
                            },
                        },
                    },
                });
            } else {
                // Sync all active subscriptions
                subscriptions = await ctx.db.subscription.findMany({
                    where: { status: "ACTIVE" },
                    include: {
                        plan: {
                            include: {
                                planGroups: {
                                    include: {
                                        group: true,
                                    },
                                },
                            },
                        },
                    },
                });
            }

            let totalSynced = 0;
            const results = [];

            for (const subscription of subscriptions) {
                if (!subscription.plan) continue;

                // Get existing feature usage records
                const existingFeatureUsages = await ctx.db.featureUsage.findMany({
                    where: { subscriptionId: subscription.id },
                    select: { featureGroupKey: true },
                });

                const existingKeys = existingFeatureUsages.map(fu => fu.featureGroupKey);

                // Find missing feature groups from the plan
                const missingFeatureGroups = subscription.plan.planGroups.filter(
                    planGroup => !existingKeys.includes(planGroup.group.key)
                );

                if (missingFeatureGroups.length > 0) {
                    // Create missing feature usage records
                    const newFeatureUsages = missingFeatureGroups.map((planGroup) => ({
                        subscriptionId: subscription.id,
                        featureGroupKey: planGroup.group.key,
                        usageCount: 0,
                        limit: planGroup.isUnlimited ? null : (planGroup.requestLimit || 100),
                        isEnabled: planGroup.isEnabled || true,
                    }));

                    await ctx.db.featureUsage.createMany({
                        data: newFeatureUsages,
                        skipDuplicates: true,
                    });

                    totalSynced += missingFeatureGroups.length;
                    results.push({
                        subscriptionId: subscription.id,
                        syncedFeatures: missingFeatureGroups.map(fg => fg.group.key),
                        count: missingFeatureGroups.length,
                    });
                }
            }

            return {
                message: `Synced ${totalSynced} missing feature usage records across ${subscriptions.length} subscriptions.`,
                totalSynced,
                results,
            };
        }),

});
