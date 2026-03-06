import { z } from "zod";
import { createTRPCRouter, publicProcedure, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const ServicePlanRouter = createTRPCRouter({
    create: publicProcedure
        .input(
            z.object({
                name: z.string(),
                description: z.string().optional(),
                price: z.number(),
                number: z.number().optional(),
                selections: z.object({
                    groups: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                    categories: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                features: z.array(
                    z.object({
                        key: z.string(),
                        name: z.string(),
                        isEnabled: z.boolean().optional(),
                        requestLimit: z.number().nullable().optional(),
                        isUnlimited: z.boolean().optional(),
                        value: z.string().nullable().optional(),
                    })
                    ).optional(),
                    subFeatures: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                    options: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                    variants: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                }),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { name, price, description, number, selections } = input
            const payloadServicePlan = {
                name,
                description,
                price,
                number: number || 0,
                requestLimit: 0,
            }

            try {
                return await ctx.db.servicePlan.create({
                    data: {
                        ...payloadServicePlan,
                        // Create plan groups
                        planGroups: selections.groups ? {
                            create: selections.groups.map((group) => ({
                                isEnabled: group.isEnabled ?? true,
                                requestLimit: group.requestLimit,
                                isUnlimited: group.isUnlimited ?? false,
                                value: group.value ?? '',
                                maxSKUs: group.maxSKUs,
                                maxTryons: group.maxTryons,
                                maxAnalysis: group.maxAnalysis,
                                maxSimulations: group.maxSimulations,
                                maxSimulatedFacialZones: group.maxSimulatedFacialZones,
                                maxFacialSimulations: group.maxFacialSimulations,
                                maxLicenses: group.maxLicenses,
                                maxRecommendations: group.maxRecommendations,
                                maxLooks: group.maxLooks,
                                maxUniqueUsers: group.maxUniqueUsers,
                                maxProductCategories: group.maxProductCategories,
                                maxFoundationProducts: group.maxFoundationProducts,
                                maxProductIntegrations: group.maxProductIntegrations,
                                isAddon: group.isAddon ?? false,
                                addonPrice: group.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: group.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: group.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: group.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: group.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: group.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: group.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: group.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: group.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: group.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: group.reportGenerationEnabled ?? false,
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
                                isEnabled: category.isEnabled ?? true,
                                requestLimit: category.requestLimit,
                                isUnlimited: category.isUnlimited ?? false,
                                value: category.value ?? '',
                                maxSKUs: category.maxSKUs,
                                maxTryons: category.maxTryons,
                                maxAnalysis: category.maxAnalysis,
                                maxSimulations: category.maxSimulations,
                                maxLicenses: category.maxLicenses,
                                maxRecommendations: category.maxRecommendations,
                                maxLooks: category.maxLooks,
                                maxUniqueUsers: category.maxUniqueUsers,
                                maxProductCategories: category.maxProductCategories,
                                maxFoundationProducts: category.maxFoundationProducts,
                                maxProductIntegrations: category.maxProductIntegrations,
                                isAddon: category.isAddon ?? false,
                                addonPrice: category.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: category.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: category.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: category.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: category.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: category.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: category.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: category.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: category.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: category.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: category.reportGenerationEnabled ?? false,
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
                                isEnabled: feature.isEnabled ?? true,
                                requestLimit: feature.requestLimit,
                                isUnlimited: feature.isUnlimited ?? false,
                                value: feature.value ?? '',
                                maxSKUs: feature.maxSKUs,
                                maxTryons: feature.maxTryons,
                                maxAnalysis: feature.maxAnalysis,
                                maxSimulations: feature.maxSimulations,
                                maxLicenses: feature.maxLicenses,
                                maxRecommendations: feature.maxRecommendations,
                                maxLooks: feature.maxLooks,
                                maxUniqueUsers: feature.maxUniqueUsers,
                                maxProductCategories: feature.maxProductCategories,
                                maxFoundationProducts: feature.maxFoundationProducts,
                                maxProductIntegrations: feature.maxProductIntegrations,
                                isAddon: feature.isAddon ?? false,
                                addonPrice: feature.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: feature.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: feature.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: feature.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: feature.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: feature.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: feature.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: feature.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: feature.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: feature.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: feature.reportGenerationEnabled ?? false,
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
                                isEnabled: subFeature.isEnabled ?? true,
                                requestLimit: subFeature.requestLimit,
                                isUnlimited: subFeature.isUnlimited ?? false,
                                value: subFeature.value ?? '',
                                maxSKUs: subFeature.maxSKUs,
                                maxTryons: subFeature.maxTryons,
                                maxAnalysis: subFeature.maxAnalysis,
                                maxSimulations: subFeature.maxSimulations,
                                maxLicenses: subFeature.maxLicenses,
                                maxRecommendations: subFeature.maxRecommendations,
                                maxLooks: subFeature.maxLooks,
                                maxUniqueUsers: subFeature.maxUniqueUsers,
                                maxProductCategories: subFeature.maxProductCategories,
                                maxFoundationProducts: subFeature.maxFoundationProducts,
                                maxProductIntegrations: subFeature.maxProductIntegrations,
                                isAddon: subFeature.isAddon ?? false,
                                addonPrice: subFeature.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: subFeature.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: subFeature.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: subFeature.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: subFeature.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: subFeature.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: subFeature.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: subFeature.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: subFeature.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: subFeature.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: subFeature.reportGenerationEnabled ?? false,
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
                                isEnabled: option.isEnabled ?? true,
                                requestLimit: option.requestLimit,
                                isUnlimited: option.isUnlimited ?? false,
                                value: option.value ?? '',
                                maxSKUs: option.maxSKUs,
                                maxTryons: option.maxTryons,
                                maxAnalysis: option.maxAnalysis,
                                maxSimulations: option.maxSimulations,
                                maxLicenses: option.maxLicenses,
                                maxRecommendations: option.maxRecommendations,
                                maxLooks: option.maxLooks,
                                maxUniqueUsers: option.maxUniqueUsers,
                                maxProductCategories: option.maxProductCategories,
                                maxFoundationProducts: option.maxFoundationProducts,
                                maxProductIntegrations: option.maxProductIntegrations,
                                isAddon: option.isAddon ?? false,
                                addonPrice: option.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: option.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: option.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: option.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: option.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: option.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: option.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: option.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: option.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: option.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: option.reportGenerationEnabled ?? false,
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
                                isEnabled: variant.isEnabled ?? true,
                                requestLimit: variant.requestLimit,
                                isUnlimited: variant.isUnlimited ?? false,
                                value: variant.value ?? '',
                                maxSKUs: variant.maxSKUs,
                                maxTryons: variant.maxTryons,
                                maxAnalysis: variant.maxAnalysis,
                                maxSimulations: variant.maxSimulations,
                                maxLicenses: variant.maxLicenses,
                                maxRecommendations: variant.maxRecommendations,
                                maxLooks: variant.maxLooks,
                                maxUniqueUsers: variant.maxUniqueUsers,
                                maxProductCategories: variant.maxProductCategories,
                                maxFoundationProducts: variant.maxFoundationProducts,
                                maxProductIntegrations: variant.maxProductIntegrations,
                                isAddon: variant.isAddon ?? false,
                                addonPrice: variant.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: variant.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: variant.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: variant.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: variant.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: variant.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: variant.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: variant.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: variant.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: variant.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: variant.reportGenerationEnabled ?? false,
                                variant: {
                                    connect: {
                                        key: variant.key
                                    }
                                }
                            }))
                        } : undefined,
                    },
                    include: { 
                        planGroups: true,
                        planCategories: true,
                        planFeatures: true,
                        planSubFeatures: true,
                        planOptions: true,
                        planVariants: true
                    },
                })
            } catch (error) {
                console.error('Error creating service plan:', error);
                throw new Error(`Failed to create service plan: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        }),


    getTeamServicePlan: protectedProcedure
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

            // Get team's custom service plans (using ownerId instead of teamId)
            return await ctx.db.servicePlan.findMany({
                where: {
                    ownerId: userId, // Use userId as ownerId for custom plans
                    custom: true,
                },
                include: {
                    planGroups: {
                        include: {
                            group: true,
                        },
                    },
                    planCategories: {
                        include: {
                            category: true,
                        },
                    },
                    planFeatures: {
                        include: {
                            feature: true,
                        },
                    },
                    planSubFeatures: {
                        include: {
                            subFeature: true,
                        },
                    },
                    planOptions: {
                        include: {
                            option: true,
                        },
                    },
                    planVariants: {
                        include: {
                            variant: true,
                        },
                    },
                },
            });
        }),

    getServicePlan: publicProcedure.query(async ({ ctx }) => {
        return await ctx.db.servicePlan.findMany({
            where: {
                custom: false, // 👈 Hanya tampilkan plan yang bukan custom
            },
            include: {
                planGroups: {
                    include: {
                        group: true,
                    },
                },
                planCategories: {
                    include: {
                        category: true,
                    },
                },
                planFeatures: {
                    include: {
                        feature: true,
                    },
                },
                planSubFeatures: {
                    include: {
                        subFeature: true,
                    },
                },
                planOptions: {
                    include: {
                        option: true,
                    },
                },
                planVariants: {
                    include: {
                        variant: true,
                    },
                },
            },
            orderBy: {
                number: 'asc', // 👈 Urutkan berdasarkan field number secara ascending
            },
        });
    }),

    delete: publicProcedure
        .input(z.object({
            plan_id: z.string(),
        }))
        .mutation(async ({ input, ctx }) => {
            const { plan_id } = input;

            // Hapus semua relasi yang terhubung dulu
            await ctx.db.planFeatureGroup.deleteMany({
                where: { planId: plan_id },
            });
            await ctx.db.planFeatureCategory.deleteMany({
                where: { planId: plan_id },
            });
            await ctx.db.planFeature.deleteMany({
                where: { planId: plan_id },
            });
            await ctx.db.planSubFeature.deleteMany({
                where: { planId: plan_id },
            });
            await ctx.db.planOption.deleteMany({
                where: { planId: plan_id },
            });
            await ctx.db.planVariant.deleteMany({
                where: { planId: plan_id },
            });

            // Hapus service plan-nya
            return await ctx.db.servicePlan.delete({
                where: { id: plan_id },
            });
        }),

    update: publicProcedure
        .input(
            z.object({
                id: z.string(), // ID ServicePlan yang mau diupdate
                name: z.string(),
                description: z.string().optional(),
                price: z.number(),
                number: z.number().optional(),
                selections: z.object({
                    groups: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                    categories: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                features: z.array(
                    z.object({
                        key: z.string(),
                        name: z.string(),
                        isEnabled: z.boolean().optional(),
                        requestLimit: z.number().nullable().optional(),
                        isUnlimited: z.boolean().optional(),
                        value: z.string().nullable().optional(),
                    })
                    ).optional(),
                    subFeatures: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                    options: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                    variants: z.array(
                        z.object({
                            key: z.string(),
                            name: z.string(),
                            isEnabled: z.boolean().optional(),
                            requestLimit: z.number().nullable().optional(),
                            isUnlimited: z.boolean().optional(),
                            value: z.string().nullable().optional(),
                            maxSKUs: z.number().nullable().optional(),
                            maxTryons: z.number().nullable().optional(),
                            maxAnalysis: z.number().nullable().optional(),
                            maxSimulations: z.number().nullable().optional(),
                            maxSimulatedFacialZones: z.number().nullable().optional(),
                            maxFacialSimulations: z.number().nullable().optional(),
                            maxLicenses: z.number().nullable().optional(),
                            maxRecommendations: z.number().nullable().optional(),
                            maxLooks: z.number().nullable().optional(),
                            maxUniqueUsers: z.number().nullable().optional(),
                            maxProductCategories: z.number().nullable().optional(),
                            maxFoundationProducts: z.number().nullable().optional(),
                            maxProductIntegrations: z.number().nullable().optional(),
                            isAddon: z.boolean().optional(),
                            addonPrice: z.number().nullable().optional(),
                            // Feature toggles (On/Off)
                            skincareRecommendationEnabled: z.boolean().optional(),
                            skinScoresEnabled: z.boolean().optional(),
                            skinReportStorageEnabled: z.boolean().optional(),
                            clientProfileStorageEnabled: z.boolean().optional(),
                            faceReportStorageEnabled: z.boolean().optional(),
                            makeupRecommendationEnabled: z.boolean().optional(),
                            accessoriesRecommendationEnabled: z.boolean().optional(),
                            perfumeRecommendationEnabled: z.boolean().optional(),
                            completeLooksRecommendationEnabled: z.boolean().optional(),
                            reportGenerationEnabled: z.boolean().optional(),
                        })
                    ).optional(),
                }),
            })
        )
        .mutation(async ({ input, ctx }) => {
            const { id, name, price, description, number, selections } = input;

            try {
                // Hapus semua relasi lama berdasarkan planId
                await ctx.db.planFeatureGroup.deleteMany({
                    where: { planId: id },
                });
                await ctx.db.planFeatureCategory.deleteMany({
                    where: { planId: id },
                });
                await ctx.db.planFeature.deleteMany({
                    where: { planId: id },
                });
                await ctx.db.planSubFeature.deleteMany({
                    where: { planId: id },
                });
                await ctx.db.planOption.deleteMany({
                    where: { planId: id },
                });
                await ctx.db.planVariant.deleteMany({
                    where: { planId: id },
                });

                // Update plan dan tambahkan selections baru
                return await ctx.db.servicePlan.update({
                    where: { id },
                    data: {
                        name,
                        price,
                        description,
                        number: number || 0,
                        // Update plan groups
                        planGroups: selections.groups ? {
                            create: selections.groups.map(f => ({
                                isEnabled: f.isEnabled ?? true,
                                requestLimit: f.requestLimit,
                                isUnlimited: f.isUnlimited ?? false,
                                value: f.value ?? "",
                                maxSKUs: f.maxSKUs,
                                maxTryons: f.maxTryons,
                                maxAnalysis: f.maxAnalysis,
                                maxSimulations: f.maxSimulations,
                                maxLicenses: f.maxLicenses,
                                maxRecommendations: f.maxRecommendations,
                                maxLooks: f.maxLooks,
                                maxUniqueUsers: f.maxUniqueUsers,
                                maxProductCategories: f.maxProductCategories,
                                maxFoundationProducts: f.maxFoundationProducts,
                                maxProductIntegrations: f.maxProductIntegrations,
                                isAddon: f.isAddon ?? false,
                                addonPrice: f.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: f.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: f.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: f.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: f.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: f.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: f.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: f.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: f.reportGenerationEnabled ?? false,
                                group: {
                                    connect: {
                                        key: f.key
                                    }
                                },
                            })),
                        } : undefined,
                        // Update plan categories
                        planCategories: selections.categories ? {
                            create: selections.categories.map(f => ({
                                isEnabled: f.isEnabled ?? true,
                                requestLimit: f.requestLimit,
                                isUnlimited: f.isUnlimited ?? false,
                                value: f.value ?? "",
                                maxSKUs: f.maxSKUs,
                                maxTryons: f.maxTryons,
                                maxAnalysis: f.maxAnalysis,
                                maxSimulations: f.maxSimulations,
                                maxLicenses: f.maxLicenses,
                                maxRecommendations: f.maxRecommendations,
                                maxLooks: f.maxLooks,
                                maxUniqueUsers: f.maxUniqueUsers,
                                maxProductCategories: f.maxProductCategories,
                                maxFoundationProducts: f.maxFoundationProducts,
                                maxProductIntegrations: f.maxProductIntegrations,
                                isAddon: f.isAddon ?? false,
                                addonPrice: f.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: f.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: f.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: f.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: f.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: f.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: f.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: f.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: f.reportGenerationEnabled ?? false,
                                category: {
                                    connect: {
                                        key: f.key
                                    }
                                },
                            })),
                        } : undefined,
                        // Update plan features
                        planFeatures: selections.features ? {
                            create: selections.features.map(f => ({
                                isEnabled: f.isEnabled ?? true,
                                requestLimit: f.requestLimit,
                                isUnlimited: f.isUnlimited ?? false,
                                value: f.value ?? "",
                                maxSKUs: f.maxSKUs,
                                maxTryons: f.maxTryons,
                                maxAnalysis: f.maxAnalysis,
                                maxSimulations: f.maxSimulations,
                                maxLicenses: f.maxLicenses,
                                maxRecommendations: f.maxRecommendations,
                                maxLooks: f.maxLooks,
                                maxUniqueUsers: f.maxUniqueUsers,
                                maxProductCategories: f.maxProductCategories,
                                maxFoundationProducts: f.maxFoundationProducts,
                                maxProductIntegrations: f.maxProductIntegrations,
                                isAddon: f.isAddon ?? false,
                                addonPrice: f.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: f.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: f.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: f.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: f.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: f.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: f.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: f.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: f.reportGenerationEnabled ?? false,
                                feature: {
                                    connect: {
                                        key: f.key
                                    }
                                },
                            })),
                        } : undefined,
                        // Update plan sub features
                        planSubFeatures: selections.subFeatures ? {
                            create: selections.subFeatures.map(f => ({
                                isEnabled: f.isEnabled ?? true,
                                requestLimit: f.requestLimit,
                                isUnlimited: f.isUnlimited ?? false,
                                value: f.value ?? "",
                                maxSKUs: f.maxSKUs,
                                maxTryons: f.maxTryons,
                                maxAnalysis: f.maxAnalysis,
                                maxSimulations: f.maxSimulations,
                                maxLicenses: f.maxLicenses,
                                maxRecommendations: f.maxRecommendations,
                                maxLooks: f.maxLooks,
                                maxUniqueUsers: f.maxUniqueUsers,
                                maxProductCategories: f.maxProductCategories,
                                maxFoundationProducts: f.maxFoundationProducts,
                                maxProductIntegrations: f.maxProductIntegrations,
                                isAddon: f.isAddon ?? false,
                                addonPrice: f.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: f.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: f.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: f.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: f.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: f.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: f.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: f.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: f.reportGenerationEnabled ?? false,
                                subFeature: {
                                    connect: {
                                        key: f.key
                                    }
                                },
                            })),
                        } : undefined,
                        // Update plan options
                        planOptions: selections.options ? {
                            create: selections.options.map(f => ({
                                isEnabled: f.isEnabled ?? true,
                                requestLimit: f.requestLimit,
                                isUnlimited: f.isUnlimited ?? false,
                                value: f.value ?? "",
                                maxSKUs: f.maxSKUs,
                                maxTryons: f.maxTryons,
                                maxAnalysis: f.maxAnalysis,
                                maxSimulations: f.maxSimulations,
                                maxLicenses: f.maxLicenses,
                                maxRecommendations: f.maxRecommendations,
                                maxLooks: f.maxLooks,
                                maxUniqueUsers: f.maxUniqueUsers,
                                maxProductCategories: f.maxProductCategories,
                                maxFoundationProducts: f.maxFoundationProducts,
                                maxProductIntegrations: f.maxProductIntegrations,
                                isAddon: f.isAddon ?? false,
                                addonPrice: f.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: f.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: f.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: f.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: f.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: f.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: f.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: f.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: f.reportGenerationEnabled ?? false,
                                option: {
                                    connect: {
                                        key: f.key
                                    }
                                },
                            })),
                        } : undefined,
                        // Update plan variants
                        planVariants: selections.variants ? {
                            create: selections.variants.map(f => ({
                                isEnabled: f.isEnabled ?? true,
                                requestLimit: f.requestLimit,
                                isUnlimited: f.isUnlimited ?? false,
                                value: f.value ?? "",
                                maxSKUs: f.maxSKUs,
                                maxTryons: f.maxTryons,
                                maxAnalysis: f.maxAnalysis,
                                maxSimulations: f.maxSimulations,
                                maxLicenses: f.maxLicenses,
                                maxRecommendations: f.maxRecommendations,
                                maxLooks: f.maxLooks,
                                maxUniqueUsers: f.maxUniqueUsers,
                                maxProductCategories: f.maxProductCategories,
                                maxFoundationProducts: f.maxFoundationProducts,
                                maxProductIntegrations: f.maxProductIntegrations,
                                isAddon: f.isAddon ?? false,
                                addonPrice: f.addonPrice,
                                // Feature toggles
                                skincareRecommendationEnabled: f.skincareRecommendationEnabled ?? false,
                                skinScoresEnabled: f.skinScoresEnabled ?? false,
                                skinReportStorageEnabled: f.skinReportStorageEnabled ?? false,
                                clientProfileStorageEnabled: f.clientProfileStorageEnabled ?? false,
                                faceReportStorageEnabled: f.faceReportStorageEnabled ?? false,
                                makeupRecommendationEnabled: f.makeupRecommendationEnabled ?? false,
                                accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled ?? false,
                                perfumeRecommendationEnabled: f.perfumeRecommendationEnabled ?? false,
                                completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled ?? false,
                                reportGenerationEnabled: f.reportGenerationEnabled ?? false,
                                variant: {
                                    connect: {
                                        key: f.key
                                    }
                                },
                            })),
                        } : undefined,
                    },
                    include: { 
                        planGroups: true,
                        planCategories: true,
                        planFeatures: true,
                        planSubFeatures: true,
                        planOptions: true,
                        planVariants: true
                    },
                });
            } catch (error) {
                console.error('Error updating service plan:', error);
                throw new Error(`Failed to update service plan: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
        }),

    // 👈 API baru untuk mendapatkan custom plan user
    getCustomPlans: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;
        
        return await ctx.db.servicePlan.findMany({
            where: {
                custom: true,
                ownerId: userId,
            },
            include: {
                planGroups: {
                    include: {
                        group: true,
                    },
                },
                planCategories: {
                    include: {
                        category: true,
                    },
                },
                planFeatures: {
                    include: {
                        feature: true,
                    },
                },
                planSubFeatures: {
                    include: {
                        subFeature: true,
                    },
                },
                planOptions: {
                    include: {
                        option: true,
                    },
                },
                planVariants: {
                    include: {
                        variant: true,
                    },
                },
            },
        });
    }),

    // 👈 API untuk mendapatkan semua plan (fix + custom user)
    getAllPlans: protectedProcedure.query(async ({ ctx }) => {
        const userId = ctx.session.user.id;
        
        return await ctx.db.servicePlan.findMany({
            where: {
                OR: [
                    { custom: false }, // Plan fix
                    { custom: true, ownerId: userId }, // Custom plan milik user
                ],
            },
            include: {
                planGroups: {
                    include: {
                        group: true,
                    },
                },
                planCategories: {
                    include: {
                        category: true,
                    },
                },
                planFeatures: {
                    include: {
                        feature: true,
                    },
                },
                planSubFeatures: {
                    include: {
                        subFeature: true,
                    },
                },
                planOptions: {
                    include: {
                        option: true,
                    },
                },
                planVariants: {
                    include: {
                        variant: true,
                    },
                },
            },
        });
    }),

});
