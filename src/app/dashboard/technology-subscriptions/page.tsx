"use client";
import { useEffect, useState } from "react";
import { Crown, Zap, Check, X, RefreshCw, Plus, Minus, AlertTriangle, CreditCard, Info, BarChart3, Loader2, Trash2, Settings, Calendar, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/trpc/react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import type { billingInfo, BillingPlan, BillingUsage, UsagePlan } from "./type";
import DialogUpgradePlan from "@/components/dialog-upgarde-plan";
import PlanManagementModal from "@/components/PlanManagementModal";
import AddFeatureGroupModal from "@/components/AddFeatureGroupModal";
import AddOnSubscription from "@/components/AddOnSubscription";
import LimitManagement from "@/components/LimitManagement";
import { useActiveTeam } from "@/hooks/use-active-team";
import { useTeamDataRefresh } from "@/hooks/use-team-data-refresh";


export default function TechnologySubscriptionsPage() {
  const { data: session, status } = useSession();
  const { activeTeam } = useActiveTeam();
  useTeamDataRefresh();
  
  // Use team-based queries for subscription and services, but keep public plans for display
  const { data: service_plan, refetch, isLoading } = api.service_plan.getServicePlan.useQuery(); // Keep public plans for display
  const { data: getBillingUser, isLoading: isLoadingBillingUser, refetch: isRefreash } = api.subscription.getTeamSubscription.useQuery(
    { teamId: activeTeam?.id },
    { enabled: !!activeTeam?.id }
  );
  const { data: allFeatureGroups } = api.service.getTeamService.useQuery(
    { teamId: activeTeam?.id },
    { enabled: !!activeTeam?.id }
  );
  
  // Team-based queries (now using the main queries above)
  const teamSubscription = getBillingUser;
  const teamServicePlan = service_plan;
  const teamService = allFeatureGroups;
  const [isDialog, setIsDialog] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [selectedPlanForDetails, setSelectedPlanForDetails] = useState<any>(null);
  const [plans, setPlans] = useState<BillingPlan[]>([]);
  const [cc, setCC] = useState<billingInfo>({});
  const [usage, setUsage] = useState<UsagePlan[]>([]);
  const [BillingUsage, setBillingUsage] = useState<BillingUsage>({})
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [userFeatureGroups, setUserFeatureGroups] = useState<string[]>([]);



  const createSubscription = api.subscription.createSubscription.useMutation({
    onSuccess: (res) => {
      console.log("✅ Subscription success:", res);
      toast.success("Subscription created successfully! 🎉");
      refetch();
      isRefreash();
    },
    onError: (err) => {
      console.error("❌ Subscription failed:", err);
      
      // Handle specific error messages
      if (err.message.includes("sudah memiliki langganan aktif")) {
        toast.error("❌ Subscription Failed", {
          description: "You already have an active subscription. Please upgrade your existing plan or wait until it expires.",
        });
      } else if (err.message.includes("NOT_FOUND")) {
        toast.error("❌ Subscription Failed", {
          description: "The selected plan was not found. Please try again or select another plan.",
        });
      } else if (err.message.includes("BAD_REQUEST")) {
        toast.error("❌ Subscription Failed", {
          description: "The entered data is invalid. Please check the information you entered.",
        });
      } else {
        toast.error("❌ Subscription Failed", {
          description: err.message || "An error occurred while creating the subscription. Please try again.",
        });
      }
    },
  });

  const upgradePlan = api.subscription.upgradePlan.useMutation({
    onSuccess: (res) => {
      console.log("✅ Upgrade Subscription success:", res);
      toast.success("Plan upgraded successfully! 🎉");
      refetch()
      isRefreash()
    },
    onError: (err) => {
      console.error("❌ Upgrade Subscription failed:", err);
      
      // Handle specific error messages
      if (err.message.includes("Upgrade hanya bisa ke plan yang lebih tinggi")) {
        toast.error("❌ Upgrade Failed", {
          description: "You can only upgrade to a higher plan than your current plan. Please select a plan with a higher price.",
        });
      } else if (err.message.includes("belum memiliki langganan aktif")) {
        toast.error("❌ Upgrade Failed", {
          description: "You don't have an active subscription to upgrade. Please subscribe first.",
        });
      } else if (err.message.includes("NOT_FOUND")) {
        toast.error("❌ Upgrade Failed", {
          description: "The selected plan was not found. Please try again or select another plan.",
        });
      } else {
        toast.error("❌ Upgrade Failed", {
          description: err.message || "An error occurred while upgrading. Please try again.",
        });
      }
      
      refetch()
      isRefreash()
    },
  });

  const getPlan = async () => {
    const currentPlanNumber = getBillingUser?.plan ? getBillingUser.plan.number : 0;
    
    const transform: BillingPlan[] =
      (service_plan ?? []).map((value, key) => {
        const planNumber = value.number ?? 0;
        const isCurrentPlan = getBillingUser?.planId == value.id;
        const canUpgrade = getBillingUser?.planId && planNumber > currentPlanNumber;
        const isDowngrade = getBillingUser?.planId && planNumber < currentPlanNumber;
        
        return {
        planId: value.id,
        name: value.name ?? "",
        number: value.number ?? 0,
        price: String(value.price) ?? "0",
        period: "month",
          current: isCurrentPlan,
        popular: key == 2 ? true : false,
          // Upgrade logic flags
          canUpgrade: canUpgrade,
          isDowngrade: isDowngrade,
          // Include all plan details for modal
          packageType: value.packageType,
          duration: value.duration,
          durationType: value.durationType,
          maxAdmins: value.maxAdmins,
          maxSKUs: value.maxSKUs,
          maxTryons: value.maxTryons,
          maxAnalysis: value.maxAnalysis,
          maxSimulations: value.maxSimulations,
          maxLicenses: value.maxLicenses,
          maxRecommendations: value.maxRecommendations,
          languages: value.languages,
          isAddonEnabled: value.isAddonEnabled,
          addonPrice: value.addonPrice,
          cycleType: value.cycleType,
          resetFrequency: value.resetFrequency,
          requestLimit: value.requestLimit,
          custom: value.custom,
        features: value.planGroups.map((val, idx) => ({
          featureId: val.group.id,
          PlanFeatureId: val.id,
          key: val.group.key,
          name: val.group.name,
          isUnlimited: val.isUnlimited,
          included: true,
          limit: val.isUnlimited ? "unlimited" : (val.requestLimit ?? "0"),
        })),
        };
      }) ?? [];
    setPlans(transform);
  };

  const handleSubscribePlan = async (plan: any, type: "first" | "upgrade") => {
    if (!session?.user.id || !activeTeam?.id) return;

    try {
      const payload: any = {
        planId: plan.planId,
        price: Number(plan.price),
        periodInDays: 30,
        teamId: activeTeam.id, // Add teamId for team-based subscription
        features: plan.features.map((f: any) => ({
          key: f.key,
          limit: f.isUnlimited ? null : Number(f.limit),
        })),
      };

      if (type === "first") {
        console.log('==> first (team-based) ==>', plan);
        createSubscription.mutate(payload);
        CloseDialog()
      } else {
        console.log('==> upgrade (team-based) ==>', plan);
        upgradePlan.mutate(payload);
        CloseDialog()
      }
    } catch (error) {
      console.error("❌ Error in handleSubscribe:", error);
      toast.error("❌ An Error Occurred", {
        description: "An error occurred while processing the subscription. Please try again.",
      });
    }
  };

  const handleSubscribe = (plan: any) => {
    setSelectedPlan(plan);
    setCC({ username_cc: "", number_cc: "" });
    setIsDialog(true);
  }

  const CloseDialog = async () => {
    setIsDialog(false)
    setCC({ username_cc: "", number_cc: "" })
  }

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([refetch(), isRefreash()]);
      setLastUpdated(new Date());
      toast.success("Team data refreshed successfully!");
    } finally {
      setIsRefreshing(false);
    }
  };



  const getPlanUsage = async () => {
    const featureUsage: UsagePlan[] = (getBillingUser?.featureUsages ?? []).map((val, idx) => {
      const used = val.usageCount ?? 0;
      const limit = val.limit == null ? 'unlimited' : val.limit ?? 0;
      
      // Calculate percentage for progress bar
      let percentage = 0;
      if (limit !== 'unlimited' && typeof limit === 'number' && limit > 0) {
        percentage = Math.min(Math.round((used / limit) * 100), 100);
      }
      
      return {
        name: val.group.name ?? "",
        key: val.group.key ?? "", // 👈 Tambahkan key untuk featureGroupKey
        limit: limit,
        used: used,
        percentage: percentage,
      };
    }) ?? []
    setUsage(featureUsage)
    setBillingUsage({
      ...BillingUsage,
      namePlan: getBillingUser?.plan.name
    })
  }

  // Auto-refresh data when component mounts or data changes
  useEffect(() => {
    getPlan();
    getPlanUsage();
  }, [service_plan, getBillingUser]);


  // Initialize feature groups from user's current subscription
  useEffect(() => {
    if (getBillingUser?.featureUsages) {
      const userFeatureGroups = getBillingUser.featureUsages.map((usage: any) => usage.group.key);
      setUserFeatureGroups(userFeatureGroups);
    }
  }, [getBillingUser]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
      isRefreash();
      setLastUpdated(new Date());
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [refetch, isRefreash]);

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  // Show message when no active team
  if (!activeTeam?.id) {
    return (
      <div className="space-y-6 max-w-full overflow-x-hidden">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
              Technology Subscriptions
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Manage your AI technology subscriptions and usage limits
            </p>
          </div>
        </div>
        
        <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-yellow-600" />
              <div>
                <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
                  No Active Team Selected
                </h3>
                <p className="text-yellow-700 dark:text-yellow-300">
                  Please select a team from the top navigation to view technology subscriptions and usage.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full overflow-x-hidden">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
              Technology Subscriptions
            </h1>
            {activeTeam?.id && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                <Users className="h-3 w-3 mr-1" />
                Team: {activeTeam.name}
              </span>
            )}
          </div>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage your AI technology subscriptions and usage limits
            {activeTeam?.id && " for your team"}
          </p>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        {getBillingUser && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </Button>
            
            <PlanManagementModal
              currentFeatureGroups={userFeatureGroups}
              teamId={activeTeam?.id} // Pass active team ID
              onRefresh={() => {
                refetch()
                isRefreash()
              }}
              trigger={
                <Button variant="outline" size="sm" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Manage Plan
                </Button>
              }
            />
          </div>
        )}
      </div>


      {/* No Active Subscription Card */}
      {!getBillingUser && (
        <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-6 w-6 text-orange-600" />
              <div>
                <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200">
                  No Active Subscription for {activeTeam?.name}
                </h3>
                <p className="text-orange-700 dark:text-orange-300">
                  This team doesn't have an active subscription. Subscribe to a plan below to start using AI technology features.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Feature Usage Overview */}
      {usage.length > 0 && <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Feature Usage Overview
              <Badge variant="secondary" className="ml-2">
                {usage.length} features
              </Badge>
            </CardTitle>
            <AddFeatureGroupModal
              currentFeatureGroups={userFeatureGroups}
              teamId={activeTeam?.id} // Pass active team ID
              onAddFeatureGroup={async (featureGroupKey) => {
                try {
                  // Update local state
                  setUserFeatureGroups(prev => [...prev, featureGroupKey]);
                  
                  // Refresh data
                  await handleManualRefresh();
                  
                  const subscriptionType = activeTeam?.id ? 'team' : 'your';
                  toast.success(`Feature group added to ${subscriptionType} plan!`);
                } catch (error: any) {
                  toast.error(error.message || 'Failed to add feature group. Please try again.');
                }
              }}
              trigger={
                <Button size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Feature Group
                </Button>
              }
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {usage.map((item, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3 min-h-[200px]">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate flex-1">{item.name}</span>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <span className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {((item?.used ?? 0)).toLocaleString()}/{item.limit === 'unlimited' ? '∞' : ((item?.limit ?? 0)).toLocaleString()}
                    </span>
                    {/* Add-on Badge */}
                    {item.percentage > 80 && item.limit !== 'unlimited' && (
                      <Badge variant="destructive" className="text-xs">
                        Add-on
                      </Badge>
                    )}
                    {item.limit === 'unlimited' && (
                      <Badge variant="secondary" className="text-xs">
                        Unlimited
                      </Badge>
                    )}
                  </div>
                </div>
                <Progress 
                  value={item.percentage} 
                  className={`h-2 ${
                    item.percentage > 80 
                      ? 'bg-red-100 [&>div]:bg-red-500' 
                      : item.percentage > 60 
                        ? 'bg-yellow-100 [&>div]:bg-yellow-500' 
                        : 'bg-green-100 [&>div]:bg-green-500'
                  }`}
                />
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {item.limit === 'unlimited' ? 'Unlimited usage' : `${item.percentage}% used`}
                </p>
                
                {/* Action Buttons */}
                <div className="flex flex-col gap-2 pt-2">
                  <AddOnSubscription 
                    usage={item} 
                    teamId={activeTeam?.id} // Pass active team ID
                    onUpdate={handleManualRefresh}
                  />
                  <LimitManagement 
                    usage={item} 
                    onUpdate={handleManualRefresh}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>}

      {/* SKU and Resource Usage */}
      {getBillingUser && (
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Resource Usage & Limits
            </CardTitle>
            {/* Reset Information */}
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              {/* Plan Cycle Info */}
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4" />
                <span>
                  {getBillingUser.plan.cycleType === 'ONE_TIME' ? 'One-time Plan' :
                   getBillingUser.plan.cycleType === 'MONTHLY' ? 'Monthly Plan' :
                   getBillingUser.plan.cycleType === 'HALF_ANNUAL' ? '6-Month Plan' :
                   getBillingUser.plan.cycleType === 'ANNUAL' ? 'Annual Plan' : 'Custom Plan'}
                </span>
              </div>
              
              {/* Duration Info */}
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>
                  {getBillingUser.plan.duration === 14 ? '2 weeks' : 
                   getBillingUser.plan.duration === 30 ? '1 month' :
                   getBillingUser.plan.duration === 180 ? '6 months' :
                   getBillingUser.plan.duration === 365 ? '1 year' :
                   `${getBillingUser.plan.duration} days`}
                </span>
              </div>

              {/* Reset Information */}
              {getBillingUser.lastResetDate && (
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Last Reset: {new Date(getBillingUser.lastResetDate).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {/* SKU Usage */}
              {getBillingUser.plan.maxSKUs && (
                <div className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">SKU Integration</span>
                    <Badge variant="outline" className="text-xs">
                      {getBillingUser.currentSKUs || 0}/{getBillingUser.plan.maxSKUs}
                    </Badge>
                  </div>
                  <Progress 
                    value={getBillingUser.plan.maxSKUs > 0 ? Math.round(((getBillingUser.currentSKUs || 0) / getBillingUser.plan.maxSKUs) * 100) : 0} 
                    className="h-2"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {getBillingUser.plan.maxSKUs - (getBillingUser.currentSKUs || 0)} SKUs remaining
                  </p>
                </div>
              )}

              {/* Try-on Usage */}
              {getBillingUser.plan.maxTryons && (
                <div className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Virtual Try-ons</span>
                    <Badge variant="outline" className="text-xs">
                      {getBillingUser.currentTryons || 0}/{getBillingUser.plan.maxTryons.toLocaleString()}
                    </Badge>
                  </div>
                  <Progress 
                    value={getBillingUser.plan.maxTryons > 0 ? Math.round(((getBillingUser.currentTryons || 0) / getBillingUser.plan.maxTryons) * 100) : 0} 
                    className="h-2"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {getBillingUser.plan.maxTryons - (getBillingUser.currentTryons || 0)} try-ons remaining
                  </p>
                </div>
              )}

              {/* Analysis Usage */}
              {getBillingUser.plan.maxAnalysis && (
                <div className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Skin Analysis</span>
                    <Badge variant="outline" className="text-xs">
                      {getBillingUser.currentAnalysis || 0}/{getBillingUser.plan.maxAnalysis.toLocaleString()}
                    </Badge>
                  </div>
                  <Progress 
                    value={getBillingUser.plan.maxAnalysis > 0 ? Math.round(((getBillingUser.currentAnalysis || 0) / getBillingUser.plan.maxAnalysis) * 100) : 0} 
                    className="h-2"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {getBillingUser.plan.maxAnalysis - (getBillingUser.currentAnalysis || 0)} analyses remaining
                  </p>
                </div>
              )}

              {/* Simulation Usage */}
              {getBillingUser.plan.maxSimulations && (
                <div className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Skin Simulations</span>
                    <Badge variant="outline" className="text-xs">
                      {getBillingUser.currentSimulations || 0}/{getBillingUser.plan.maxSimulations.toLocaleString()}
                    </Badge>
                  </div>
                  <Progress 
                    value={getBillingUser.plan.maxSimulations > 0 ? Math.round(((getBillingUser.currentSimulations || 0) / getBillingUser.plan.maxSimulations) * 100) : 0} 
                    className="h-2"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {getBillingUser.plan.maxSimulations - (getBillingUser.currentSimulations || 0)} simulations remaining
                  </p>
                </div>
              )}

              {/* License Usage */}
              {getBillingUser.plan.maxLicenses && (
                <div className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Licenses</span>
                    <Badge variant="outline" className="text-xs">
                      {getBillingUser.currentLicenses || 0}/{getBillingUser.plan.maxLicenses}
                    </Badge>
                  </div>
                  <Progress 
                    value={getBillingUser.plan.maxLicenses > 0 ? Math.round(((getBillingUser.currentLicenses || 0) / getBillingUser.plan.maxLicenses) * 100) : 0} 
                    className="h-2"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {getBillingUser.plan.maxLicenses - (getBillingUser.currentLicenses || 0)} licenses remaining
                  </p>
                </div>
              )}

              {/* Admin Usage */}
              {getBillingUser.plan.maxAdmins && getBillingUser.plan.maxAdmins > 0 && (
                <div className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Admin Users</span>
                    <Badge variant="outline" className="text-xs">
                      {getBillingUser.currentAdmins || 0}/{getBillingUser.plan.maxAdmins === -1 ? '∞' : getBillingUser.plan.maxAdmins}
                    </Badge>
                  </div>
                  {getBillingUser.plan.maxAdmins !== -1 && (
                    <>
                      <Progress 
                        value={getBillingUser.plan.maxAdmins > 0 ? Math.round(((getBillingUser.currentAdmins || 0) / getBillingUser.plan.maxAdmins) * 100) : 0} 
                        className="h-2"
                      />
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {getBillingUser.plan.maxAdmins - (getBillingUser.currentAdmins || 0)} admin slots remaining
                      </p>
                    </>
                  )}
                  {getBillingUser.plan.maxAdmins === -1 && (
                    <p className="text-xs text-green-600 dark:text-green-400">
                      Unlimited admin users
                    </p>
                  )}
                </div>
              )}

              {/* Unique Users Usage */}
              {getBillingUser.currentUniqueUsers !== undefined && (
                <div className="p-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Unique Users</span>
                    <Badge variant="outline" className="text-xs">
                      {getBillingUser.currentUniqueUsers || 0}/{getBillingUser.plan.maxUniqueUsers || '∞'}
                    </Badge>
                  </div>
                  {getBillingUser.plan.maxUniqueUsers && getBillingUser.plan.maxUniqueUsers > 0 && (
                    <>
                      <Progress 
                        value={getBillingUser.plan.maxUniqueUsers > 0 ? Math.round(((getBillingUser.currentUniqueUsers || 0) / getBillingUser.plan.maxUniqueUsers) * 100) : 0} 
                        className="h-2"
                      />
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {getBillingUser.plan.maxUniqueUsers - (getBillingUser.currentUniqueUsers || 0)} unique users remaining
                      </p>
                    </>
                  )}
                  {(!getBillingUser.plan.maxUniqueUsers || getBillingUser.plan.maxUniqueUsers === 0) && (
                    <p className="text-xs text-green-600 dark:text-green-400">
                      Unlimited unique users
                    </p>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}



      {/* Billing Information and Usage Alerts - Only show when team has subscription */}
      {getBillingUser && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Billing Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoadingBillingUser ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin" />
                <span className="ml-2 text-sm">Loading billing information...</span>
              </div>
            ) : getBillingUser ? (
              <>
            <div className="flex items-center justify-between">
              <span className="text-sm">Current Plan</span>
                  <Badge variant="default" className="font-medium">{getBillingUser.plan.name}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Subscription Status</span>
                  <Badge variant={getBillingUser.status === 'ACTIVE' ? 'default' : 'secondary'}>
                    {getBillingUser.status}
                  </Badge>
                </div>
                {getBillingUser.isTrial && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Trial Status</span>
                    <Badge variant="outline" className="text-orange-600 border-orange-200">
                      {getBillingUser.trialEndDate && new Date(getBillingUser.trialEndDate) > new Date() ? 'Active Trial' : 'Trial Expired'}
                    </Badge>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm">Plan Price</span>
                  <span className="font-semibold text-green-600">${getBillingUser.plan.price}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Plan Type</span>
                  <span className="text-sm">
                    {getBillingUser.plan.cycleType === 'ONE_TIME' ? 'One-time Plan' :
                     getBillingUser.plan.cycleType === 'MONTHLY' ? 'Monthly Plan' :
                     getBillingUser.plan.cycleType === 'HALF_ANNUAL' ? '6-Month Plan' :
                     getBillingUser.plan.cycleType === 'ANNUAL' ? 'Annual Plan' : 'Custom Plan'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Duration</span>
                  <span className="text-sm">
                    {getBillingUser.plan.duration === 14 ? '2 weeks' :
                     getBillingUser.plan.duration === 30 ? '1 month' :
                     getBillingUser.plan.duration === 180 ? '6 months' :
                     getBillingUser.plan.duration === 365 ? '1 year' :
                     `${getBillingUser.plan.duration} days`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Subscription Start</span>
                  <span className="text-sm">{new Date(getBillingUser.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Subscription End</span>
                  <span className="text-sm">{new Date(getBillingUser.endDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Days Remaining</span>
                  <span className={`text-sm font-medium ${getBillingUser.endDate < new Date() ? 'text-red-600' : 
                    new Date(getBillingUser.endDate).getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000 ? 'text-orange-600' : 'text-green-600'}`}>
                    {Math.ceil((new Date(getBillingUser.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                  </span>
                </div>
                {getBillingUser.billing && getBillingUser.billing.length > 0 && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Last Payment</span>
                      <span className="text-sm">{new Date(getBillingUser.billing[0].paidAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Payment Method</span>
                      <span className="text-sm capitalize">{getBillingUser.billing[0].method}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Payment Status</span>
                      <Badge variant={getBillingUser.billing[0].status === 'PAID' ? 'default' : 'secondary'}>
                        {getBillingUser.billing[0].status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Amount Paid</span>
                      <span className="font-semibold text-green-600">${getBillingUser.billing[0].amountPaid}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Payments</span>
                      <span className="text-sm font-medium">{getBillingUser.billing.length} payments</span>
                    </div>
                  </>
                )}
                {getBillingUser.nextResetDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Next Reset Date</span>
                    <span className="text-sm">{new Date(getBillingUser.nextResetDate).toLocaleDateString()}</span>
                  </div>
                )}
                <div className="pt-2 border-t">
                  <Button variant="outline" className="w-full bg-transparent">
                    <CreditCard className="h-4 w-4 mr-2" />
                    View Billing History
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Current Plan</span>
                  <Badge variant="secondary">No Active Plan</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Monthly Cost</span>
                  <span className="font-semibold">$0.00</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Next Billing Date</span>
                  <span className="text-sm">-</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Payment Method</span>
                  <span className="text-sm">-</span>
            </div>
                <div className="pt-2 border-t">
            <Button variant="outline" className="w-full bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Subscribe to a Plan
            </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Usage Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {getBillingUser ? (
              <>
            {usage.some(item => item.percentage > 80) ? (
              usage.filter(item => item.percentage > 80).map((item, index) => (
                <div key={index} className="rounded-lg border border-yellow-200 bg-yellow-50 p-3 dark:border-yellow-800 dark:bg-yellow-900/20">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    {item.name} Usage High
                  </p>
                      </div>
                  <p className="mt-1 text-xs text-yellow-600 dark:text-yellow-300">
                        You've used {item.percentage.toFixed(1)}% of your monthly limit ({item.used.toLocaleString()}/{item.limit === 'unlimited' ? '∞' : item.limit.toLocaleString()})
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-lg border border-green-200 bg-green-50 p-3 dark:border-green-800 dark:bg-green-900/20">
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-600" />
                <p className="text-sm font-medium text-green-800 dark:text-green-200">
                  All Usage Within Limits
                </p>
                    </div>
                <p className="mt-1 text-xs text-green-600 dark:text-green-300">
                  Your current usage is within normal ranges
                </p>
              </div>
            )}

            <div className="space-y-2">
              <h4 className="text-sm font-medium">Alert Settings</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">80% usage warning</span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">95% usage warning</span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Limit exceeded alert</span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
            </div>
              </>
            ) : (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800/20">
                <div className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-gray-600" />
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    No Active Subscription
                  </p>
                </div>
                <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                  Subscribe to a plan to start monitoring usage alerts
                </p>
              </div>
            )}
          </CardContent>
        </Card>
        </div>
      )}

      <DialogUpgradePlan
        isOpen={isDialog}
        onOpenChange={setIsDialog}
        onCancel={CloseDialog}
        dataDialog={cc}
        setCC={setCC}
        onCreate={async () => {
          if (!selectedPlan) return;
          const fullPlanData = {
            ...selectedPlan,
            ...cc,
          };
          if (!getBillingUser?.planId) {
            await handleSubscribePlan(fullPlanData, "first");
          } else {
            await handleSubscribePlan(fullPlanData, "upgrade");
          }
        }}
      />

      {/* Subscription Plans */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {isLoading ? (
          [...Array(3)].map((_, i) => (
            <div
              key={i}
              className="relative animate-pulse space-y-4 rounded-lg border bg-white p-6 shadow ring-1 ring-gray-200 dark:bg-gray-950 dark:ring-gray-800"
            >
              {/* Header */}
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded-full bg-gray-300 dark:bg-gray-700" />
                <div className="h-5 w-1/2 rounded bg-gray-300 dark:bg-gray-700" />
              </div>
              <div className="flex items-baseline gap-2">
                <div className="h-8 w-1/4 rounded bg-gray-300 dark:bg-gray-700" />
                <div className="h-4 w-10 rounded bg-gray-200 dark:bg-gray-600" />
              </div>

              {/* Features */}
              <div className="space-y-3">
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <div className="mt-1 h-4 w-4 rounded-full bg-gray-300 dark:bg-gray-700" />
                    <div className="flex-1 space-y-1">
                      <div className="h-4 w-3/4 rounded bg-gray-300 dark:bg-gray-700" />
                      <div className="h-3 w-1/2 rounded bg-gray-200 dark:bg-gray-600" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="h-10 w-full rounded-md bg-gray-300 dark:bg-gray-700" />
            </div>
          ))
        ) : (
          <>
            {plans.sort((a, b) => (a.number - b.number)).map((plan, index) => (
              <Card
                key={index}
                  className={`relative transition-all flex flex-col ${
                    plan.current ? "ring-2 ring-blue-500" : 
                    plan.isDowngrade ? "opacity-60 cursor-not-allowed" :
                    "hover:shadow-lg hover:ring-2 hover:ring-blue-500"
                  }`}
                >

                {plan.current && (
                  <div className="absolute -top-3 right-4">
                    <Badge className="bg-green-600 text-white">
                      Current Plan
                    </Badge>
                  </div>
                )}
                {plan.isDowngrade && !plan.current && (
                  <div className="absolute -top-3 right-4">
                    <Badge className="bg-red-600 text-white">
                      Downgrade Not Allowed
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center gap-2">
                    <Crown className="h-5 w-5" />
                    {plan.name}
                  </CardTitle>
                  <div className="text-3xl font-bold">${plan.price}</div>
                  <p className="text-gray-600 dark:text-gray-400">
                    {plan.duration === 14 ? 'for 2 weeks' : 
                     plan.duration === 30 ? 'per month' :
                     plan.duration === 180 ? 'for 6 months' :
                     plan.duration === 365 ? 'per year' :
                     `per ${plan.duration ?? 30} days`}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        {feature.included ? (
                          <Check className="h-4 w-4 text-green-600" />
                        ) : (
                          <X className="h-4 w-4 text-gray-400" />
                        )}
                        <span className="text-sm">{feature.name}</span>
                          {feature.limit && (
                          <Badge variant="outline" className="text-xs">
                              {feature.limit}
                          </Badge>
                        )}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <div className="p-6 pt-0 space-y-3">
                  <Button 
                    variant="outline"
                    className="w-full cursor-pointer" 
                    onClick={() => setSelectedPlanForDetails(plan)}
                  >
                    View Details
                  </Button>
                  <Button
                    className="w-full cursor-pointer"
                    variant={plan.current ? "outline" : "default"}
                    disabled={plan.current || plan.isDowngrade}
                    onClick={() => handleSubscribe(plan)}
                  >
                    {plan.current ? "Current Plan" : 
                     plan.isDowngrade ? "Downgrade Not Allowed" : 
                     "Upgrade to This Plan"}
                  </Button>
                  
                  {/* Info text for downgrade plans */}
                  {plan.isDowngrade && !plan.current && (
                    <p className="text-xs text-red-600 text-center mt-2">
                      ⚠️ Downgrading is not allowed. You can only upgrade to higher tier plans.
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </>
        )}

        {/* Plan Details Modal */}
        <Dialog open={!!selectedPlanForDetails} onOpenChange={() => setSelectedPlanForDetails(null)}>
          <DialogContent className="sm:max-w-4xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-blue-600" />
                {selectedPlanForDetails?.name} - Plan Details
              </DialogTitle>
            </DialogHeader>
            
            {selectedPlanForDetails && (
              <div className="space-y-6 overflow-y-auto max-h-[calc(90vh-120px)] pr-2">
                {/* Plan Overview */}
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">${selectedPlanForDetails.price}</div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {selectedPlanForDetails.duration === 14 ? 'for 2 weeks' : 
                       selectedPlanForDetails.duration === 30 ? 'per month' :
                       selectedPlanForDetails.duration === 180 ? 'for 6 months' :
                       selectedPlanForDetails.duration === 365 ? 'per year' :
                       `per ${selectedPlanForDetails.duration ?? 30} days`}
                    </p>

                  </div>
                </div>

                {/* Plan Features */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Plan Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedPlanForDetails.features.map((feature: any, idx: number) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <div className="flex-1">
                          <div className="font-medium">{feature.name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {feature.isUnlimited ? "Unlimited" : `${feature.limit} requests`}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Plan Specifications */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Plan Specifications</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Package Type</div>
                      <div className="font-medium">
                        {(selectedPlanForDetails.packageType || 'Standard')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Duration</div>
                      <div className="font-medium">
                        {selectedPlanForDetails.duration === 14 ? '2 weeks' : 
                         selectedPlanForDetails.duration === 30 ? '1 month' :
                         selectedPlanForDetails.duration === 180 ? '6 months' :
                         selectedPlanForDetails.duration === 365 ? '1 year' :
                         `${selectedPlanForDetails.duration || 30} days`}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Duration Type</div>
                      <div className="font-medium">
                        {(selectedPlanForDetails.durationType || 'DAYS')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Cycle Type</div>
                      <div className="font-medium">
                        {(selectedPlanForDetails.cycleType || 'ONE_TIME')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Reset Frequency</div>
                      <div className="font-medium">
                        {(selectedPlanForDetails.resetFrequency || 'NEVER')
                          .split('_')
                          .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                          .join(' ')}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Max Admins</div>
                      <div className="font-medium">
                        {selectedPlanForDetails.maxAdmins === -1 ? 'Unlimited' : selectedPlanForDetails.maxAdmins || 1}
                      </div>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Languages</div>
                      <div className="font-medium">
                        {selectedPlanForDetails.languages?.join(', ') || 'English'}
                      </div>
                    </div>
                    {selectedPlanForDetails.maxSKUs && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max SKUs</div>
                        <div className="font-medium">{selectedPlanForDetails.maxSKUs}</div>
                      </div>
                    )}
                    {selectedPlanForDetails.maxTryons && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Try-ons</div>
                        <div className="font-medium">{selectedPlanForDetails.maxTryons.toLocaleString()}</div>
                      </div>
                    )}
                    {selectedPlanForDetails.maxAnalysis && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Analysis</div>
                        <div className="font-medium">{selectedPlanForDetails.maxAnalysis.toLocaleString()}</div>
                      </div>
                    )}
                    {selectedPlanForDetails.maxSimulations && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Simulations</div>
                        <div className="font-medium">{selectedPlanForDetails.maxSimulations.toLocaleString()}</div>
                      </div>
                    )}
                    {selectedPlanForDetails.maxLicenses && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Licenses</div>
                        <div className="font-medium">{selectedPlanForDetails.maxLicenses}</div>
                      </div>
                    )}
                    {selectedPlanForDetails.maxRecommendations && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Max Recommendations</div>
                        <div className="font-medium">{selectedPlanForDetails.maxRecommendations} per concern</div>
                      </div>
                    )}
                    {selectedPlanForDetails.requestLimit && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                        <div className="text-sm text-gray-500">Request Limit</div>
                        <div className="font-medium">{selectedPlanForDetails.requestLimit.toLocaleString()}</div>
                      </div>
                    )}
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div className="text-sm text-gray-500">Custom Plan</div>
                      <div className="font-medium">{selectedPlanForDetails.custom ? 'Yes' : 'No'}</div>
                    </div>
                  </div>
                </div>

                {/* Add-ons Info */}
                {selectedPlanForDetails.isAddonEnabled && selectedPlanForDetails.features.some((f: any) => !f.isUnlimited) && (
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2 text-green-800 dark:text-green-200">
                      Add-ons Available
                    </h3>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      This plan supports add-ons at ${selectedPlanForDetails.addonPrice || 100} per feature.
                      You can purchase additional features as needed.
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedPlanForDetails(null)}
                    className="w-full"
                  >
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
