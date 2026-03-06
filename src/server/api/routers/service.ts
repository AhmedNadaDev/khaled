import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";

export const ServiceRouter = createTRPCRouter({
    // Get team-specific services
    getTeamService: protectedProcedure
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

            // Get team's subscription to determine available services
            const teamSubscription = await ctx.db.subscription.findFirst({
                where: {
                    teamId,
                    status: "ACTIVE",
                    endDate: {
                        gt: new Date(),
                    },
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

            if (!teamSubscription) {
                // Debug logging
                console.log(`🔍 getTeamService Debug:`);
                console.log(`- Team ID: ${teamId}`);
                console.log(`- User ID: ${userId}`);
                console.log(`- No active subscription found for team`);
                // Return empty array if no active subscription
                return [];
            }

            // Get feature groups that are included in the team's plan
            const availableGroups = teamSubscription.plan.planGroups
                .filter(planGroup => planGroup.isEnabled)
                .map(planGroup => planGroup.group);

            // Debug logging
            console.log(`🔍 getTeamService Debug:`);
            console.log(`- Team ID: ${teamId}`);
            console.log(`- User ID: ${userId}`);
            console.log(`- Found subscription: YES`);
            console.log(`- Plan name: ${teamSubscription.plan.name}`);
            console.log(`- Available groups: ${availableGroups.length}`);

            return availableGroups;
        }),

    // Get all feature groups with full hierarchy
    getService: publicProcedure.query(async ({ ctx }) => {
        return await ctx.db.featureGroup.findMany({
            include: {
                categories: {
                    include: {
                        features: {
                            include: {
                                subFeatures: {
                                    include: {
                                        options: {
                                            include: {
                                                variants: true
                                            }
                                        }
                                    }
                                },
                            },
                        },
                    },
                },
            },
        });
    }),

    // Get feature groups for specific brand (admin use)
    getFeatureGroupsForBrand: protectedProcedure
        .input(z.object({ brandId: z.string() }))
        .query(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Get feature groups that are available for this subscription plan
            const groups = await ctx.db.featureGroup.findMany({
                where: {
                    plans: {
                        some: { planId: subscription.planId }
                    }
                },
                include: {
                    categories: {
                        include: {
                            features: {
                                include: {
                                    subFeatures: {
                                        include: {
                                            options: {
                                                include: {
                                                    variants: true
                                                }
                                            }
                                        }
                                    },
                                },
                            },
                        },
                    },
                    plans: {
                        where: { planId: subscription.planId },
                        include: { plan: true },
                    },
                },
            });

            // Get usage data for this subscription
            const featureUsages = await ctx.db.featureUsage.findMany({
                where: { subscriptionId: subscription.id },
            });

            const categoryUsages = await ctx.db.userCategoryUsage.findMany({
                where: { subscriptionId: subscription.id },
            });

            // Get user usage data for features and subfeatures
            const userFeatureUsages = await ctx.db.userFeatureUsage.findMany({
                where: { subscriptionId: subscription.id }
            });
            const userSubFeatureUsages = await ctx.db.userSubFeatureUsage.findMany({
                where: { subscriptionId: subscription.id }
            });
            const userOptionUsages = await ctx.db.userOptionUsage.findMany({
                where: { subscriptionId: subscription.id }
            });
            const userVariantUsages = await ctx.db.userVariantUsage.findMany({
                where: { subscriptionId: subscription.id }
            });

            // Create maps for quick lookup
            const featureUsagesMap = Object.fromEntries(
                featureUsages.map((usage) => [usage.featureGroupKey, usage])
            );

            const categoryUsagesMap = Object.fromEntries(
                categoryUsages.map((usage) => [usage.categoryKey, usage])
            );

            const userFeatureUsagesMap = userFeatureUsages.reduce((acc, usage) => {
                acc[usage.featureKey] = usage;
                return acc;
            }, {} as Record<string, any>);
            const userSubFeatureUsagesMap = userSubFeatureUsages.reduce((acc, usage) => {
                acc[usage.subFeatureKey] = usage;
                return acc;
            }, {} as Record<string, any>);
            const userOptionUsagesMap = userOptionUsages.reduce((acc, usage) => {
                acc[usage.optionKey] = usage;
                return acc;
            }, {} as Record<string, any>);
            const userVariantUsagesMap = userVariantUsages.reduce((acc, usage) => {
                acc[usage.variantKey] = usage;
                return acc;
            }, {} as Record<string, any>);

            return groups.map((group) => {
                const defaultIsEnabled = group.plans[0]?.isEnabled ?? false;
                const userUsage = featureUsagesMap[group.key];

                return {
                    id: group.id,
                    featureUsageId: userUsage?.id ?? null,
                    name: group.name,
                    key: group.key,
                    description: group.description,
                    price: group.price, // 👈 Add price field
                    createdAt: group.createdAt,
                    // Token information
                    usageCount: userUsage?.usageCount ?? 0,
                    limit: userUsage?.limit ?? group.plans[0]?.requestLimit ?? 0,
                    isUnlimited: group.plans[0]?.isUnlimited ?? false,
                    lastResetDate: userUsage?.lastResetDate,
                    requestLimit: group.plans[0]?.requestLimit ?? 0,

                    categories: group.categories.map((category) => {
                        const userCategoryUsage = categoryUsagesMap[category.key];

                        return {
                            id: category.id,
                            name: category.name,
                            key: category.key,
                            description: category.description,
                            isAvailable: category.isAvailable,           // Admin control
                            isEnabledByUser: userCategoryUsage?.isEnabled ?? true, // User control
                            usageCount: userCategoryUsage?.usageCount ?? 0,

                            features: category.features.map((feature) => {
                                const userFeatureUsage = userFeatureUsagesMap[feature.key];

                                return {
                                    id: feature.id,
                                    name: feature.name,
                                    key: feature.key,
                                    isAvailableBrand: userFeatureUsage?.isEnabled ?? feature.isAvailableBrand,     // User control first, fallback to global
                                    isEnabledByUser: userFeatureUsage?.isEnabled ?? true, // User control
                                    usageCount: userFeatureUsage?.usageCount ?? 0,
                                    
                                    // 👈 Tambahan: Limit granular per feature
                                    maxTryons: userFeatureUsage?.maxTryons ?? feature.maxTryons,
                                    maxSKUs: userFeatureUsage?.maxSKUs ?? feature.maxSKUs,
                                    maxUniqueUsers: userFeatureUsage?.maxUniqueUsers ?? feature.maxUniqueUsers,
                                    currentTryons: userFeatureUsage?.currentTryons ?? 0,
                                    currentSKUs: userFeatureUsage?.currentSKUs ?? 0,
                                    currentUniqueUsers: userFeatureUsage?.currentUniqueUsers ?? 0,

                                    subFeatures: feature.subFeatures.map((subFeature) => {
                                        const userSubFeatureUsage = userSubFeatureUsagesMap[subFeature.key];
                                        return {
                                            id: subFeature.id,
                                            name: subFeature.name,
                                            key: subFeature.key,
                                            description: subFeature.description,
                                            isAvailableBrand: userSubFeatureUsage?.isEnabled ?? subFeature.isAvailableBrand,
                                            isEnabledByUser: userSubFeatureUsage?.isEnabled ?? true,
                                            usageCount: userSubFeatureUsage?.usageCount ?? 0,
                                            limit: userSubFeatureUsage?.limit ?? 0,
                                            
                                            // 👈 Tambahan: Limit granular per subfeature
                                            maxTryons: userSubFeatureUsage?.maxTryons ?? subFeature.maxTryons,
                                            maxSKUs: userSubFeatureUsage?.maxSKUs ?? subFeature.maxSKUs,
                                            maxUniqueUsers: userSubFeatureUsage?.maxUniqueUsers ?? subFeature.maxUniqueUsers,
                                            currentTryons: userSubFeatureUsage?.currentTryons ?? 0,
                                            currentSKUs: userSubFeatureUsage?.currentSKUs ?? 0,
                                            currentUniqueUsers: userSubFeatureUsage?.currentUniqueUsers ?? 0,
                                            
                                            options: subFeature.options?.map((option) => {
                                                const userOptionUsage = userOptionUsagesMap[option.key];
                                                return {
                                                    id: option.id,
                                                    name: option.name,
                                                    key: option.key,
                                                    description: option.description,
                                                    isAvailableBrand: userOptionUsage?.isEnabled ?? option.isAvailableBrand,
                                                    isEnabledByUser: userOptionUsage?.isEnabled ?? true,
                                                    usageCount: userOptionUsage?.usageCount ?? 0,
                                                    limit: userOptionUsage?.limit ?? 0,
                                                    
                                                    // 👈 Tambahan: Limit granular per option
                                                    maxTryons: userOptionUsage?.maxTryons ?? option.maxTryons,
                                                    maxSKUs: userOptionUsage?.maxSKUs ?? option.maxSKUs,
                                                    maxUniqueUsers: userOptionUsage?.maxUniqueUsers ?? option.maxUniqueUsers,
                                                    currentTryons: userOptionUsage?.currentTryons ?? 0,
                                                    currentSKUs: userOptionUsage?.currentSKUs ?? 0,
                                                    currentUniqueUsers: userOptionUsage?.currentUniqueUsers ?? 0,
                                                    
                                                    variants: option.variants?.map((variant) => {
                                                        const userVariantUsage = userVariantUsagesMap[variant.key];
                                                        return {
                                                            id: variant.id,
                                                            name: variant.name,
                                                            key: variant.key,
                                                            description: variant.description,
                                                            isAvailableBrand: userVariantUsage?.isEnabled ?? variant.isAvailableBrand,
                                                            isEnabledByUser: userVariantUsage?.isEnabled ?? true,
                                                            usageCount: userVariantUsage?.usageCount ?? 0,
                                                            limit: userVariantUsage?.limit ?? 0,
                                                            
                                                            // 👈 Tambahan: Limit granular per variant
                                                            maxTryons: userVariantUsage?.maxTryons ?? variant.maxTryons,
                                                            maxSKUs: userVariantUsage?.maxSKUs ?? variant.maxSKUs,
                                                            maxUniqueUsers: userVariantUsage?.maxUniqueUsers ?? variant.maxUniqueUsers,
                                                            currentTryons: userVariantUsage?.currentTryons ?? 0,
                                                            currentSKUs: userVariantUsage?.currentSKUs ?? 0,
                                                            currentUniqueUsers: userVariantUsage?.currentUniqueUsers ?? 0,
                                                        };
                                                    }) ?? [],
                                                };
                                            }) ?? [],
                                        };
                                    }),
                                };
                            }),
                        };
                    }),

                    isEnabled: userUsage?.isEnabled ?? defaultIsEnabled,
                    isUnlimited: group.plans[0]?.isUnlimited ?? false,
                    requestLimit: group.plans[0]?.requestLimit ?? 0,
                    usageCount: userUsage?.usageCount ?? 0,
                };
        });
    }),

    // Get feature groups for specific team (admin use)
    getFeatureGroupsForTeam: protectedProcedure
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
                throw new TRPCError({ code: "NOT_FOUND", message: "Team not found" });
            }

            const activeSubscription = team.subscriptions[0];
            if (!activeSubscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this team" });
            }

            // Get feature groups that are available for this subscription plan
            const groups = await ctx.db.featureGroup.findMany({
                where: {
                    plans: {
                        some: { planId: activeSubscription.planId }
                    }
                },
                include: {
                    categories: {
                        include: {
                            features: {
                                include: {
                                    subFeatures: {
                                        include: {
                                            options: {
                                                include: {
                                                    variants: true
                                                }
                                            }
                                        }
                                    },
                                },
                            },
                        },
                    },
                    plans: {
                        where: { planId: activeSubscription.planId },
                        include: { plan: true },
                    },
                },
            });

            // Get usage data for this subscription
            const featureUsages = await ctx.db.featureUsage.findMany({
                where: { subscriptionId: activeSubscription.id },
            });

            const categoryUsages = await ctx.db.userCategoryUsage.findMany({
                where: { subscriptionId: activeSubscription.id },
            });

            // Get user usage data for features and subfeatures
            const userFeatureUsages = await ctx.db.userFeatureUsage.findMany({
                where: { subscriptionId: activeSubscription.id }
            });
            const userSubFeatureUsages = await ctx.db.userSubFeatureUsage.findMany({
                where: { subscriptionId: activeSubscription.id }
            });
            const userOptionUsages = await ctx.db.userOptionUsage.findMany({
                where: { subscriptionId: activeSubscription.id }
            });
            const userVariantUsages = await ctx.db.userVariantUsage.findMany({
                where: { subscriptionId: activeSubscription.id }
            });

            // Create maps for quick lookup
            const featureUsagesMap = Object.fromEntries(
                featureUsages.map((usage) => [usage.featureGroupKey, usage])
            );

            const categoryUsagesMap = Object.fromEntries(
                categoryUsages.map((usage) => [usage.categoryKey, usage])
            );

            const userFeatureUsagesMap = userFeatureUsages.reduce((acc, usage) => {
                acc[usage.featureKey] = usage;
                return acc;
            }, {} as Record<string, any>);
            const userSubFeatureUsagesMap = userSubFeatureUsages.reduce((acc, usage) => {
                acc[usage.subFeatureKey] = usage;
                return acc;
            }, {} as Record<string, any>);
            const userOptionUsagesMap = userOptionUsages.reduce((acc, usage) => {
                acc[usage.optionKey] = usage;
                return acc;
            }, {} as Record<string, any>);
            const userVariantUsagesMap = userVariantUsages.reduce((acc, usage) => {
                acc[usage.variantKey] = usage;
                return acc;
            }, {} as Record<string, any>);

            return groups.map((group) => {
                const defaultIsEnabled = group.plans[0]?.isEnabled ?? false;
                const userUsage = featureUsagesMap[group.key];

                return {
                    id: group.id,
                    featureUsageId: userUsage?.id ?? null,
                    name: group.name,
                    key: group.key,
                    description: group.description,
                    price: group.price,
                    createdAt: group.createdAt,
                    usageCount: userUsage?.usageCount ?? 0,
                    limit: userUsage?.limit ?? group.plans[0]?.requestLimit ?? 0,
                    isUnlimited: group.plans[0]?.isUnlimited ?? false,
                    lastResetDate: userUsage?.lastResetDate,
                    requestLimit: group.plans[0]?.requestLimit ?? 0,

                    categories: group.categories.map((category) => {
                        const userCategoryUsage = categoryUsagesMap[category.key];

                        return {
                            id: category.id,
                            name: category.name,
                            key: category.key,
                            description: category.description,
                            isAvailable: category.isAvailable,
                            isEnabledByUser: userCategoryUsage?.isEnabled ?? true,
                            usageCount: userCategoryUsage?.usageCount ?? 0,

                            features: category.features.map((feature) => {
                                const userFeatureUsage = userFeatureUsagesMap[feature.key];

                                return {
                                    id: feature.id,
                                    name: feature.name,
                                    key: feature.key,
                                    isAvailableBrand: userFeatureUsage?.isEnabled ?? feature.isAvailableBrand,
                                    isEnabledByUser: userFeatureUsage?.isEnabled ?? true,
                                    usageCount: userFeatureUsage?.usageCount ?? 0,
                                    
                                    maxTryons: userFeatureUsage?.maxTryons ?? feature.maxTryons,
                                    maxSKUs: userFeatureUsage?.maxSKUs ?? feature.maxSKUs,
                                    maxUniqueUsers: userFeatureUsage?.maxUniqueUsers ?? feature.maxUniqueUsers,
                                    currentTryons: userFeatureUsage?.currentTryons ?? 0,
                                    currentSKUs: userFeatureUsage?.currentSKUs ?? 0,
                                    currentUniqueUsers: userFeatureUsage?.currentUniqueUsers ?? 0,

                                    subFeatures: feature.subFeatures.map((subFeature) => {
                                        const userSubFeatureUsage = userSubFeatureUsagesMap[subFeature.key];
                                        return {
                                            id: subFeature.id,
                                            name: subFeature.name,
                                            key: subFeature.key,
                                            description: subFeature.description,
                                            isAvailableBrand: userSubFeatureUsage?.isEnabled ?? subFeature.isAvailableBrand,
                                            isEnabledByUser: userSubFeatureUsage?.isEnabled ?? true,
                                            usageCount: userSubFeatureUsage?.usageCount ?? 0,
                                            limit: userSubFeatureUsage?.limit ?? 0,
                                            
                                            maxTryons: userSubFeatureUsage?.maxTryons ?? subFeature.maxTryons,
                                            maxSKUs: userSubFeatureUsage?.maxSKUs ?? subFeature.maxSKUs,
                                            maxUniqueUsers: userSubFeatureUsage?.maxUniqueUsers ?? subFeature.maxUniqueUsers,
                                            currentTryons: userSubFeatureUsage?.currentTryons ?? 0,
                                            currentSKUs: userSubFeatureUsage?.currentSKUs ?? 0,
                                            currentUniqueUsers: userSubFeatureUsage?.currentUniqueUsers ?? 0,
                                            
                                            options: subFeature.options?.map((option) => {
                                                const userOptionUsage = userOptionUsagesMap[option.key];
                                                return {
                                                    id: option.id,
                                                    name: option.name,
                                                    key: option.key,
                                                    description: option.description,
                                                    isAvailableBrand: userOptionUsage?.isEnabled ?? option.isAvailableBrand,
                                                    isEnabledByUser: userOptionUsage?.isEnabled ?? true,
                                                    usageCount: userOptionUsage?.usageCount ?? 0,
                                                    limit: userOptionUsage?.limit ?? 0,
                                                    
                                                    maxTryons: userOptionUsage?.maxTryons ?? option.maxTryons,
                                                    maxSKUs: userOptionUsage?.maxSKUs ?? option.maxSKUs,
                                                    maxUniqueUsers: userOptionUsage?.maxUniqueUsers ?? option.maxUniqueUsers,
                                                    currentTryons: userOptionUsage?.currentTryons ?? 0,
                                                    currentSKUs: userOptionUsage?.currentSKUs ?? 0,
                                                    currentUniqueUsers: userOptionUsage?.currentUniqueUsers ?? 0,
                                                    
                                                    variants: option.variants?.map((variant) => {
                                                        const userVariantUsage = userVariantUsagesMap[variant.key];
                                                        return {
                                                            id: variant.id,
                                                            name: variant.name,
                                                            key: variant.key,
                                                            description: variant.description,
                                                            isAvailableBrand: userVariantUsage?.isEnabled ?? variant.isAvailableBrand,
                                                            isEnabledByUser: userVariantUsage?.isEnabled ?? true,
                                                            usageCount: userVariantUsage?.usageCount ?? 0,
                                                            limit: userVariantUsage?.limit ?? 0,
                                                            
                                                            maxTryons: userVariantUsage?.maxTryons ?? variant.maxTryons,
                                                            maxSKUs: userVariantUsage?.maxSKUs ?? variant.maxSKUs,
                                                            maxUniqueUsers: userVariantUsage?.maxUniqueUsers ?? variant.maxUniqueUsers,
                                                            currentTryons: userVariantUsage?.currentTryons ?? 0,
                                                            currentSKUs: userVariantUsage?.currentSKUs ?? 0,
                                                            currentUniqueUsers: userVariantUsage?.currentUniqueUsers ?? 0,
                                                        };
                                                    }) ?? [],
                                                };
                                            }) ?? [],
                                        };
                                    }),
                                };
                            }),
                        };
                    }),

                    isEnabled: userUsage?.isEnabled ?? defaultIsEnabled,
                    isUnlimited: group.plans[0]?.isUnlimited ?? false,
                    requestLimit: group.plans[0]?.requestLimit ?? 0,
                    usageCount: userUsage?.usageCount ?? 0,
                };
            });
        }),

    // Create new feature group
    createService: publicProcedure
        .input(
            z.object({
                name: z.string(),
                key: z.string(),
                isAvailable: z.boolean().default(true),
                description: z.string().optional(),
                price: z.number().optional(), // 👈 Add price field
                type: z.enum(['feature-groups', 'categories', 'features', 'subfeatures', 'options', 'variants']),
                groupId: z.string().optional(), // For categories
                categoryId: z.string().optional(), // For features
                featureId: z.string().optional(), // For subfeatures
                subFeatureId: z.string().optional(), // For options
                optionId: z.string().optional(), // For variants
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { type, groupId, categoryId, featureId, subFeatureId, optionId, ...data } = input;
            
            switch (type) {
                case 'feature-groups':
                    return await ctx.db.featureGroup.create({ data });
                case 'categories':
                    return await ctx.db.featureCategory.create({ 
                        data: { ...data, groupId: groupId! } 
                    });
                case 'features':
                    // Feature model doesn't have description field
                    const { description: _, ...featureData } = data;
                    return await ctx.db.feature.create({ 
                        data: { ...featureData, categoryId: categoryId! } 
                    });
                case 'subfeatures':
                    return await ctx.db.subFeature.create({ 
                        data: { ...data, featureId: featureId! } 
                    });
                case 'options':
                    return await ctx.db.option.create({ 
                        data: { ...data, subFeatureId: subFeatureId! } 
                    });
                case 'variants':
                    return await ctx.db.variant.create({ 
                        data: { ...data, optionId: optionId! } 
                    });
                default:
                    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid type" });
            }
        }),

    // Update service (any type)
    updateService: publicProcedure
        .input(
            z.object({
                id: z.string(),
                name: z.string(),
                key: z.string(),
                isAvailable: z.boolean(),
                description: z.string().optional(),
                price: z.number().optional(), // 👈 Add price field
                type: z.enum(['feature-groups', 'categories', 'features', 'subfeatures', 'options', 'variants']),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { type, ...data } = input;
            
            switch (type) {
                case 'feature-groups':
            return await ctx.db.featureGroup.update({
                        where: { id: input.id },
                        data
                    });
                case 'categories':
                    return await ctx.db.featureCategory.update({
                        where: { id: input.id },
                        data
                    });
                case 'features':
                    // Feature model doesn't have description field
                    const { description: _, ...featureData } = data;
                    return await ctx.db.feature.update({
                        where: { id: input.id },
                        data: featureData
                    });
                case 'subfeatures':
                    return await ctx.db.subFeature.update({
                        where: { id: input.id },
                        data
                    });
                case 'options':
                    return await ctx.db.option.update({
                        where: { id: input.id },
                        data
                    });
                case 'variants':
                    return await ctx.db.variant.update({
                        where: { id: input.id },
                        data
                    });
                default:
                    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid type" });
            }
        }),

    // Delete service (any type)
    deleteService: publicProcedure
        .input(
            z.object({
                id: z.string(),
                type: z.enum(['feature-groups', 'categories', 'features', 'subfeatures', 'options', 'variants']),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { type, id } = input;
            
            try {
                switch (type) {
                    case 'feature-groups':
                        // Check if feature group has related data
                        const groupWithRelations = await ctx.db.featureGroup.findUnique({
                where: { id },
                            include: {
                                categories: true,
                                plans: true
                            }
                        });
                        
                        if (groupWithRelations?.categories.length > 0) {
                            throw new TRPCError({ 
                                code: "CONFLICT", 
                                message: "Cannot delete feature group. It has categories. Please delete all categories first." 
                            });
                        }
                        
                        if (groupWithRelations?.plans.length > 0) {
                            throw new TRPCError({ 
                                code: "CONFLICT", 
                                message: "Cannot delete feature group. It is assigned to subscription plans. Please remove from plans first." 
                            });
                        }
                        
                        return await ctx.db.featureGroup.delete({ where: { id } });
                        
                    case 'categories':
                        // Check if category has related data
                        const categoryWithRelations = await ctx.db.featureCategory.findUnique({
                            where: { id },
                            include: {
                                features: true
                            }
                        });
                        
                        if (categoryWithRelations?.features.length > 0) {
                            throw new TRPCError({ 
                                code: "CONFLICT", 
                                message: "Cannot delete category. It has features. Please delete all features first." 
                            });
                        }
                        
                        return await ctx.db.featureCategory.delete({ where: { id } });
                        
                    case 'features':
                        // Check if feature has related data
                        const featureWithRelations = await ctx.db.feature.findUnique({
                            where: { id },
                            include: {
                                subFeatures: true
                            }
                        });
                        
                        if (featureWithRelations?.subFeatures.length > 0) {
                            throw new TRPCError({ 
                                code: "CONFLICT", 
                                message: "Cannot delete feature. It has sub-features. Please delete all sub-features first." 
                            });
                        }
                        
                        return await ctx.db.feature.delete({ where: { id } });
                        
                    case 'subfeatures':
                        // Check if subfeature has related data
                        const subFeatureWithRelations = await ctx.db.subFeature.findUnique({
                            where: { id },
                            include: {
                                options: true
                            }
                        });
                        
                        if (subFeatureWithRelations?.options.length > 0) {
                            throw new TRPCError({ 
                                code: "CONFLICT", 
                                message: "Cannot delete sub-feature. It has options. Please delete all options first." 
                            });
                        }
                        
                        return await ctx.db.subFeature.delete({ where: { id } });
                        
                    case 'options':
                        // Check if option has related data
                        const optionWithRelations = await ctx.db.option.findUnique({
                            where: { id },
                            include: {
                                variants: true
                            }
                        });
                        
                        if (optionWithRelations?.variants.length > 0) {
                            throw new TRPCError({ 
                                code: "CONFLICT", 
                                message: "Cannot delete option. It has variants. Please delete all variants first." 
                            });
                        }
                        
                        return await ctx.db.option.delete({ where: { id } });
                        
                    case 'variants':
                        return await ctx.db.variant.delete({ where: { id } });
                        
                    default:
                        throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid type" });
                }
            } catch (error) {
                if (error instanceof TRPCError) {
                    throw error;
                }
                
                // Handle Prisma foreign key constraint errors
                if (error.code === 'P2003') {
                    const constraintName = error.meta?.target?.[0] || 'related data';
                    throw new TRPCError({ 
                        code: "CONFLICT", 
                        message: `Cannot delete this item. It has ${constraintName}. Please delete all related items first.` 
                    });
                }
                
                throw new TRPCError({ 
                    code: "INTERNAL_SERVER_ERROR", 
                    message: "An error occurred while deleting the item." 
                });
            }
        }),

    // Toggle service availability
    toggleService: publicProcedure
        .input(
            z.object({
                id: z.string(),
                isAvailable: z.boolean(),
                type: z.enum(['feature-groups', 'categories', 'features', 'subfeatures', 'options', 'variants']),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { type, id, isAvailable } = input;
            
            switch (type) {
                case 'feature-groups':
                    return await ctx.db.featureGroup.update({
                        where: { id },
                        data: { isAvailable }
                    });
                case 'categories':
                    return await ctx.db.featureCategory.update({
                        where: { id },
                        data: { isAvailable }
                    });
                case 'features':
                    return await ctx.db.feature.update({
                        where: { id },
                        data: { isAvailable }
                    });
                case 'subfeatures':
                    return await ctx.db.subFeature.update({
                        where: { id },
                        data: { isAvailable }
                    });
                case 'options':
                    return await ctx.db.option.update({
                        where: { id },
                        data: { isAvailable }
                    });
                case 'variants':
                    return await ctx.db.variant.update({
                        where: { id },
                        data: { isAvailable }
                    });
                default:
                    throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid type" });
            }
        }),

    updateUserFeature: protectedProcedure
        .input(
            z.object({
                featureKey: z.string(),
                isEnabled: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: ctx.session.user.id,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "No active subscription found"
                });
            }

            return await ctx.db.userFeatureUsage.upsert({
                where: {
                    subscriptionId_featureKey: {
                        subscriptionId: subscription.id,
                        featureKey: input.featureKey,
                    },
                },
                update: {
                    isEnabled: input.isEnabled,
                },
                create: {
                    subscriptionId: subscription.id,
                    featureKey: input.featureKey,
                    isEnabled: input.isEnabled,
                    usageCount: 0,
                    limit: 0,
                },
            });
        }),

    // Update user sub-feature settings
    updateUserSubFeature: protectedProcedure
        .input(
            z.object({
                subFeatureKey: z.string(),
                isEnabled: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: ctx.session.user.id,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "No active subscription found"
                });
            }

            return await ctx.db.userSubFeatureUsage.upsert({
                where: {
                    subscriptionId_subFeatureKey: {
                        subscriptionId: subscription.id,
                        subFeatureKey: input.subFeatureKey,
                    },
                },
                update: {
                    isEnabled: input.isEnabled,
                },
                create: {
                    subscriptionId: subscription.id,
                    subFeatureKey: input.subFeatureKey,
                    isEnabled: input.isEnabled,
                    usageCount: 0,
                    limit: 0,
                },
            });
        }),

    // Update getFeatureGroupsForCurrentUser - include ALL user settings
    getFeatureGroupsForCurrentUser: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx?.session?.user.id;

        const subscription = await ctx.db.subscription.findFirst({
            where: {
                userId,
                status: 'ACTIVE',
            },
            include: {
                plan: true,
                featureUsages: true,
                categoryUsages: true,
                userFeatureUsages: true,      // 👈 Feature user settings
                userSubFeatureUsages: true,   // 👈 SubFeature user settings
            },
        });

        if (!subscription) {
            throw new TRPCError({
                code: 'NOT_FOUND',
                message: 'No active subscription found'
            });
        }

        const planId = subscription.planId;

        // Create maps for quick lookup
        const featureUsagesMap = Object.fromEntries(
            subscription.featureUsages.map((fu) => [fu.featureGroupKey, fu])
        );
        const categoryUsagesMap = Object.fromEntries(
            subscription.categoryUsages.map((cu) => [cu.categoryKey, cu])
        );
        const userFeatureUsagesMap = Object.fromEntries(
            subscription.userFeatureUsages.map((ufu) => [ufu.featureKey, ufu])
        );
        const userSubFeatureUsagesMap = Object.fromEntries(
            subscription.userSubFeatureUsages.map((usfu) => [usfu.subFeatureKey, usfu])
        );

        const groups = await ctx.db.featureGroup.findMany({
            include: {
                categories: {
                    include: {
                        features: {
                            where: {
                                isAvailable: true, // Only admin-enabled features
                            },
                            include: {
                                subFeatures: {
                                    where: {
                                        isAvailable: true, // Only admin-enabled sub-features
                                    },
                                    include: {
                                        options: {
                                            include: {
                                                variants: true
                                            }
                                        }
                                    }
                                },
                            },
                        },
                    },
                },
                plans: {
                    where: { planId },
                    select: {
                        isEnabled: true,
                        isUnlimited: true,
                        requestLimit: true,
                    },
                },
            },
        });

        return groups.map((group) => {
            const defaultIsEnabled = group.plans[0]?.isEnabled ?? false;
            const userUsage = featureUsagesMap[group.key];

            return {
                id: group.id,
                featureUsageId: userUsage?.id ?? null,
                name: group.name,
                key: group.key,
                description: group.description,
                createdAt: group.createdAt,

                categories: group.categories.map((category) => {
                    const userCategoryUsage = categoryUsagesMap[category.key];

                    return {
                        id: category.id,
                        name: category.name,
                        key: category.key,
                        description: category.description,
                        isAvailable: category.isAvailable,           // Admin control
                        isEnabledByUser: userCategoryUsage?.isEnabled ?? true, // User control
                        usageCount: userCategoryUsage?.usageCount ?? 0,

                        features: category.features.map((feature) => {
                            const userFeatureUsage = userFeatureUsagesMap[feature.key];

                            return {
                                id: feature.id,
                                name: feature.name,
                                key: feature.key,
                                isAvailableBrand: userFeatureUsage?.isEnabled ?? feature.isAvailableBrand,     // User control first, fallback to global
                                isEnabledByUser: userFeatureUsage?.isEnabled ?? true, // User control
                                usageCount: userFeatureUsage?.usageCount ?? 0,

                                subFeatures: feature.subFeatures.map((subFeature) => {
                                    const userSubFeatureUsage = userSubFeatureUsagesMap[subFeature.key];
                                    return {
                                        id: subFeature.id,
                                        name: subFeature.name,
                                        key: subFeature.key,
                                        description: subFeature.description,
                                        isAvailableBrand: userSubFeatureUsage?.isEnabled ?? subFeature.isAvailableBrand,
                                        isEnabledByUser: userSubFeatureUsage?.isEnabled ?? true,
                                        usageCount: userSubFeatureUsage?.usageCount ?? 0,
                                        limit: userSubFeatureUsage?.limit ?? 0,
                                        options: subFeature.options?.map((option) => {
                                            const userOptionUsage = userOptionUsagesMap[option.key];
                                            return {
                                                id: option.id,
                                                name: option.name,
                                                key: option.key,
                                                description: option.description,
                                                isAvailableBrand: userOptionUsage?.isEnabled ?? option.isAvailableBrand,
                                                isEnabledByUser: userOptionUsage?.isEnabled ?? true,
                                                usageCount: userOptionUsage?.usageCount ?? 0,
                                                limit: userOptionUsage?.limit ?? 0,
                                                variants: option.variants?.map((variant) => {
                                                    const userVariantUsage = userVariantUsagesMap[variant.key];
                                                    return {
                                                        id: variant.id,
                                                        name: variant.name,
                                                        key: variant.key,
                                                        description: variant.description,
                                                        isAvailableBrand: userVariantUsage?.isEnabled ?? variant.isAvailableBrand,
                                                        isEnabledByUser: userVariantUsage?.isEnabled ?? true,
                                                        usageCount: userVariantUsage?.usageCount ?? 0,
                                                        limit: userVariantUsage?.limit ?? 0,
                                                    };
                                                }) ?? [],
                                            };
                                        }) ?? [],
                                    };
                                }),
                            };
                        }),
                    };
                }),

                isEnabled: userUsage?.isEnabled ?? defaultIsEnabled,
                isUnlimited: group.plans[0]?.isUnlimited ?? false,
                requestLimit: group.plans[0]?.requestLimit ?? 0,
                usageCount: userUsage?.usageCount ?? 0,
            };
        });
    }),

    // Update user feature group settings
    updateUserFeatureGroup: protectedProcedure
        .input(
            z.object({
                featureGroupKey: z.string(),
                isEnabled: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: ctx.session.user.id,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription" });
            }

            // Upsert feature usage
            return await ctx.db.featureUsage.upsert({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: input.featureGroupKey,
                    },
                },
                update: {
                    isEnabled: input.isEnabled,
                },
                create: {
                    subscriptionId: subscription.id,
                    featureGroupKey: input.featureGroupKey,
                    isEnabled: input.isEnabled,
                    usageCount: 0,
                    limit: 0,
                },
            });
        }),

    // Update feature group settings for specific brand (admin use)
    updateFeatureGroupForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                featureGroupKey: z.string(),
                isEnabled: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Upsert feature usage for the brand
            return await ctx.db.featureUsage.upsert({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: input.featureGroupKey,
                    },
                },
                update: {
                    isEnabled: input.isEnabled,
                },
                create: {
                    subscriptionId: subscription.id,
                    featureGroupKey: input.featureGroupKey,
                    isEnabled: input.isEnabled,
                    usageCount: 0,
                    limit: 0,
                },
            });
        }),

    // Update specific feature availability for brand
    updateFeatureAvailability: protectedProcedure
        .input(
            z.object({
                featureId: z.string(),
                isAvailableBrand: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            return await ctx.db.feature.update({
                where: { id: input.featureId },
                data: { isAvailableBrand: input.isAvailableBrand },
            });
        }),

    // Update sub-feature availability for brand
    updateSubFeatureAvailability: protectedProcedure
        .input(
            z.object({
                subFeatureId: z.string(),
                isAvailableBrand: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            return await ctx.db.subFeature.update({
                where: { id: input.subFeatureId },
                data: { isAvailableBrand: input.isAvailableBrand },
            });
        }),

    // Update feature availability for specific brand (admin use)
    updateFeatureAvailabilityForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                featureId: z.string(),
                isAvailableBrand: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

        const subscription = await ctx.db.subscription.findFirst({
            where: {
                    userId: brand.userId,
                status: "ACTIVE",
            },
        });

        if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Get feature key from featureId
            const feature = await ctx.db.feature.findUnique({
                where: { id: input.featureId },
                select: { key: true }
            });

            if (!feature) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Feature not found" });
            }

            // Update user-specific feature usage (brand-specific)
            const existingUsage = await ctx.db.userFeatureUsage.findFirst({
                where: {
                    subscriptionId: subscription.id,
                    featureKey: feature.key,
                },
            });

            console.log('Feature update:', {
                brandId: input.brandId,
                featureKey: feature.key,
                isAvailableBrand: input.isAvailableBrand,
                existingUsage: existingUsage?.isEnabled,
                subscriptionId: subscription.id
            });

            if (existingUsage) {
                return await ctx.db.userFeatureUsage.update({
                    where: { id: existingUsage.id },
                    data: { isEnabled: input.isAvailableBrand },
                });
            } else {
                return await ctx.db.userFeatureUsage.create({
                    data: {
                        subscriptionId: subscription.id,
                        featureKey: feature.key,
                        isEnabled: input.isAvailableBrand,
                        usageCount: 0,
                        limit: 0,
                    },
                });
            }
        }),

    // 👈 Tambahan: Update feature limits for specific brand (admin use)
    updateFeatureLimitsForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                featureId: z.string(),
                maxTryons: z.number().min(0).optional(),
                maxSKUs: z.number().min(0).optional(),
                maxUniqueUsers: z.number().min(0).optional(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Get feature key from featureId
            const feature = await ctx.db.feature.findUnique({
                where: { id: input.featureId },
                select: { key: true }
            });

            if (!feature) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Feature not found" });
            }

            // Update or create user-specific feature usage with limits
            const existingUsage = await ctx.db.userFeatureUsage.findFirst({
                where: {
                    subscriptionId: subscription.id,
                    featureKey: feature.key,
                },
            });

            const updateData: any = {};
            if (input.maxTryons !== undefined) updateData.maxTryons = input.maxTryons;
            if (input.maxSKUs !== undefined) updateData.maxSKUs = input.maxSKUs;
            if (input.maxUniqueUsers !== undefined) updateData.maxUniqueUsers = input.maxUniqueUsers;

            if (existingUsage) {
                return await ctx.db.userFeatureUsage.update({
                    where: { id: existingUsage.id },
                    data: updateData,
                });
            } else {
                return await ctx.db.userFeatureUsage.create({
                    data: {
                        subscriptionId: subscription.id,
                        featureKey: feature.key,
                        isEnabled: true,
                        usageCount: 0,
                        limit: 0,
                        ...updateData,
                    },
                });
            }
        }),

    // Update sub-feature availability for specific brand (admin use)
    updateSubFeatureAvailabilityForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                subFeatureId: z.string(),
                isAvailableBrand: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Get sub-feature key from subFeatureId
            const subFeature = await ctx.db.subFeature.findUnique({
                where: { id: input.subFeatureId },
                select: { key: true }
            });

            if (!subFeature) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Sub-feature not found" });
            }

            // Update user-specific sub-feature usage (brand-specific)
            const existingUsage = await ctx.db.userSubFeatureUsage.findFirst({
                where: {
                    subscriptionId: subscription.id,
                    subFeatureKey: subFeature.key,
                },
            });

            console.log('SubFeature update:', {
                brandId: input.brandId,
                subFeatureKey: subFeature.key,
                isAvailableBrand: input.isAvailableBrand,
                existingUsage: existingUsage?.isEnabled,
                subscriptionId: subscription.id
            });

            if (existingUsage) {
                return await ctx.db.userSubFeatureUsage.update({
                    where: { id: existingUsage.id },
                    data: { isEnabled: input.isAvailableBrand },
                });
            } else {
                return await ctx.db.userSubFeatureUsage.create({
                    data: {
                        subscriptionId: subscription.id,
                        subFeatureKey: subFeature.key,
                        isEnabled: input.isAvailableBrand,
                        usageCount: 0,
                        limit: 0,
                    },
                });
            }
        }),

    // 👈 Tambahan: Update sub-feature limits for specific brand (admin use)
    updateSubFeatureLimitsForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                subFeatureId: z.string(),
                maxTryons: z.number().min(0).optional(),
                maxSKUs: z.number().min(0).optional(),
                maxUniqueUsers: z.number().min(0).optional(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Get sub-feature key from subFeatureId
            const subFeature = await ctx.db.subFeature.findUnique({
                where: { id: input.subFeatureId },
                select: { key: true }
            });

            if (!subFeature) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Sub-feature not found" });
            }

            // Update or create user-specific sub-feature usage with limits
            const existingUsage = await ctx.db.userSubFeatureUsage.findFirst({
                where: {
                    subscriptionId: subscription.id,
                    subFeatureKey: subFeature.key,
                },
            });

            const updateData: any = {};
            if (input.maxTryons !== undefined) updateData.maxTryons = input.maxTryons;
            if (input.maxSKUs !== undefined) updateData.maxSKUs = input.maxSKUs;
            if (input.maxUniqueUsers !== undefined) updateData.maxUniqueUsers = input.maxUniqueUsers;

            if (existingUsage) {
                return await ctx.db.userSubFeatureUsage.update({
                    where: { id: existingUsage.id },
                    data: updateData,
                });
            } else {
                return await ctx.db.userSubFeatureUsage.create({
                    data: {
                        subscriptionId: subscription.id,
                        subFeatureKey: subFeature.key,
                        isEnabled: true,
                        usageCount: 0,
                        limit: 0,
                        ...updateData,
                    },
                });
            }
        }),

    // Option management endpoints
    updateOptionAvailabilityForBrand: protectedProcedure
        .input(z.object({ brandId: z.string(), optionKey: z.string(), isAvailableBrand: z.boolean() }))
        .mutation(async ({ ctx, input }) => {
            const brand = await ctx.db.brand.findUnique({ where: { id: input.brandId }, include: { user: true } });
            if (!brand) throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            const subscription = await ctx.db.subscription.findFirst({ where: { userId: brand.userId, status: "ACTIVE" } });
            if (!subscription) throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            const option = await ctx.db.option.findUnique({ where: { key: input.optionKey }, select: { key: true } });
            if (!option) throw new TRPCError({ code: "NOT_FOUND", message: "Option not found" });
            const existingUsage = await ctx.db.userOptionUsage.findFirst({ where: { subscriptionId: subscription.id, optionKey: option.key } });
            if (existingUsage) {
                return await ctx.db.userOptionUsage.update({ where: { id: existingUsage.id }, data: { isEnabled: input.isAvailableBrand } });
            } else {
                return await ctx.db.userOptionUsage.create({ data: { subscriptionId: subscription.id, optionKey: option.key, isEnabled: input.isAvailableBrand, usageCount: 0, limit: 0 } });
            }
        }),

    // 👈 Tambahan: Update option limits for specific brand (admin use)
    updateOptionLimitsForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                optionKey: z.string(),
                maxTryons: z.number().min(0).optional(),
                maxSKUs: z.number().min(0).optional(),
                maxUniqueUsers: z.number().min(0).optional(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const brand = await ctx.db.brand.findUnique({ where: { id: input.brandId }, include: { user: true } });
            if (!brand) throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            const subscription = await ctx.db.subscription.findFirst({ where: { userId: brand.userId, status: "ACTIVE" } });
            if (!subscription) throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            const option = await ctx.db.option.findUnique({ where: { key: input.optionKey }, select: { key: true } });
            if (!option) throw new TRPCError({ code: "NOT_FOUND", message: "Option not found" });
            const existingUsage = await ctx.db.userOptionUsage.findFirst({ where: { subscriptionId: subscription.id, optionKey: option.key } });
            
            const updateData: any = {};
            if (input.maxTryons !== undefined) updateData.maxTryons = input.maxTryons;
            if (input.maxSKUs !== undefined) updateData.maxSKUs = input.maxSKUs;
            if (input.maxUniqueUsers !== undefined) updateData.maxUniqueUsers = input.maxUniqueUsers;

            if (existingUsage) {
                return await ctx.db.userOptionUsage.update({ where: { id: existingUsage.id }, data: updateData });
            } else {
                return await ctx.db.userOptionUsage.create({ 
                    data: { 
                        subscriptionId: subscription.id, 
                        optionKey: option.key, 
                        isEnabled: true, 
                        usageCount: 0, 
                        limit: 0,
                        ...updateData
                    } 
                });
            }
        }),

    // Variant management endpoints
    updateVariantAvailabilityForBrand: protectedProcedure
        .input(z.object({ brandId: z.string(), variantKey: z.string(), isAvailableBrand: z.boolean() }))
        .mutation(async ({ ctx, input }) => {
            const brand = await ctx.db.brand.findUnique({ where: { id: input.brandId }, include: { user: true } });
            if (!brand) throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            const subscription = await ctx.db.subscription.findFirst({ where: { userId: brand.userId, status: "ACTIVE" } });
            if (!subscription) throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            const variant = await ctx.db.variant.findUnique({ where: { key: input.variantKey }, select: { key: true } });
            if (!variant) throw new TRPCError({ code: "NOT_FOUND", message: "Variant not found" });
            const existingUsage = await ctx.db.userVariantUsage.findFirst({ where: { subscriptionId: subscription.id, variantKey: variant.key } });
            if (existingUsage) {
                return await ctx.db.userVariantUsage.update({ where: { id: existingUsage.id }, data: { isEnabled: input.isAvailableBrand } });
            } else {
                return await ctx.db.userVariantUsage.create({ data: { subscriptionId: subscription.id, variantKey: variant.key, isEnabled: input.isAvailableBrand, usageCount: 0, limit: 0 } });
            }
        }),

    // 👈 Tambahan: Update variant limits for specific brand (admin use)
    updateVariantLimitsForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                variantKey: z.string(),
                maxTryons: z.number().min(0).optional(),
                maxSKUs: z.number().min(0).optional(),
                maxUniqueUsers: z.number().min(0).optional(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const brand = await ctx.db.brand.findUnique({ where: { id: input.brandId }, include: { user: true } });
            if (!brand) throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            const subscription = await ctx.db.subscription.findFirst({ where: { userId: brand.userId, status: "ACTIVE" } });
            if (!subscription) throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            const variant = await ctx.db.variant.findUnique({ where: { key: input.variantKey }, select: { key: true } });
            if (!variant) throw new TRPCError({ code: "NOT_FOUND", message: "Variant not found" });
            const existingUsage = await ctx.db.userVariantUsage.findFirst({ where: { subscriptionId: subscription.id, variantKey: variant.key } });
            
            const updateData: any = {};
            if (input.maxTryons !== undefined) updateData.maxTryons = input.maxTryons;
            if (input.maxSKUs !== undefined) updateData.maxSKUs = input.maxSKUs;
            if (input.maxUniqueUsers !== undefined) updateData.maxUniqueUsers = input.maxUniqueUsers;

            if (existingUsage) {
                return await ctx.db.userVariantUsage.update({ where: { id: existingUsage.id }, data: updateData });
            } else {
                return await ctx.db.userVariantUsage.create({ 
                    data: { 
                        subscriptionId: subscription.id, 
                        variantKey: variant.key, 
                        isEnabled: true, 
                        usageCount: 0, 
                        limit: 0,
                        ...updateData
                    } 
                });
            }
        }),

    // Update category availability (admin control)
    updateCategoryAvailability: protectedProcedure
        .input(
            z.object({
                categoryId: z.string(),
                isAvailable: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            return await ctx.db.featureCategory.update({
                where: { id: input.categoryId },
                data: { isAvailable: input.isAvailable },
            });
        }),

    // Update user category settings
    updateUserCategory: protectedProcedure
        .input(
            z.object({
                categoryKey: z.string(),
                isEnabled: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: ctx.session.user.id,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription" });
            }

            return await ctx.db.userCategoryUsage.upsert({
                where: {
                    subscriptionId_categoryKey: {
                        subscriptionId: subscription.id,
                        categoryKey: input.categoryKey,
                    },
                },
                update: {
                    isEnabled: input.isEnabled,
                },
                create: {
                    subscriptionId: subscription.id,
                    categoryKey: input.categoryKey,
                    isEnabled: input.isEnabled,
                    usageCount: 0,
                    limit: 0,
                },
            });
        }),

    // Update user category settings for specific brand (admin use)
    updateUserCategoryForBrand: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                categoryKey: z.string(),
                isEnabled: z.boolean(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            return await ctx.db.userCategoryUsage.upsert({
                where: {
                    subscriptionId_categoryKey: {
                        subscriptionId: subscription.id,
                        categoryKey: input.categoryKey,
                    },
                },
                update: {
                    isEnabled: input.isEnabled,
                },
                create: {
                    subscriptionId: subscription.id,
                    categoryKey: input.categoryKey,
                    isEnabled: input.isEnabled,
                    usageCount: 0,
                    limit: 0,
                },
            });
        }),

    // Purchase add-on subscription for feature group
    purchaseAddOnSubscription: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                featureGroupKey: z.string(),
                addOnPlanId: z.string(),
                quantity: z.number().min(1),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Mock add-on plans (in real app, this would come from database)
            const addOnPlans = {
                'addon-1': { requests: 1000, price: 10 },
                'addon-2': { requests: 5000, price: 25 },
                'addon-3': { requests: 15000, price: 50 },
                'addon-unlimited': { requests: 0, price: 100 }, // 0 means unlimited
            };

            const selectedPlan = addOnPlans[input.addOnPlanId];
            if (!selectedPlan) {
                throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid add-on plan" });
            }

            // Update or create feature usage with additional requests
            const currentUsage = await ctx.db.featureUsage.findFirst({
                where: {
                    subscriptionId: subscription.id,
                    featureGroupKey: input.featureGroupKey,
                },
            });

            let newLimit;
            if (selectedPlan.requests === 0) {
                // Unlimited
                newLimit = 0;
            } else {
                // Add to existing limit
                const currentLimit = currentUsage?.limit || 0;
                const additionalRequests = selectedPlan.requests * input.quantity;
                newLimit = currentLimit + additionalRequests;
            }

            return await ctx.db.featureUsage.upsert({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: input.featureGroupKey,
                    },
                },
                update: {
                    limit: newLimit,
                },
                create: {
                    subscriptionId: subscription.id,
                    featureGroupKey: input.featureGroupKey,
                    usageCount: 0,
                    limit: newLimit,
                    lastResetDate: new Date(),
                },
            });
        }),

    // Update feature group limit
    updateFeatureGroupLimit: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                featureGroupKey: z.string(),
                newLimit: z.number().min(0), // 0 means unlimited
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Check if new limit is less than current usage (only if not unlimited)
            if (input.newLimit !== 0) {
                const currentUsage = await ctx.db.featureUsage.findFirst({
                    where: {
                        subscriptionId: subscription.id,
                        featureGroupKey: input.featureGroupKey,
                    },
                });

                if (currentUsage && input.newLimit < currentUsage.usageCount) {
                    throw new TRPCError({ 
                        code: "BAD_REQUEST", 
                        message: "New limit cannot be less than current usage" 
                    });
                }
            }

            return await ctx.db.featureUsage.upsert({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: input.featureGroupKey,
                    },
                },
                update: {
                    limit: input.newLimit,
                },
                create: {
                    subscriptionId: subscription.id,
                    featureGroupKey: input.featureGroupKey,
                    usageCount: 0,
                    limit: input.newLimit,
                    lastResetDate: new Date(),
                },
            });
        }),

    // Get usage statistics
    getUsageStats: protectedProcedure.query(async ({ ctx }) => {
        const subscription = await ctx.db.subscription.findFirst({
            where: {
                userId: ctx.session.user.id,
                status: "ACTIVE",
            },
            include: {
                featureUsages: {
                    include: {
                        group: true,
                    },
                },
            },
        });

        if (!subscription) {
            throw new TRPCError({ code: "NOT_FOUND" });
        }

        return {
            totalLimit: subscription.requestLimit,
            currentUsage: subscription.currentUsage,
        };
    }),

    // Get usage statistics for specific brand (admin use)
    getUsageStatsForBrand: protectedProcedure
        .input(z.object({ brandId: z.string() }))
        .query(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
                include: {
                    featureUsages: {
                        include: {
                            group: true,
                        },
                    },
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            return {
                totalLimit: subscription.requestLimit,
                currentUsage: subscription.currentUsage,
                featureUsages: subscription.featureUsages.map(usage => ({
                groupKey: usage.featureGroupKey,
                    groupName: usage.group.name,
                usageCount: usage.usageCount,
                isEnabled: usage.isEnabled,
            })),
        };
    }),

    // Simple token limit management
    increaseTokenLimit: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                featureGroupKey: z.string(),
                additionalTokens: z.number().min(1),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Validate that the feature group exists
            const featureGroup = await ctx.db.featureGroup.findUnique({
                where: { key: input.featureGroupKey }
            });

            if (!featureGroup) {
                throw new TRPCError({ 
                    code: "BAD_REQUEST", 
                    message: `Feature group '${input.featureGroupKey}' does not exist` 
                });
            }

            // Update or create feature usage with increased limit
            return await ctx.db.featureUsage.upsert({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: input.featureGroupKey,
                    },
                },
                update: {
                    limit: {
                        increment: input.additionalTokens,
                    },
                },
                create: {
                    subscriptionId: subscription.id,
                    featureGroupKey: input.featureGroupKey,
                    limit: input.additionalTokens,
                    usageCount: 0,
                    isEnabled: true,
                },
            });
        }),

        // User dashboard token limit management (supports both user and team subscriptions)
    increaseUserTokenLimit: protectedProcedure
        .input(
            z.object({
                featureGroupKey: z.string(),
                additionalTokens: z.number().min(0), // Allow 0 for unlimited
                teamId: z.string().optional(), // Support team-based subscriptions
            })
        )
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { featureGroupKey, additionalTokens, teamId } = input;

            // Get subscription - prioritize team subscription if teamId provided
            let subscription;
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

                // Get team's subscription
                subscription = await ctx.db.subscription.findFirst({
                    where: { 
                        teamId: teamId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                });
            } else {
                // Get user's individual subscription
                subscription = await ctx.db.subscription.findFirst({
                    where: { 
                        userId: userId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                });
            }

            if (!subscription) {
                const subscriptionType = teamId ? "team" : "user";
                throw new TRPCError({ 
                    code: "NOT_FOUND", 
                    message: `No active ${subscriptionType} subscription found` 
                });
            }

            // Validate that the feature group exists
            const featureGroup = await ctx.db.featureGroup.findUnique({
                where: { key: featureGroupKey }
            });

            if (!featureGroup) {
                throw new TRPCError({ 
                    code: "BAD_REQUEST", 
                    message: `Feature group '${featureGroupKey}' does not exist` 
                });
            }

            // If additionalTokens is 0, it means unlimited
            if (additionalTokens === 0) {
                // Set limit to null for unlimited (instead of 0)
                return await ctx.db.featureUsage.upsert({
                    where: {
                        subscriptionId_featureGroupKey: {
                            subscriptionId: subscription.id,
                            featureGroupKey: featureGroupKey,
                        },
                    },
                    update: {
                        limit: null, // null means unlimited
                    },
                    create: {
                        subscriptionId: subscription.id,
                        featureGroupKey: featureGroupKey,
                        limit: null, // null means unlimited
                        usageCount: 0,
                        isEnabled: true,
                    },
                });
            }

            // Update or create feature usage with increased limit
            return await ctx.db.featureUsage.upsert({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: featureGroupKey,
                    },
                },
                update: {
                    limit: {
                        increment: additionalTokens,
                    },
                },
                create: {
                    subscriptionId: subscription.id,
                    featureGroupKey: featureGroupKey,
                    limit: additionalTokens,
                    usageCount: 0,
                    isEnabled: true,
                },
            });
        }),

    // Add feature group to plan (supports both user and team subscriptions)
    addFeatureGroupToCustomPlan: protectedProcedure
        .input(
            z.object({
                featureGroupKey: z.string(),
                teamId: z.string().optional(), // Support team-based subscriptions
            })
        )
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { featureGroupKey, teamId } = input;
            
            // Get subscription - prioritize team subscription if teamId provided
            let subscription;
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

                // Get team's subscription
                subscription = await ctx.db.subscription.findFirst({
                    where: { 
                        teamId: teamId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                    include: { plan: true }
                });
            } else {
                // Get user's individual subscription
                subscription = await ctx.db.subscription.findFirst({
                    where: { 
                        userId: userId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                    include: { plan: true }
                });
            }
            
            if (!subscription) {
                const subscriptionType = teamId ? "team" : "user";
                throw new TRPCError({ 
                    code: "NOT_FOUND", 
                    message: `No active ${subscriptionType} subscription found` 
                });
            }
            
            // Check if feature group exists
            const featureGroup = await ctx.db.featureGroup.findUnique({
                where: { key: featureGroupKey }
            });
            
            if (!featureGroup) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Feature group not found" });
            }
            
            // Check if feature group is already in the plan
            const existingUsage = await ctx.db.featureUsage.findUnique({
                where: { 
                    subscriptionId_featureGroupKey: { 
                        subscriptionId: subscription.id, 
                        featureGroupKey: featureGroupKey 
                    } 
                }
            });
            
            if (existingUsage) {
                throw new TRPCError({ code: "BAD_REQUEST", message: "Feature group is already in your plan" });
            }
            
            // Add feature group to plan
            await ctx.db.planFeatureGroup.create({
                data: {
                    planId: subscription.planId,
                    groupId: featureGroup.id,
                    isEnabled: true,
                    requestLimit: 100,
                    isUnlimited: false,
                }
            });
            
            // Create feature usage record
            await ctx.db.featureUsage.create({
                data: {
                    subscriptionId: subscription.id,
                    featureGroupKey: featureGroupKey,
                    usageCount: 0,
                    limit: 100,
                    isEnabled: true,
                }
            });
            
            return { 
                success: true, 
                message: `Feature group added to ${teamId ? 'team' : 'your'} plan`,
                subscriptionId: subscription.id,
                teamId: teamId || null
            };
        }),

    // Remove feature group from custom plan (supports both user and team subscriptions)
    removeFeatureGroupFromCustomPlan: protectedProcedure
        .input(
            z.object({
                featureGroupKey: z.string(),
                teamId: z.string().optional(), // Support team-based subscriptions
            })
        )
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { featureGroupKey, teamId } = input;
            
            // Get subscription - prioritize team subscription if teamId provided
            let subscription;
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

                // Get team's subscription
                subscription = await ctx.db.subscription.findFirst({
                    where: { 
                        teamId: teamId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                    include: { plan: true }
                });
            } else {
                // Get user's individual subscription
                subscription = await ctx.db.subscription.findFirst({
                    where: { 
                        userId: userId, 
                        status: "ACTIVE",
                        endDate: { gt: new Date() }
                    },
                    include: { plan: true }
                });
            }
            
            if (!subscription) {
                const subscriptionType = teamId ? "team" : "user";
                throw new TRPCError({ 
                    code: "NOT_FOUND", 
                    message: `No active ${subscriptionType} subscription found` 
                });
            }
            
            // Check if feature group exists
            const featureGroup = await ctx.db.featureGroup.findUnique({
                where: { key: featureGroupKey }
            });
            
            if (!featureGroup) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Feature group not found" });
            }
            
            // Remove feature group from plan
            await ctx.db.planFeatureGroup.deleteMany({
                where: {
                    planId: subscription.planId,
                    groupId: featureGroup.id,
                }
            });
            
            // Remove feature usage record
            await ctx.db.featureUsage.deleteMany({
                where: {
                    subscriptionId: subscription.id,
                    featureGroupKey: featureGroupKey,
                }
            });
            
            return { 
                success: true, 
                message: `Feature group removed from ${teamId ? 'team' : 'your'} plan`,
                subscriptionId: subscription.id,
                teamId: teamId || null
            };
        }),

    // API endpoint for incrementing usage via Postman (GET method)
    incrementUsage: publicProcedure
        .input(
            z.object({
                userId: z.string(),
                featureGroupKey: z.string(),
                incrementAmount: z.number().min(1).default(1),
            })
        )
        .query(async ({ ctx, input }) => {
            const { userId, featureGroupKey, incrementAmount } = input;

            // Find user's active subscription
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: `No active subscription found for user: ${userId}` 
                });
            }

            // Find or create feature usage
            const featureUsage = await ctx.db.featureUsage.upsert({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: featureGroupKey,
                    },
                },
                update: {
                    usageCount: {
                        increment: incrementAmount,
                    },
                },
                create: {
                    subscriptionId: subscription.id,
                    featureGroupKey: featureGroupKey,
                    limit: 100, // Default limit if not set
                    usageCount: incrementAmount,
                    isEnabled: true,
                },
            });

            // Check if usage exceeds limit (if limit is not unlimited)
            const isUnlimited = featureUsage.limit === 0;
            const isExceeded = !isUnlimited && featureUsage.usageCount > featureUsage.limit;

            return {
                success: true,
                message: `Usage incremented successfully for ${featureGroupKey}`,
                data: {
                    userId: userId,
                    featureGroupKey: featureGroupKey,
                    currentUsage: featureUsage.usageCount,
                    limit: isUnlimited ? 'unlimited' : featureUsage.limit,
                    isUnlimited: isUnlimited,
                    isExceeded: isExceeded,
                    remainingRequests: isUnlimited ? 'unlimited' : Math.max(0, featureUsage.limit - featureUsage.usageCount),
                    usagePercentage: isUnlimited ? 0 : Math.round((featureUsage.usageCount / featureUsage.limit) * 100),
                },
                timestamp: new Date().toISOString(),
            };
        }),

    resetMonthlyTokens: protectedProcedure
        .input(
            z.object({
                brandId: z.string(),
                featureGroupKey: z.string(),
            })
        )
        .mutation(async ({ ctx, input }) => {
            // Get brand's subscription
            const brand = await ctx.db.brand.findUnique({
                where: { id: input.brandId },
                include: { user: true }
            });

            if (!brand) {
                throw new TRPCError({ code: "NOT_FOUND", message: "Brand not found" });
            }

            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: brand.userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({ code: "NOT_FOUND", message: "No active subscription for this brand" });
            }

            // Reset usage count and update last reset date
            return await ctx.db.featureUsage.update({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: input.featureGroupKey,
                    },
                },
                data: {
                    usageCount: 0,
                    lastResetDate: new Date(),
                },
            });
        }),

    // Decrease usage count (for refund/correction)
    decreaseUsage: protectedProcedure
        .input(
            z.object({
                featureGroupKey: z.string(),
                decreaseAmount: z.number().min(1).default(1),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { featureGroupKey, decreaseAmount } = input;

            // Find user's active subscription
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "No active subscription found"
                });
            }

            // Find feature usage
            const featureUsage = await ctx.db.featureUsage.findUnique({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: featureGroupKey,
                    },
                },
            });

            if (!featureUsage) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "Feature usage not found"
                });
            }

            // Calculate new usage count (cannot go below 0)
            const newUsageCount = Math.max(0, featureUsage.usageCount - decreaseAmount);

            // Update usage count
            const updatedUsage = await ctx.db.featureUsage.update({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: featureGroupKey,
                    },
                },
                data: {
                    usageCount: newUsageCount,
                },
            });

            return {
                success: true,
                message: `Usage decreased successfully for ${featureGroupKey}`,
                data: {
                    userId: userId,
                    featureGroupKey: featureGroupKey,
                    previousUsage: featureUsage.usageCount,
                    currentUsage: updatedUsage.usageCount,
                    decreaseAmount: decreaseAmount,
                    limit: updatedUsage.limit === 0 ? 'unlimited' : updatedUsage.limit,
                    remainingRequests: updatedUsage.limit === 0 ? 'unlimited' : Math.max(0, updatedUsage.limit - updatedUsage.usageCount),
                },
                timestamp: new Date().toISOString(),
            };
        }),

    // SKU Management APIs
    incrementSKUUsage: protectedProcedure
        .input(
            z.object({
                incrementAmount: z.number().min(1).default(1),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { incrementAmount } = input;

            // Find user's active subscription
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: userId,
                    status: "ACTIVE",
                },
                include: { plan: true }
            });

            if (!subscription) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "No active subscription found"
                });
            }

            // Check if user has SKU limit
            if (!subscription.plan.maxSKUs) {
                throw new TRPCError({
                    code: "BAD_REQUEST",
                    message: "Your plan does not support SKU management"
                });
            }

            // Check if incrementing would exceed limit
            const newSKUCount = subscription.currentSKUs + incrementAmount;
            if (newSKUCount > subscription.plan.maxSKUs) {
                throw new TRPCError({
                    code: "BAD_REQUEST",
                    message: `Cannot increment SKU usage. Would exceed limit of ${subscription.plan.maxSKUs}`
                });
            }

            // Update current SKUs
            const updatedSubscription = await ctx.db.subscription.update({
                where: { id: subscription.id },
                data: {
                    currentSKUs: newSKUCount,
                },
            });

            return {
                success: true,
                message: "SKU usage incremented successfully",
                data: {
                    userId: userId,
                    previousSKUs: subscription.currentSKUs,
                    currentSKUs: updatedSubscription.currentSKUs,
                    maxSKUs: subscription.plan.maxSKUs,
                    remainingSKUs: subscription.plan.maxSKUs - updatedSubscription.currentSKUs,
                    incrementAmount: incrementAmount,
                },
                timestamp: new Date().toISOString(),
            };
        }),

    decreaseSKUUsage: protectedProcedure
        .input(
            z.object({
                decreaseAmount: z.number().min(1).default(1),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { decreaseAmount } = input;

            // Find user's active subscription
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: userId,
                    status: "ACTIVE",
                },
                include: { plan: true }
            });

            if (!subscription) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "No active subscription found"
                });
            }

            // Check if user has SKU limit
            if (!subscription.plan.maxSKUs) {
                throw new TRPCError({
                    code: "BAD_REQUEST",
                    message: "Your plan does not support SKU management"
                });
            }

            // Calculate new SKU count (cannot go below 0)
            const newSKUCount = Math.max(0, subscription.currentSKUs - decreaseAmount);

            // Update current SKUs
            const updatedSubscription = await ctx.db.subscription.update({
                where: { id: subscription.id },
                data: {
                    currentSKUs: newSKUCount,
                },
            });

            return {
                success: true,
                message: "SKU usage decreased successfully",
                data: {
                    userId: userId,
                    previousSKUs: subscription.currentSKUs,
                    currentSKUs: updatedSubscription.currentSKUs,
                    maxSKUs: subscription.plan.maxSKUs,
                    remainingSKUs: subscription.plan.maxSKUs - updatedSubscription.currentSKUs,
                    decreaseAmount: decreaseAmount,
                },
                timestamp: new Date().toISOString(),
            };
        }),

    // Decrease token limit
    decreaseTokenLimit: protectedProcedure
        .input(
            z.object({
                featureGroupKey: z.string(),
                decreaseAmount: z.number().min(1),
            })
        )
        .mutation(async ({ ctx, input }) => {
            const userId = ctx.session.user.id;
            const { featureGroupKey, decreaseAmount } = input;

            // Find user's active subscription
            const subscription = await ctx.db.subscription.findFirst({
                where: {
                    userId: userId,
                    status: "ACTIVE",
                },
            });

            if (!subscription) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "No active subscription found"
                });
            }

            // Find feature usage
            const featureUsage = await ctx.db.featureUsage.findUnique({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: featureGroupKey,
                    },
                },
            });

            if (!featureUsage) {
                throw new TRPCError({
                    code: "NOT_FOUND",
                    message: "Feature usage not found"
                });
            }

            // Check if decreasing would make limit too low
            const newLimit = Math.max(0, featureUsage.limit - decreaseAmount);
            
            // Check if new limit would be less than current usage
            if (newLimit < featureUsage.usageCount) {
                throw new TRPCError({
                    code: "BAD_REQUEST",
                    message: `Cannot decrease limit below current usage (${featureUsage.usageCount})`
                });
            }

            // Update limit
            const updatedUsage = await ctx.db.featureUsage.update({
                where: {
                    subscriptionId_featureGroupKey: {
                        subscriptionId: subscription.id,
                        featureGroupKey: featureGroupKey,
                    },
                },
                data: {
                    limit: newLimit,
                },
            });

            return {
                success: true,
                message: `Token limit decreased successfully for ${featureGroupKey}`,
                data: {
                    userId: userId,
                    featureGroupKey: featureGroupKey,
                    previousLimit: featureUsage.limit,
                    currentLimit: updatedUsage.limit,
                    decreaseAmount: decreaseAmount,
                    currentUsage: updatedUsage.usageCount,
                    remainingTokens: Math.max(0, updatedUsage.limit - updatedUsage.usageCount),
                },
                timestamp: new Date().toISOString(),
            };
        }),

    // ===== COMMON TECHNOLOGY SETTINGS =====

    // Get common technology settings
    getCommonTechnologySettings: publicProcedure.query(async ({ ctx }) => {
        try {
            // Get the first (and only) common technology settings record
            const settings = await ctx.db.commonTechnologySettings.findFirst({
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
                // Return default settings if none exist
                return {
                    numberOfAdminAccounts: "unlimited",
                    documentCenter: "",
                    webBrowserSupport: "",
                    emailSupport: "",
                    supportedLanguages: "english_arabic",
                    businessInsights: true,
                    beforeAndAfter: true,
                    uploadImage: true,
                    uploadVideo: true,
                    uploadModel: true,
                    shareImage: true,
                    resetOption: true,
                    shareVideo: true,
                    videoRecording: true,
                    rotateCamera: true,
                    updatedByUser: null,
                    updatedAt: new Date()
                };
            }

            return {
                numberOfAdminAccounts: settings.numberOfAdminAccounts,
                documentCenter: settings.documentCenter || "",
                webBrowserSupport: settings.webBrowserSupport || "",
                emailSupport: settings.emailSupport || "",
                supportedLanguages: settings.supportedLanguages,
                businessInsights: settings.businessInsights,
                beforeAndAfter: settings.beforeAndAfter,
                uploadImage: settings.uploadImage,
                uploadVideo: settings.uploadVideo,
                uploadModel: settings.uploadModel,
                shareImage: settings.shareImage,
                resetOption: settings.resetOption,
                shareVideo: settings.shareVideo,
                videoRecording: settings.videoRecording,
                rotateCamera: settings.rotateCamera,
                updatedByUser: settings.updatedByUser,
                updatedAt: settings.updatedAt
            };
        } catch (error) {
            console.error("Error fetching common technology settings:", error);
            throw new TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Failed to fetch common technology settings"
            });
        }
    }),

    // Save common technology settings
    saveCommonTechnologySettings: protectedProcedure
        .input(z.object({
            numberOfAdminAccounts: z.string(),
            documentCenter: z.string().optional(),
            webBrowserSupport: z.string().optional(),
            emailSupport: z.string().optional(),
            supportedLanguages: z.string(),
            businessInsights: z.boolean(),
            beforeAndAfter: z.boolean(),
            uploadImage: z.boolean(),
            uploadVideo: z.boolean(),
            uploadModel: z.boolean(),
            shareImage: z.boolean(),
            resetOption: z.boolean(),
            shareVideo: z.boolean(),
            videoRecording: z.boolean(),
            rotateCamera: z.boolean()
        }))
        .mutation(async ({ ctx, input }) => {
            try {
                const userId = ctx.session.user.id;

                // Validate admin access
                if (ctx.session.user.role !== "ADMIN") {
                    throw new TRPCError({
                        code: "FORBIDDEN",
                        message: "Only admins can modify common technology settings"
                    });
                }

                // Verify user exists in database
                const user = await ctx.db.user.findUnique({
                    where: { id: userId }
                });

                if (!user) {
                    throw new TRPCError({
                        code: "NOT_FOUND",
                        message: "User not found in database"
                    });
                }

                // Check if settings already exist
                const existingSettings = await ctx.db.commonTechnologySettings.findFirst();

                let settings;
                if (existingSettings) {
                    // Update existing settings
                    settings = await ctx.db.commonTechnologySettings.update({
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
                    // Create new settings
                    settings = await ctx.db.commonTechnologySettings.create({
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
                    message: "Common technology settings saved successfully",
                    data: {
                        numberOfAdminAccounts: settings.numberOfAdminAccounts,
                        documentCenter: settings.documentCenter,
                        webBrowserSupport: settings.webBrowserSupport,
                        emailSupport: settings.emailSupport,
                        supportedLanguages: settings.supportedLanguages,
                        businessInsights: settings.businessInsights,
                        beforeAndAfter: settings.beforeAndAfter,
                        uploadImage: settings.uploadImage,
                        uploadVideo: settings.uploadVideo,
                        uploadModel: settings.uploadModel,
                        shareImage: settings.shareImage,
                        resetOption: settings.resetOption,
                        shareVideo: settings.shareVideo,
                        videoRecording: settings.videoRecording,
                        rotateCamera: settings.rotateCamera,
                        updatedByUser: settings.updatedByUser,
                        updatedAt: settings.updatedAt
                    }
                };
            } catch (error) {
                console.error("Error saving common technology settings:", error);
                if (error instanceof TRPCError) {
                    throw error;
                }
                throw new TRPCError({
                    code: "INTERNAL_SERVER_ERROR",
                    message: "Failed to save common technology settings"
                });
            }
        }),

});