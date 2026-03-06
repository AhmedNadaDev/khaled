'use client'
import { api } from "@/trpc/react"
import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Plus, Edit, Trash2, ChevronDown, ChevronUp } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"


interface BillingPlan {
  id: string
  name: string
  price: number
  number?: number,
  features: any[]
  activeBrands?: number
  isPopular?: boolean
}

interface Service {
  id: string,
  number: number,
  name: string,
  key: string,
  isAvailable: boolean,
}

export default function AdminBilling() {
  const { toast } = useToast()
  const [deletingPlan, setDeletingPlan] = useState<BillingPlan | null>(null)
  const [expandedPlans, setExpandedPlans] = useState<Set<string>>(new Set())

  const { data: service_plan, refetch, isLoading } = api.service_plan.getServicePlan.useQuery();
  const { data: billingPlansData, refetch: refetchBillingPlans, isLoading: isLoadingBillingPlans } = api.billing.getBillingPlans.useQuery();
  
  const deleteProduct = api.service_plan.delete.useMutation();

  const [billingPlans, setBillingPlans] = useState<BillingPlan[]>([])


  const togglePlanExpansion = (planId: string) => {
    setExpandedPlans(prev => {
      const newSet = new Set(prev)
      if (newSet.has(planId)) {
        newSet.delete(planId)
      } else {
        newSet.add(planId)
      }
      return newSet
    })
  }


  // Handle Delete Plan dengan Confirmation
  const handleDeletePlan = async (plan: BillingPlan) => {
    try {
      await deleteProduct.mutateAsync({ plan_id: plan.id });

      toast({
        title: "Plan Deleted",
        description: `Plan "${plan.name}" has been successfully deleted`,
      });

      await Promise.all([refetch(), refetchBillingPlans()]);
      setDeletingPlan(null);
    } catch (error) {
      console.error("Failed to delete plan:", error);
      toast({
        title: "Delete Failed",
        description: "An error occurred while deleting the plan",
        variant: "destructive",
      });
    }
  };

  // Use real billing plans data with active brands count
  useEffect(() => {
    if (billingPlansData) {
      const transformed: BillingPlan[] = billingPlansData.map((plan) => ({
        id: plan.id,
        name: plan.name,
        number: plan.number ?? 0,
        price: plan.price,
        features: plan.planGroups ?? [],
        activeBrands: plan.activeBrands ?? 0,
      }))
      setBillingPlans(transformed);
    }
  }, [billingPlansData])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-amber-50">Plan Management</h1>
          <p className="text-gray-600 mt-2 dark:text-amber-50">Create, edit and manage service plans and pricing</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/billing/create">
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="h-4 w-4 mr-2" />
              New Plan
            </Button>
          </Link>
        </div>
      </div>


      {/* Billing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="border rounded-xl p-6 shadow-sm animate-pulse space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="h-4 w-32 bg-gray-300 rounded" />
                <div className="flex gap-2">
                  <div className="h-6 w-6 bg-gray-300 rounded-full" />
                  <div className="h-6 w-12 bg-gray-300 rounded" />
                </div>
              </div>
              <div className="space-y-3 mt-4">
                <div className="text-center">
                  <div className="h-6 w-24 mx-auto bg-gray-300 rounded" />
                  <div className="h-3 w-16 mx-auto bg-gray-200 rounded mt-1" />
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-full bg-gray-200 rounded" />
                  <div className="h-3 w-full bg-gray-200 rounded" />
                  <div className="h-3 w-5/6 bg-gray-200 rounded" />
                </div>
                <div className="pt-3 border-t">
                  <div className="h-3 w-32 bg-gray-200 rounded" />
                </div>
              </div>
            </div>
          ))
          : billingPlans.sort((a, b) => (a.number ?? 0) - (b.number ?? 0)).map((plan) => (
            <Card
              key={plan.id}
              className={plan.isPopular ? "border-purple-200" : ""}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className={plan.isPopular ? "text-purple-600 capitalize" : "capitalize"}>
                    {plan.name}
                  </CardTitle>
                  <div className="flex gap-1">
                    <Link href={`/admin/billing/edit/${plan.id}`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>

                    {/* Delete Confirmation Dialog */}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure you want to delete this plan?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Plan <strong>"{plan.name}"</strong> with price <strong>${plan.price}/month</strong> will be permanently deleted.
                            This action cannot be undone!
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeletePlan(plan)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Yes, Delete Plan
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center">
                    <p
                      className={`text-3xl font-bold ${plan.isPopular ? "text-purple-600" : "text-blue-600"
                        }`}
                    >
                      ${plan.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      {plan.number === 1 ? 'Freemium' : 
                       plan.number === 2 ? 'Mix\'nMatch' :
                       plan.number === 3 ? 'Basic Paid' :
                       plan.number === 4 ? 'Skin Analysis & Simulation' :
                       plan.number === 5 ? 'Skin Analysis & Simulation Half Annual' :
                       plan.number === 6 ? 'Annual Premium' : 'Custom Plan'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {plan.number === 1 ? 'Free forever' :
                       plan.number === 2 ? 'Monthly billing' :
                       plan.number === 3 ? 'Monthly billing' :
                       plan.number === 4 ? 'Monthly billing' :
                       plan.number === 5 ? '6-month billing' :
                       plan.number === 6 ? 'Annual billing' : 'Custom billing'}
                    </p>
                  </div>
                  <div className="space-y-2 text-sm">
                    {/* Show only first 2 features by default */}
                    {plan.features.slice(0, 2).map((feature, index) => {
                      const featureName = feature?.group?.name || feature?.name || "Unknown Feature";
                      const limit = feature?.isUnlimited ? 'unlimited' : (feature?.requestLimit || 'unlimited');
                      const maxSKUs = feature?.maxSKUs ? `, SKUs: ${feature.maxSKUs}` : '';
                      const maxTryons = feature?.maxTryons ? `, Try-ons: ${feature.maxTryons}` : '';
                      const maxAnalysis = feature?.maxAnalysis ? `, Analysis: ${feature.maxAnalysis}` : '';
                      const maxSimulations = feature?.maxSimulations ? `, Simulations: ${feature.maxSimulations}` : '';
                      const maxLicenses = feature?.maxLicenses ? `, Licenses: ${feature.maxLicenses}` : '';
                      const maxRecommendations = feature?.maxRecommendations ? `, Recommendations: ${feature.maxRecommendations}` : '';
                      
                      return (
                        <div key={index} className="flex items-start gap-2">
                          <span className="text-green-500 mt-0.5">✓</span>
                          <div className="flex-1">
                            <p className="capitalize font-medium">{featureName}</p>
                            <p className="text-xs text-gray-500">
                              Limit: {limit}{maxSKUs}{maxTryons}{maxAnalysis}{maxSimulations}{maxLicenses}{maxRecommendations}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    
                    {/* Show remaining features if expanded */}
                    <div className={`overflow-hidden transition-all duration-300 ${expandedPlans.has(plan.id) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                      {expandedPlans.has(plan.id) && plan.features.slice(2).map((feature, index) => {
                        const featureName = feature?.group?.name || feature?.name || "Unknown Feature";
                        const limit = feature?.isUnlimited ? 'unlimited' : (feature?.requestLimit || 'unlimited');
                        const maxSKUs = feature?.maxSKUs ? `, SKUs: ${feature.maxSKUs}` : '';
                        const maxTryons = feature?.maxTryons ? `, Try-ons: ${feature.maxTryons}` : '';
                        const maxAnalysis = feature?.maxAnalysis ? `, Analysis: ${feature.maxAnalysis}` : '';
                        const maxSimulations = feature?.maxSimulations ? `, Simulations: ${feature.maxSimulations}` : '';
                        const maxLicenses = feature?.maxLicenses ? `, Licenses: ${feature.maxLicenses}` : '';
                        const maxRecommendations = feature?.maxRecommendations ? `, Recommendations: ${feature.maxRecommendations}` : '';
                        
                        return (
                          <div key={index + 2} className="flex items-start gap-2">
                            <span className="text-green-500 mt-0.5">✓</span>
                            <div className="flex-1">
                              <p className="capitalize font-medium">{featureName}</p>
                              <p className="text-xs text-gray-500">
                                Limit: {limit}{maxSKUs}{maxTryons}{maxAnalysis}{maxSimulations}{maxLicenses}{maxRecommendations}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Show "See Detail" button if there are more than 2 features */}
                    {plan.features.length > 2 && (
                      <button
                        onClick={() => togglePlanExpansion(plan.id)}
                        className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 hover:underline cursor-pointer mt-2 transition-colors"
                      >
                        {expandedPlans.has(plan.id) ? (
                          <>
                            <ChevronUp className="h-3 w-3" />
                            Hide Details
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3 w-3" />
                            See Details ({plan.features.length - 2} more)
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <div className="pt-3 border-t">
                    <p className="text-sm text-gray-600">
                      {plan.activeBrands} active brands
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Plan #{plan.number} • {plan.features.length} features • {plan.number === 1 ? 'Free' : `$${plan.price.toLocaleString()}`}
                    </p>

                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

    </div>
  )
}