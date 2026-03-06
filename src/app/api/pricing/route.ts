import { NextResponse } from "next/server";
import { db } from "@/server/db";

export async function GET() {
  try {
    const plans = await db.servicePlan.findMany({
      where: {
        custom: false, // Hanya ambil plan yang bukan custom
      },
      include: {
        planFeatures: {
          where: {
            isEnabled: true,
          },
          include: {
            feature: {
              include: {
                featureGroup: true,
              },
            },
          },
        },
        planSubFeatures: {
          where: {
            isEnabled: true,
          },
          include: {
            subFeature: {
              include: {
                feature: {
                  include: {
                    featureGroup: true,
                  },
                },
              },
            },
          },
        },
        planOptions: {
          where: {
            isEnabled: true,
          },
          include: {
            option: true,
          },
        },
        planVariants: {
          where: {
            isEnabled: true,
          },
          include: {
            variant: true,
          },
        },
      },
      orderBy: {
        price: "asc",
      },
    });

    // Transform data untuk frontend
    const transformedPlans = plans.map((plan) => {
      // Ambil features dari planFeatures dengan grouping
      const features = plan.planFeatures.map((pf) => ({
        name: pf.feature.name,
        description: pf.feature.description,
        icon: pf.feature.icon,
        group: pf.feature.featureGroup.name,
        requestLimit: pf.requestLimit,
        isUnlimited: pf.isUnlimited,
      }));

      // Tambahkan features dari planSubFeatures jika ada
      const subFeatures = plan.planSubFeatures.map((psf) => ({
        name: psf.subFeature.name,
        description: psf.subFeature.description,
        icon: psf.subFeature.icon,
        group: psf.subFeature.feature.featureGroup.name,
        requestLimit: psf.requestLimit,
        isUnlimited: psf.isUnlimited,
      }));

      // Gabungkan semua features dan group berdasarkan feature group
      const allFeatures = [...features, ...subFeatures];
      
      // Group features by feature group
      const groupedFeatures = allFeatures.reduce((acc, feature) => {
        if (!acc[feature.group]) {
          acc[feature.group] = [];
        }
        acc[feature.group].push(feature);
        return acc;
      }, {} as Record<string, typeof allFeatures>);

      // Convert features to simple array format like payment page
      const featuresForDisplay = allFeatures.map(f => ({
        name: f.name,
        limit: f.isUnlimited ? "unlimited" : (f.requestLimit?.toString() || "0"),
        isUnlimited: f.isUnlimited
      }));

      // Format price
      const formatPrice = (price: number, cycleType: string) => {
        if (cycleType === "ONE_TIME") {
          return `$${price}`;
        } else if (cycleType === "MONTHLY") {
          return `$${price}/mth`;
        } else if (cycleType === "YEARLY") {
          return `$${price}/yr`;
        }
        return `$${price}`;
      };

      return {
        id: plan.id,
        name: plan.name,
        price: formatPrice(plan.price, plan.cycleType),
        description: plan.description || "",
        features: featuresForDisplay,
        popular: plan.packageType === "BUSINESS", // Set popular untuk BUSINESS plan
        buttonText: "Subscribe",
        packageType: plan.packageType,
        duration: plan.duration,
        durationType: plan.durationType,
        maxAdmins: plan.maxAdmins,
        maxSKUs: plan.maxSKUs,
        maxTryons: plan.maxTryons,
        maxAnalysis: plan.maxAnalysis,
        maxSimulations: plan.maxSimulations,
        maxSkinScans: plan.maxSkinScans,
        maxFaceAnalysis: plan.maxFaceAnalysis,
        maxLicenses: plan.maxLicenses,
        maxRecommendations: plan.maxRecommendations,
        languages: plan.languages,
        isAddonEnabled: plan.isAddonEnabled,
        addonPrice: plan.addonPrice,
        cycleType: plan.cycleType,
        resetFrequency: plan.resetFrequency,
      };
    });

    return NextResponse.json(transformedPlans);
  } catch (error) {
    console.error("Error fetching pricing plans:", error);
    return NextResponse.json(
      { error: "Failed to fetch pricing plans" },
      { status: 500 }
    );
  }
}
