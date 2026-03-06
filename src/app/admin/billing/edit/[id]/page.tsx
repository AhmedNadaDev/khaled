'use client'
import { api } from "@/trpc/react"
import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Save, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import MultiSelectDropdown from "@/components/multiSelectDropdown"
import AdminHierarchicalSelector from "@/components/AdminHierarchicalSelector"
import type { TechnologySelection } from "@/interface/technology"
import Link from "next/link"
import { useParams } from "next/navigation"

interface Service {
  id: string,
  number: number,
  name: string,
  key: string,
  isAvailable: boolean,
}

interface BillingPlan {
  id: string
  name: string
  price: number
  number?: number,
  features: any[]
  activeBrands?: number
  isPopular?: boolean
}

export default function EditPlanPage() {
  const { toast } = useToast()
  const params = useParams()
  const planId = params?.id as string
  
  const [selectedTechnologies, setSelectedTechnologies] = useState<TechnologySelection[]>([]);
  const [technologyList, setSelectedTechnologyList] = useState<Service[]>([]);
  const [editingPlan, setEditingPlan] = useState<BillingPlan | null>(null)
  
  // Hierarchical selection state
  const [hierarchicalSelection, setHierarchicalSelection] = useState({
    groups: [] as string[],
    categories: [] as string[],
    features: [] as string[],
    subFeatures: [] as string[],
    options: [] as string[],
    variants: [] as string[],
  });

  // Limit settings state
  const [limitSettings, setLimitSettings] = useState<Record<string, any>>({});
  const [newPlan, setNewPlan] = useState<{
    name: string
    price: string
    number: number
    features: {
      key?: string,
      name?: string,
      requestLimit?: number | ""
      isEnabled?: boolean,
      value?: string,
      isUnlimitied?: boolean,
    }[]
  }>({
    name: "",
    price: "",
    number: 0,
    features: [],
  })

  const { data: service, isLoading: isLoadingService } = api.service.getService.useQuery();
  const { data: billingPlansData, isLoading: isLoadingBillingPlans } = api.billing.getBillingPlans.useQuery();
  const updateServicePlan = api.service_plan.update.useMutation();
  

  // Load plan data when billingPlansData is available
  useEffect(() => {
    if (billingPlansData && planId) {
      const plan = billingPlansData.find(p => p.id === planId);
      if (plan) {
        setEditingPlan({
          id: plan.id,
          name: plan.name,
          number: plan.number ?? 0,
          price: plan.price,
          features: plan.planGroups ?? [],
          activeBrands: plan.activeBrands ?? 0,
        });
        
        setNewPlan({
          name: plan.name,
          price: plan.price.toString(),
          number: plan.number ?? 0,
          features: plan.planGroups?.map(f => ({
            key: f.group?.key,
            name: f.group?.name,
            requestLimit: f.requestLimit || "",
            isEnabled: f.isEnabled ?? true,
            value: f.value || "",
            isUnlimited: f.isUnlimited ?? false
          })) || []
        });

        const selectedTech = plan.planGroups?.map(f => ({
          id: f.group?.id || f.id || "",
          key: f.group?.key,
          name: f.group?.name,
          requestLimit: f.requestLimit || 0,
          isUnlimited: f.isUnlimited ?? false
        })) || [];
        setSelectedTechnologies(selectedTech);


        // Load hierarchical selection from plan data
        const hierarchicalData = {
          groups: plan.planGroups?.map(f => f.group?.key).filter(Boolean) || [],
          categories: plan.planCategories?.map(f => f.category?.key).filter(Boolean) || [],
          features: plan.planFeatures?.map(f => f.feature?.key).filter(Boolean) || [],
          subFeatures: plan.planSubFeatures?.map(f => f.subFeature?.key).filter(Boolean) || [],
          options: plan.planOptions?.map(f => f.option?.key).filter(Boolean) || [],
          variants: plan.planVariants?.map(f => f.variant?.key).filter(Boolean) || [],
        };
        
        setHierarchicalSelection(hierarchicalData);

        // Load limit settings from plan data
        const limitSettingsData: Record<string, any> = {};
        
        // Load limit settings for groups
        plan.planGroups?.forEach(f => {
          if (f.group?.key) {
            limitSettingsData[`group-${f.group.key}`] = {
              requestLimit: f.requestLimit || 100,
              isUnlimited: f.isUnlimited || false,
              maxSKUs: f.maxSKUs,
              maxTryons: f.maxTryons,
              maxAnalysis: f.maxAnalysis,
              maxSimulations: f.maxSimulations,
              maxSimulatedFacialZones: f.maxSimulatedFacialZones,
              maxFacialSimulations: f.maxFacialSimulations,
              maxLicenses: f.maxLicenses,
              maxRecommendations: f.maxRecommendations,
              maxLooks: f.maxLooks,
              maxUniqueUsers: f.maxUniqueUsers,
              maxProductCategories: f.maxProductCategories,
              maxFoundationProducts: f.maxFoundationProducts,
              maxProductIntegrations: f.maxProductIntegrations,
              isAddon: f.isAddon || false,
              addonPrice: f.addonPrice,
              // Feature toggles
              skincareRecommendationEnabled: f.skincareRecommendationEnabled || false,
              skinScoresEnabled: f.skinScoresEnabled || false,
              skinReportStorageEnabled: f.skinReportStorageEnabled || false,
              clientProfileStorageEnabled: f.clientProfileStorageEnabled || false,
              faceReportStorageEnabled: f.faceReportStorageEnabled || false,
              makeupRecommendationEnabled: f.makeupRecommendationEnabled || false,
              accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled || false,
              perfumeRecommendationEnabled: f.perfumeRecommendationEnabled || false,
              completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled || false,
              reportGenerationEnabled: f.reportGenerationEnabled || false,
            };
          }
        });

        // Load limit settings for categories
        plan.planCategories?.forEach(f => {
          if (f.category?.key) {
            limitSettingsData[`category-${f.category.key}`] = {
              requestLimit: f.requestLimit || 100,
              isUnlimited: f.isUnlimited || false,
              maxSKUs: f.maxSKUs,
              maxTryons: f.maxTryons,
              maxAnalysis: f.maxAnalysis,
              maxSimulations: f.maxSimulations,
              maxSimulatedFacialZones: f.maxSimulatedFacialZones,
              maxFacialSimulations: f.maxFacialSimulations,
              maxLicenses: f.maxLicenses,
              maxRecommendations: f.maxRecommendations,
              maxLooks: f.maxLooks,
              maxUniqueUsers: f.maxUniqueUsers,
              maxProductCategories: f.maxProductCategories,
              maxFoundationProducts: f.maxFoundationProducts,
              maxProductIntegrations: f.maxProductIntegrations,
              isAddon: f.isAddon || false,
              addonPrice: f.addonPrice,
              // Feature toggles
              skincareRecommendationEnabled: f.skincareRecommendationEnabled || false,
              skinScoresEnabled: f.skinScoresEnabled || false,
              skinReportStorageEnabled: f.skinReportStorageEnabled || false,
              clientProfileStorageEnabled: f.clientProfileStorageEnabled || false,
              faceReportStorageEnabled: f.faceReportStorageEnabled || false,
              makeupRecommendationEnabled: f.makeupRecommendationEnabled || false,
              accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled || false,
              perfumeRecommendationEnabled: f.perfumeRecommendationEnabled || false,
              completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled || false,
              reportGenerationEnabled: f.reportGenerationEnabled || false,
            };
          }
        });

        // Load limit settings for features
        plan.planFeatures?.forEach(f => {
          if (f.feature?.key) {
            limitSettingsData[`feature-${f.feature.key}`] = {
              requestLimit: f.requestLimit || 100,
              isUnlimited: f.isUnlimited || false,
              maxSKUs: f.maxSKUs,
              maxTryons: f.maxTryons,
              maxAnalysis: f.maxAnalysis,
              maxSimulations: f.maxSimulations,
              maxSimulatedFacialZones: f.maxSimulatedFacialZones,
              maxFacialSimulations: f.maxFacialSimulations,
              maxLicenses: f.maxLicenses,
              maxRecommendations: f.maxRecommendations,
              maxLooks: f.maxLooks,
              maxUniqueUsers: f.maxUniqueUsers,
              maxProductCategories: f.maxProductCategories,
              maxFoundationProducts: f.maxFoundationProducts,
              maxProductIntegrations: f.maxProductIntegrations,
              isAddon: f.isAddon || false,
              addonPrice: f.addonPrice,
              // Feature toggles
              skincareRecommendationEnabled: f.skincareRecommendationEnabled || false,
              skinScoresEnabled: f.skinScoresEnabled || false,
              skinReportStorageEnabled: f.skinReportStorageEnabled || false,
              clientProfileStorageEnabled: f.clientProfileStorageEnabled || false,
              faceReportStorageEnabled: f.faceReportStorageEnabled || false,
              makeupRecommendationEnabled: f.makeupRecommendationEnabled || false,
              accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled || false,
              perfumeRecommendationEnabled: f.perfumeRecommendationEnabled || false,
              completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled || false,
              reportGenerationEnabled: f.reportGenerationEnabled || false,
            };
          }
        });

        // Load limit settings for subFeatures
        plan.planSubFeatures?.forEach(f => {
          if (f.subFeature?.key) {
            limitSettingsData[`subFeature-${f.subFeature.key}`] = {
              requestLimit: f.requestLimit || 100,
              isUnlimited: f.isUnlimited || false,
              maxSKUs: f.maxSKUs,
              maxTryons: f.maxTryons,
              maxAnalysis: f.maxAnalysis,
              maxSimulations: f.maxSimulations,
              maxSimulatedFacialZones: f.maxSimulatedFacialZones,
              maxFacialSimulations: f.maxFacialSimulations,
              maxLicenses: f.maxLicenses,
              maxRecommendations: f.maxRecommendations,
              maxLooks: f.maxLooks,
              maxUniqueUsers: f.maxUniqueUsers,
              maxProductCategories: f.maxProductCategories,
              maxFoundationProducts: f.maxFoundationProducts,
              maxProductIntegrations: f.maxProductIntegrations,
              isAddon: f.isAddon || false,
              addonPrice: f.addonPrice,
              // Feature toggles
              skincareRecommendationEnabled: f.skincareRecommendationEnabled || false,
              skinScoresEnabled: f.skinScoresEnabled || false,
              skinReportStorageEnabled: f.skinReportStorageEnabled || false,
              clientProfileStorageEnabled: f.clientProfileStorageEnabled || false,
              faceReportStorageEnabled: f.faceReportStorageEnabled || false,
              makeupRecommendationEnabled: f.makeupRecommendationEnabled || false,
              accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled || false,
              perfumeRecommendationEnabled: f.perfumeRecommendationEnabled || false,
              completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled || false,
              reportGenerationEnabled: f.reportGenerationEnabled || false,
            };
          }
        });

        // Load limit settings for options
        plan.planOptions?.forEach(f => {
          if (f.option?.key) {
            limitSettingsData[`option-${f.option.key}`] = {
              requestLimit: f.requestLimit || 100,
              isUnlimited: f.isUnlimited || false,
              maxSKUs: f.maxSKUs,
              maxTryons: f.maxTryons,
              maxAnalysis: f.maxAnalysis,
              maxSimulations: f.maxSimulations,
              maxSimulatedFacialZones: f.maxSimulatedFacialZones,
              maxFacialSimulations: f.maxFacialSimulations,
              maxLicenses: f.maxLicenses,
              maxRecommendations: f.maxRecommendations,
              maxLooks: f.maxLooks,
              maxUniqueUsers: f.maxUniqueUsers,
              maxProductCategories: f.maxProductCategories,
              maxFoundationProducts: f.maxFoundationProducts,
              maxProductIntegrations: f.maxProductIntegrations,
              isAddon: f.isAddon || false,
              addonPrice: f.addonPrice,
              // Feature toggles
              skincareRecommendationEnabled: f.skincareRecommendationEnabled || false,
              skinScoresEnabled: f.skinScoresEnabled || false,
              skinReportStorageEnabled: f.skinReportStorageEnabled || false,
              clientProfileStorageEnabled: f.clientProfileStorageEnabled || false,
              faceReportStorageEnabled: f.faceReportStorageEnabled || false,
              makeupRecommendationEnabled: f.makeupRecommendationEnabled || false,
              accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled || false,
              perfumeRecommendationEnabled: f.perfumeRecommendationEnabled || false,
              completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled || false,
              reportGenerationEnabled: f.reportGenerationEnabled || false,
            };
          }
        });

        // Load limit settings for variants
        plan.planVariants?.forEach(f => {
          if (f.variant?.key) {
            limitSettingsData[`variant-${f.variant.key}`] = {
              requestLimit: f.requestLimit || 100,
              isUnlimited: f.isUnlimited || false,
              maxSKUs: f.maxSKUs,
              maxTryons: f.maxTryons,
              maxAnalysis: f.maxAnalysis,
              maxSimulations: f.maxSimulations,
              maxSimulatedFacialZones: f.maxSimulatedFacialZones,
              maxFacialSimulations: f.maxFacialSimulations,
              maxLicenses: f.maxLicenses,
              maxRecommendations: f.maxRecommendations,
              maxLooks: f.maxLooks,
              maxUniqueUsers: f.maxUniqueUsers,
              maxProductCategories: f.maxProductCategories,
              maxFoundationProducts: f.maxFoundationProducts,
              maxProductIntegrations: f.maxProductIntegrations,
              isAddon: f.isAddon || false,
              addonPrice: f.addonPrice,
              // Feature toggles
              skincareRecommendationEnabled: f.skincareRecommendationEnabled || false,
              skinScoresEnabled: f.skinScoresEnabled || false,
              skinReportStorageEnabled: f.skinReportStorageEnabled || false,
              clientProfileStorageEnabled: f.clientProfileStorageEnabled || false,
              faceReportStorageEnabled: f.faceReportStorageEnabled || false,
              makeupRecommendationEnabled: f.makeupRecommendationEnabled || false,
              accessoriesRecommendationEnabled: f.accessoriesRecommendationEnabled || false,
              perfumeRecommendationEnabled: f.perfumeRecommendationEnabled || false,
              completeLooksRecommendationEnabled: f.completeLooksRecommendationEnabled || false,
              reportGenerationEnabled: f.reportGenerationEnabled || false,
            };
          }
        });

        setLimitSettings(limitSettingsData);
      }
    }
  }, [billingPlansData, planId]);

  const handleUpdatePlan = async () => {
    if (!newPlan.name || !newPlan.price || !editingPlan) {
      toast({
        title: "Error",
        description: "Plan name and price are required",
        variant: "destructive"
      });
      return;
    }

    const updatedPlan = {
      id: editingPlan.id,
      name: newPlan.name,
      price: parseInt(newPlan.price),
      number: newPlan.number,
      selections: {
        groups: hierarchicalSelection.groups.map(key => {
          const settings = limitSettings[`group-${key}`] || {};
          return {
            key,
            name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            isEnabled: true,
            requestLimit: settings.requestLimit || 100,
            isUnlimited: settings.isUnlimited || false,
            value: "",
            maxSKUs: settings.maxSKUs,
            maxTryons: settings.maxTryons,
            maxAnalysis: settings.maxAnalysis,
            maxSimulations: settings.maxSimulations,
            maxSimulatedFacialZones: settings.maxSimulatedFacialZones,
            maxFacialSimulations: settings.maxFacialSimulations,
            maxLicenses: settings.maxLicenses,
            maxRecommendations: settings.maxRecommendations,
            maxLooks: settings.maxLooks,
            maxUniqueUsers: settings.maxUniqueUsers,
            maxProductCategories: settings.maxProductCategories,
            maxFoundationProducts: settings.maxFoundationProducts,
            maxProductIntegrations: settings.maxProductIntegrations,
            isAddon: settings.isAddon || false,
            addonPrice: settings.addonPrice,
            // Feature toggles
            skincareRecommendationEnabled: settings.skincareRecommendationEnabled || false,
            skinScoresEnabled: settings.skinScoresEnabled || false,
            skinReportStorageEnabled: settings.skinReportStorageEnabled || false,
            clientProfileStorageEnabled: settings.clientProfileStorageEnabled || false,
            faceReportStorageEnabled: settings.faceReportStorageEnabled || false,
            makeupRecommendationEnabled: settings.makeupRecommendationEnabled || false,
            accessoriesRecommendationEnabled: settings.accessoriesRecommendationEnabled || false,
            perfumeRecommendationEnabled: settings.perfumeRecommendationEnabled || false,
            completeLooksRecommendationEnabled: settings.completeLooksRecommendationEnabled || false,
            reportGenerationEnabled: settings.reportGenerationEnabled || false,
          };
        }),
        categories: hierarchicalSelection.categories.map(key => {
          const settings = limitSettings[`category-${key}`] || {};
          return {
            key,
            name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            isEnabled: true,
            requestLimit: settings.requestLimit || 100,
            isUnlimited: settings.isUnlimited || false,
            value: "",
            maxSKUs: settings.maxSKUs,
            maxTryons: settings.maxTryons,
            maxAnalysis: settings.maxAnalysis,
            maxSimulations: settings.maxSimulations,
            maxSimulatedFacialZones: settings.maxSimulatedFacialZones,
            maxFacialSimulations: settings.maxFacialSimulations,
            maxLicenses: settings.maxLicenses,
            maxRecommendations: settings.maxRecommendations,
            maxLooks: settings.maxLooks,
            maxUniqueUsers: settings.maxUniqueUsers,
            maxProductCategories: settings.maxProductCategories,
            maxFoundationProducts: settings.maxFoundationProducts,
            maxProductIntegrations: settings.maxProductIntegrations,
            isAddon: settings.isAddon || false,
            addonPrice: settings.addonPrice,
            // Feature toggles
            skincareRecommendationEnabled: settings.skincareRecommendationEnabled || false,
            skinScoresEnabled: settings.skinScoresEnabled || false,
            skinReportStorageEnabled: settings.skinReportStorageEnabled || false,
            clientProfileStorageEnabled: settings.clientProfileStorageEnabled || false,
            faceReportStorageEnabled: settings.faceReportStorageEnabled || false,
            makeupRecommendationEnabled: settings.makeupRecommendationEnabled || false,
            accessoriesRecommendationEnabled: settings.accessoriesRecommendationEnabled || false,
            perfumeRecommendationEnabled: settings.perfumeRecommendationEnabled || false,
            completeLooksRecommendationEnabled: settings.completeLooksRecommendationEnabled || false,
            reportGenerationEnabled: settings.reportGenerationEnabled || false,
          };
        }),
        features: hierarchicalSelection.features.map(key => {
          const settings = limitSettings[`feature-${key}`] || {};
          return {
            key,
            name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            isEnabled: true,
            requestLimit: settings.requestLimit || 100,
            isUnlimited: settings.isUnlimited || false,
            value: "",
            maxSKUs: settings.maxSKUs,
            maxTryons: settings.maxTryons,
            maxAnalysis: settings.maxAnalysis,
            maxSimulations: settings.maxSimulations,
            maxSimulatedFacialZones: settings.maxSimulatedFacialZones,
            maxFacialSimulations: settings.maxFacialSimulations,
            maxLicenses: settings.maxLicenses,
            maxRecommendations: settings.maxRecommendations,
            maxLooks: settings.maxLooks,
            maxUniqueUsers: settings.maxUniqueUsers,
            maxProductCategories: settings.maxProductCategories,
            maxFoundationProducts: settings.maxFoundationProducts,
            maxProductIntegrations: settings.maxProductIntegrations,
            isAddon: settings.isAddon || false,
            addonPrice: settings.addonPrice,
            // Feature toggles
            skincareRecommendationEnabled: settings.skincareRecommendationEnabled || false,
            skinScoresEnabled: settings.skinScoresEnabled || false,
            skinReportStorageEnabled: settings.skinReportStorageEnabled || false,
            clientProfileStorageEnabled: settings.clientProfileStorageEnabled || false,
            faceReportStorageEnabled: settings.faceReportStorageEnabled || false,
            makeupRecommendationEnabled: settings.makeupRecommendationEnabled || false,
            accessoriesRecommendationEnabled: settings.accessoriesRecommendationEnabled || false,
            perfumeRecommendationEnabled: settings.perfumeRecommendationEnabled || false,
            completeLooksRecommendationEnabled: settings.completeLooksRecommendationEnabled || false,
            reportGenerationEnabled: settings.reportGenerationEnabled || false,
          };
        }),
        subFeatures: hierarchicalSelection.subFeatures.map(key => {
          const settings = limitSettings[`subFeature-${key}`] || {};
          return {
            key,
            name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            isEnabled: true,
            requestLimit: settings.requestLimit || 100,
            isUnlimited: settings.isUnlimited || false,
            value: "",
            maxSKUs: settings.maxSKUs,
            maxTryons: settings.maxTryons,
            maxAnalysis: settings.maxAnalysis,
            maxSimulations: settings.maxSimulations,
            maxSimulatedFacialZones: settings.maxSimulatedFacialZones,
            maxFacialSimulations: settings.maxFacialSimulations,
            maxLicenses: settings.maxLicenses,
            maxRecommendations: settings.maxRecommendations,
            maxLooks: settings.maxLooks,
            maxUniqueUsers: settings.maxUniqueUsers,
            maxProductCategories: settings.maxProductCategories,
            maxFoundationProducts: settings.maxFoundationProducts,
            maxProductIntegrations: settings.maxProductIntegrations,
            isAddon: settings.isAddon || false,
            addonPrice: settings.addonPrice,
            // Feature toggles
            skincareRecommendationEnabled: settings.skincareRecommendationEnabled || false,
            skinScoresEnabled: settings.skinScoresEnabled || false,
            skinReportStorageEnabled: settings.skinReportStorageEnabled || false,
            clientProfileStorageEnabled: settings.clientProfileStorageEnabled || false,
            faceReportStorageEnabled: settings.faceReportStorageEnabled || false,
            makeupRecommendationEnabled: settings.makeupRecommendationEnabled || false,
            accessoriesRecommendationEnabled: settings.accessoriesRecommendationEnabled || false,
            perfumeRecommendationEnabled: settings.perfumeRecommendationEnabled || false,
            completeLooksRecommendationEnabled: settings.completeLooksRecommendationEnabled || false,
            reportGenerationEnabled: settings.reportGenerationEnabled || false,
          };
        }),
        options: hierarchicalSelection.options.map(key => {
          const settings = limitSettings[`option-${key}`] || {};
          return {
            key,
            name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
            isEnabled: true,
            requestLimit: settings.requestLimit || 100,
            isUnlimited: settings.isUnlimited || false,
            value: "",
            maxSKUs: settings.maxSKUs,
            maxTryons: settings.maxTryons,
            maxAnalysis: settings.maxAnalysis,
            maxSimulations: settings.maxSimulations,
            maxSimulatedFacialZones: settings.maxSimulatedFacialZones,
            maxFacialSimulations: settings.maxFacialSimulations,
            maxLicenses: settings.maxLicenses,
            maxRecommendations: settings.maxRecommendations,
            maxLooks: settings.maxLooks,
            maxUniqueUsers: settings.maxUniqueUsers,
            maxProductCategories: settings.maxProductCategories,
            maxFoundationProducts: settings.maxFoundationProducts,
            maxProductIntegrations: settings.maxProductIntegrations,
            isAddon: settings.isAddon || false,
            addonPrice: settings.addonPrice,
            // Feature toggles
            skincareRecommendationEnabled: settings.skincareRecommendationEnabled || false,
            skinScoresEnabled: settings.skinScoresEnabled || false,
            skinReportStorageEnabled: settings.skinReportStorageEnabled || false,
            clientProfileStorageEnabled: settings.clientProfileStorageEnabled || false,
            faceReportStorageEnabled: settings.faceReportStorageEnabled || false,
            makeupRecommendationEnabled: settings.makeupRecommendationEnabled || false,
            accessoriesRecommendationEnabled: settings.accessoriesRecommendationEnabled || false,
            perfumeRecommendationEnabled: settings.perfumeRecommendationEnabled || false,
            completeLooksRecommendationEnabled: settings.completeLooksRecommendationEnabled || false,
            reportGenerationEnabled: settings.reportGenerationEnabled || false,
          };
        }),
        variants: hierarchicalSelection.variants.map(key => {
          const settings = limitSettings[`variant-${key}`] || {};
          return {
            key,
            name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
        isEnabled: true,
            requestLimit: settings.requestLimit || 100,
            isUnlimited: settings.isUnlimited || false,
        value: "",
            maxSKUs: settings.maxSKUs,
            maxTryons: settings.maxTryons,
            maxAnalysis: settings.maxAnalysis,
            maxSimulations: settings.maxSimulations,
            maxSimulatedFacialZones: settings.maxSimulatedFacialZones,
            maxFacialSimulations: settings.maxFacialSimulations,
            maxLicenses: settings.maxLicenses,
            maxRecommendations: settings.maxRecommendations,
            maxLooks: settings.maxLooks,
            maxUniqueUsers: settings.maxUniqueUsers,
            maxProductCategories: settings.maxProductCategories,
            maxFoundationProducts: settings.maxFoundationProducts,
            maxProductIntegrations: settings.maxProductIntegrations,
            isAddon: settings.isAddon || false,
            addonPrice: settings.addonPrice,
            // Feature toggles
            skincareRecommendationEnabled: settings.skincareRecommendationEnabled || false,
            skinScoresEnabled: settings.skinScoresEnabled || false,
            skinReportStorageEnabled: settings.skinReportStorageEnabled || false,
            clientProfileStorageEnabled: settings.clientProfileStorageEnabled || false,
            faceReportStorageEnabled: settings.faceReportStorageEnabled || false,
            makeupRecommendationEnabled: settings.makeupRecommendationEnabled || false,
            accessoriesRecommendationEnabled: settings.accessoriesRecommendationEnabled || false,
            perfumeRecommendationEnabled: settings.perfumeRecommendationEnabled || false,
            completeLooksRecommendationEnabled: settings.completeLooksRecommendationEnabled || false,
            reportGenerationEnabled: settings.reportGenerationEnabled || false,
          };
        }),
      },
    };

    try {
      await updateServicePlan.mutateAsync(updatedPlan);

      toast({
        title: "Plan Updated",
        description: `Plan "${updatedPlan.name}" has been successfully updated`,
      });

      // Redirect back to billing page
      window.location.href = '/admin/billing';
    } catch (error) {
      console.error('Error updating plan:', error);
      
      // Error handling yang lebih spesifik
      let errorMessage = "An error occurred while updating the plan";
      if (error instanceof Error) {
        if (error.message.includes('Unique constraint failed')) {
          errorMessage = "A plan with the same features already exists. Please try again.";
        } else if (error.message.includes('Failed to update service plan')) {
          errorMessage = "Failed to update plan. Please try again.";
        } else {
          errorMessage = error.message;
        }
      }
      
      toast({
        title: "Update Failed",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };

  const resetForm = useCallback(() => {
    setNewPlan({ 
      name: "", 
      price: "", 
      features: [], 
      number: 0 
    });
    setSelectedTechnologies([]);
    setEditingPlan(null);
    setHierarchicalSelection({
      groups: [],
      categories: [],
      features: [],
      subFeatures: [],
      options: [],
      variants: [],
    });
  }, []);

  // Set technology list from service data
  useEffect(() => {
    if (!service) return
    const dataTech: Service[] = (service ?? []).map((service) => ({
      id: service.id ?? "",
      name: service.name ?? "",
      key: service.key ?? "",
      number: 0,
      isAvailable: service.isAvailable,
    }))
    setSelectedTechnologyList(dataTech)
  }, [service])

  if (isLoadingBillingPlans) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/billing">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Billing
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-amber-50">Loading...</h1>
          </div>
        </div>
      </div>
    )
  }

  if (!editingPlan) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/billing">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Billing
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-amber-50">Plan Not Found</h1>
            <p className="text-gray-600 mt-2 dark:text-amber-50">The plan you're looking for doesn't exist</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-amber-50">Edit Plan: {editingPlan.name}</h1>
          <p className="text-gray-600 mt-2 dark:text-amber-50">Update billing plan details and features</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/billing">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Billing
            </Button>
          </Link>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Plan Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="planName">Plan Name</Label>
              <Input
                id="planName"
                value={newPlan.name || ""}
                onChange={(e) =>
                  setNewPlan((prev: any) => ({ ...prev, name: e.target.value }))
                }
                placeholder="e.g., Annual Premium, Basic Paid"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="planPrice">Monthly Price ($)</Label>
              <Input
                id="planPrice"
                type="number"
                value={newPlan.price || ""}
                onChange={(e) =>
                  setNewPlan((prev: any) => ({
                    ...prev,
                    price: e.target.value,
                  }))
                }
                placeholder="e.g., 25000 for Annual Premium"
                className="mt-2"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="planNumber">Plan Number (Order)</Label>
            <Input
              id="planNumber"
              type="number"
              value={newPlan.number || ""}
              onChange={(e) =>
                setNewPlan((prev: any) => ({
                  ...prev,
                  number: parseInt(e.target.value) || 0,
                }))
              }
              placeholder="e.g., 1 for Freemium, 6 for Annual Premium"
              className="mt-2"
            />
          </div>

          <div className="space-y-4">
            <AdminHierarchicalSelector
              selectedTechnologies={hierarchicalSelection}
              onSelectionChange={setHierarchicalSelection}
              limitSettings={limitSettings}
              onLimitSettingsChange={setLimitSettings}
            />
          </div>


          <div className="flex gap-3 pt-4">
            <Button onClick={handleUpdatePlan} className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Update Plan
            </Button>
            <Link href="/admin/billing">
              <Button variant="outline" className="flex-1">
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
