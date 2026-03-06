'use client'
import { api } from "@/trpc/react"
import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Plus, Save, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import MultiSelectDropdown from "@/components/multiSelectDropdown"
import AdminHierarchicalSelector from "@/components/AdminHierarchicalSelector"
import type { TechnologySelection } from "@/interface/technology"
import Link from "next/link"

interface Service {
  id: string,
  number: number,
  name: string,
  key: string,
  isAvailable: boolean,
}

export default function CreatePlanPage() {
  const { toast } = useToast()
  const [selectedTechnologies, setSelectedTechnologies] = useState<TechnologySelection[]>([]);
  const [technologyList, setSelectedTechnologyList] = useState<Service[]>([]);
  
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
  const createServicePlane = api.service_plan.create.useMutation();

  const handleCreatePlan = async () => {
    if (!newPlan.name || !newPlan.price) {
      toast({
        title: "Error",
        description: "Plan name and price are required",
        variant: "destructive"
      });
      return
    }

    // Fallback to old format if no hierarchical selection
    if (hierarchicalSelection.groups.length === 0 && 
        hierarchicalSelection.categories.length === 0 && 
        hierarchicalSelection.features.length === 0 && 
        hierarchicalSelection.subFeatures.length === 0 && 
        hierarchicalSelection.options.length === 0 && 
        hierarchicalSelection.variants.length === 0) {
      
      toast({
        title: "Error",
        description: "Please select at least one technology",
        variant: "destructive"
      });
      return;
    }

    const plan = {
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
        categories: hierarchicalSelection.categories.map(key => ({
          key,
          name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
          isEnabled: true,
          requestLimit: 100,
          isUnlimited: false,
          value: "",
        })),
        features: hierarchicalSelection.features.map(key => ({
          key,
          name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
          isEnabled: true,
          requestLimit: 100,
          isUnlimited: false,
          value: "",
        })),
        subFeatures: hierarchicalSelection.subFeatures.map(key => ({
          key,
          name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
          isEnabled: true,
          requestLimit: 100,
          isUnlimited: false,
          value: "",
        })),
        options: hierarchicalSelection.options.map(key => ({
          key,
          name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
          isEnabled: true,
          requestLimit: 100,
          isUnlimited: false,
          value: "",
        })),
        variants: hierarchicalSelection.variants.map(key => ({
          key,
          name: key.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
          isEnabled: true,
          requestLimit: 100,
          isUnlimited: false,
          value: "",
        })),
      },
    }

    try {
      const result = await createServicePlane.mutateAsync(plan)

      toast({
        title: "Plan Created",
        description: `Plan "${result.name}" has been successfully created`,
      });

      // Redirect back to billing page
      window.location.href = '/admin/billing';
    } catch (error) {
      console.error('Error creating plan:', error)
      
      // Error handling yang lebih spesifik
      let errorMessage = "An error occurred while creating the plan";
      if (error instanceof Error) {
        if (error.message.includes('Unique constraint failed')) {
          errorMessage = "A plan with the same name already exists. Please use a different name.";
        } else if (error.message.includes('Failed to create service plan')) {
          errorMessage = "Failed to create plan. Please try again.";
        } else {
          errorMessage = error.message;
        }
      }
      
      toast({
        title: "Create Failed",
        description: errorMessage,
        variant: "destructive"
      });
    }
  }

  const resetForm = useCallback(() => {
    setNewPlan({ 
      name: "", 
      price: "", 
      features: [], 
      number: 0 
    });
    setSelectedTechnologies([]);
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
      number: service.features?.[0]?.number ?? 0,
      isAvailable: service.isAvailable,
    }))
    setSelectedTechnologyList(dataTech)
  }, [service])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-amber-50">Create New Plan</h1>
          <p className="text-gray-600 mt-2 dark:text-amber-50">Create a new billing plan for your customers</p>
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
            <Button onClick={handleCreatePlan} className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Create Plan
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
