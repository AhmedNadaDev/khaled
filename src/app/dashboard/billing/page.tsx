"use client"
import { useEffect, useState } from "react"
import type { LucideIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Download, TrendingUp, AlertCircle, Check, Zap, Crown, Building } from "lucide-react"
import { api } from "@/trpc/react"
import { redirect } from "next/navigation";
import { useActiveTeam } from "@/hooks/use-active-team";
import { useTeamDataRefresh } from "@/hooks/use-team-data-refresh";

interface BillingUsage {
  name?: string,
  price?: number,
  cycle?: string,
  features?: string[],
  usage?: any
}

interface BillingPlan {
  id?: string
  planId?: string;
  name: string;
  icon?: LucideIcon
  number?: number;
  monthlyPrice?: number;
  yearlyPrice?: number;
  price?: string;
  period?: string;
  current?: boolean;
  popular?: boolean;
  features: any[];
}

interface Inv {
  id: string
  date: string
  amount: number
  status: string
  description: string
}

export default function Billing() {
  const { activeTeam } = useActiveTeam(); // Get active team from context
  useTeamDataRefresh(); // Setup team data refresh

  const { data: service_plan, refetch, isLoading } = api.service_plan.getServicePlan.useQuery();

  // Use team-based subscription query if activeTeam is available, otherwise fallback to user-based
  const { data: getBillingUser, isLoading: isLoadingBillingUser, refetch: isRefreash } = api.subscription.getMySubscription.useQuery();
  const { data: getTeamBillingUser, isLoading: isLoadingTeamBillingUser, refetch: isRefreashTeam } = api.subscription.getTeamSubscription.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!activeTeam?.id,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        console.log("Team subscription error:", error.message);
      }
    }
  );

  // Use team-based invoices query if activeTeam is available, otherwise fallback to user-based
  const { data: dataInvoices, isLoading: isLoadinngInv } = api.invoice.getInvoices.useQuery();
  const { data: dataTeamInvoices, isLoading: isLoadinngTeamInv } = api.invoice.getTeamInvoices.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!activeTeam?.id,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        console.log("Team invoices error:", error.message);
      }
    }
  );

  // Use team data if available, otherwise use user data
  const finalBillingUser = activeTeam?.id ? getTeamBillingUser : getBillingUser;
  const finalInvoices = activeTeam?.id ? dataTeamInvoices : dataInvoices;
  const finalBillingLoading = activeTeam?.id ? isLoadingTeamBillingUser : isLoadingBillingUser;
  const finalInvoicesLoading = activeTeam?.id ? isLoadinngTeamInv : isLoadinngInv;

  const [BillingUsage, setBillingUsage] = useState<BillingUsage>({})
  const [plans, setPlans] = useState<BillingPlan[]>([]);
  const [invoices, setInvoice] = useState<Inv[]>([])
  const [billingCycle, setBillingCycle] = useState("monthly")

  const getPlanUsage = async () => {
    // Calculate total usage and limits from featureUsages
    let totalApiCalls = 0;
    let totalLimit = 0;
    let hasUnlimited = false;

    if (finalBillingUser?.featureUsages) {
      finalBillingUser.featureUsages.forEach((usage) => {
        totalApiCalls += usage.usageCount ?? 0;

        if (usage.limit === null) {
          hasUnlimited = true;
        } else {
          totalLimit += usage.limit ?? 0;
        }
      });
    }

    setBillingUsage({
      ...BillingUsage,
      name: finalBillingUser?.plan.name ?? 'Free',
      price: finalBillingUser?.plan.price ?? 0,
      cycle: "month",
      features: finalBillingUser?.featureUsages.map((val) => val.group.name),
      usage: {
        apiCalls: totalApiCalls,
        limit: hasUnlimited ? null : totalLimit,
        hasUnlimited: hasUnlimited,
      },
    })
  };

  console.log('==>', finalBillingUser)

  const getPlan = async () => {
    const transform: BillingPlan[] =
      (service_plan ?? []).map((value, key) => ({
        id: key == 0 ? "starter" : key == 1 ? "professional" : key == 2 ? "enterprise" : "starter",
        planId: value.id,
        name: value.name ?? "",
        icon: key == 0 ? Zap : key == 1 ? Crown : key == 2 ? Building : Zap,
        number: value.number ?? 0,
        price: String(value.price) ?? "0",
        monthlyPrice: value.price ?? 0,
        yearlyPrice: (value.price ?? 0) * 2,
        period: "month",
        current: finalBillingUser?.planId == value.id ? true : false,
        popular: key == 2 ? true : false,
        features: value.planGroups.map((val, idx) => val.group.name),
      })) ?? [];
    setPlans(transform);
  };

  const getInvoice = async () => {
    const getInv: Inv[] =
      (finalInvoices ?? []).map((val, key) => ({
        id: val.id,
        date: val.date ?? '',
        amount: val.amount ?? 0,
        status: val.status,
        description: val.description,
      })) ?? [];
    setInvoice(getInv)
  }

  // Function to handle invoice download
  const handleDownloadInvoice = async (invoice: Inv) => {
    try {
      // Create invoice content
      const invoiceContent = `
INVOICE

Invoice ID: ${invoice.id}
Date: ${invoice.date}
Status: ${invoice.status.toUpperCase()}
Description: ${invoice.description}

Amount: $${invoice.amount.toFixed(2)}

---
TechnoGate Brand Management
Generated on: ${new Date().toLocaleDateString()}
      `.trim();

      // Create blob and download
      const blob = new Blob([invoiceContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${invoice.id}-${invoice.date}.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading invoice:', error);
      alert('Failed to download invoice. Please try again.');
    }
  }

  // Function to format date
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  }

  // Function to get status color
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'unpaid':
        return 'destructive';
      default:
        return 'outline';
    }
  }

  useEffect(() => {
    getPlanUsage();
    getPlan();
    getInvoice();
  }, [service_plan, finalBillingUser, finalInvoices]);

  // Generate real usage data from featureUsages
  const getRealUsageData = () => {
    if (!finalBillingUser?.featureUsages) return [];

    // Get current month usage
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    // For now, we'll show current month data
    // In the future, this could be expanded to show historical data
    const totalCalls = finalBillingUser.featureUsages.reduce((sum, usage) => sum + (usage.usageCount ?? 0), 0);

    return [
      { month: "Current Month", calls: totalCalls, isCurrent: true }
    ];
  };

  const getUsageBreakdown = () => {
    if (!finalBillingUser?.featureUsages) return [];

    return finalBillingUser.featureUsages.map((usage) => ({
      name: usage.group.name,
      calls: usage.usageCount ?? 0,
      limit: usage.limit,
      isUnlimited: usage.limit === null
    }));
  };

  const getPrice = (plan: any) => {
    return billingCycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice
  }

  const getSavings = (plan: any) => {
    const yearlyTotal = plan.monthlyPrice * 12
    const savings = yearlyTotal - plan.yearlyPrice
    return Math.round((savings / yearlyTotal) * 100)
  }

  // Loading state for team data
  if (finalBillingLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Billing & Usage</h1>
          <p className="text-muted-foreground mt-2">
            {activeTeam?.id ? `Loading billing data for ${activeTeam.name}...` : "Loading billing data..."}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="h-64 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  // No subscription state
  if (!finalBillingUser) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Billing & Usage</h1>
          <p className="text-muted-foreground mt-2">
            {activeTeam?.id ? `No active subscription for ${activeTeam.name}` : "No active subscription found"}
          </p>
        </div>
        <div className="w-full bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {activeTeam?.id ? `No Active Subscription for ${activeTeam.name}` : "No Active Subscription"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-6">
              {activeTeam?.id
                ? `The team "${activeTeam.name}" doesn't have an active subscription. Subscribe to a plan to access billing features.`
                : "Subscribe to a plan to access billing features and view usage statistics."
              }
            </p>
            <Button
              onClick={() => window.location.href = '/payment'}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Subscribe Now
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Billing & Usage</h1>
        <p className="text-muted-foreground mt-2">
          Manage your subscription and view usage statistics
          {activeTeam?.id && (
            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              Team: {activeTeam.name}
            </span>
          )}
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" className="cursor-pointer">Overview</TabsTrigger>
          <TabsTrigger value="usage" className="cursor-pointer">Usage</TabsTrigger>
          <TabsTrigger value="invoices" className="cursor-pointer">Invoices</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Crown className="h-5 w-5" />
                  <span>Current Plan</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold">{BillingUsage.name}</h3>
                  <p className="text-muted-foreground">
                    ${BillingUsage.price}/{BillingUsage.cycle}
                  </p>
                </div>

                <div className="space-y-2">
                  {(BillingUsage.features ?? []).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1 bg-transparent"
                    onClick={() => redirect('/dashboard/technology-subscriptions')}
                  >
                    Change Plan
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Usage This Month</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>API Calls</span>
                    <span>
                      {BillingUsage?.usage?.apiCalls.toLocaleString()} / {BillingUsage?.usage?.hasUnlimited ? 'Unlimited' : (BillingUsage?.usage?.limit?.toLocaleString() ?? '0')}
                    </span>
                  </div>
                  {BillingUsage?.usage?.hasUnlimited ? (
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  ) : (
                    <Progress value={BillingUsage?.usage?.limit ? (BillingUsage?.usage?.apiCalls / BillingUsage?.usage?.limit) * 100 : 0} />
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold">{BillingUsage?.usage?.apiCalls.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Used</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {BillingUsage?.usage?.hasUnlimited ? '∞' : (BillingUsage?.usage?.limit ? (BillingUsage?.usage?.limit - BillingUsage?.usage?.apiCalls)?.toLocaleString() : '0')}
                    </p>
                    <p className="text-sm text-muted-foreground">Remaining</p>
                  </div>
                </div>

                {BillingUsage?.usage?.hasUnlimited ? (
                  <div className="flex items-center space-x-2 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                    <Check className="h-4 w-4 text-green-500" />
                    <p className="text-sm text-green-700 dark:text-green-300">You have unlimited API calls</p>
                  </div>
                ) : BillingUsage?.usage?.limit ? (
                  <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                    (BillingUsage?.usage?.apiCalls / BillingUsage?.usage?.limit) >= 0.8
                      ? 'bg-red-50 dark:bg-red-950'
                      : (BillingUsage?.usage?.apiCalls / BillingUsage?.usage?.limit) >= 0.6
                        ? 'bg-orange-50 dark:bg-orange-950'
                        : 'bg-green-50 dark:bg-green-950'
                  }`}>
                    {(() => {
                      const percentage = Math.round((BillingUsage?.usage?.apiCalls / BillingUsage?.usage?.limit) * 100);
                      if (percentage >= 80) {
                        return (
                          <>
                            <AlertCircle className="h-4 w-4 text-red-500" />
                            <p className="text-sm text-red-700 dark:text-red-300">You've used {percentage}% of your monthly quota</p>
                          </>
                        );
                      } else if (percentage >= 60) {
                        return (
                          <>
                            <AlertCircle className="h-4 w-4 text-orange-500" />
                            <p className="text-sm text-orange-700 dark:text-orange-300">You've used {percentage}% of your monthly quota</p>
                          </>
                        );
                      } else {
                        return (
                          <>
                            <Check className="h-4 w-4 text-green-500" />
                            <p className="text-sm text-green-700 dark:text-green-300">You've used {percentage}% of your monthly quota</p>
                          </>
                        );
                      }
                    })()}
                  </div>
                ) : null}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Payment Method</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">VISA</span>
                  </div>
                  <div>
                    <p className="font-medium">•••• •••• •••• 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/25</p>
                  </div>
                </div>
                <Button variant="outline">Update</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plans" className="space-y-6">
          <div className="flex items-center justify-center space-x-4">
            <Label htmlFor="billing-toggle">Monthly</Label>
            <Switch
              id="billing-toggle"
              checked={billingCycle === "yearly"}
              onCheckedChange={(checked) => setBillingCycle(checked ? "yearly" : "monthly")}
            />
            <Label htmlFor="billing-toggle">
              Yearly{" "}
              <Badge variant="secondary" className="ml-1">
                Save up to 20%
              </Badge>
            </Label>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => {
              const IconComponent = plan.icon
              return (
                <Card key={plan.id} className={`relative ${plan.popular ? "ring-2 ring-primary" : ""}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2">Most Popular</Badge>
                  )}
                  <CardHeader className="text-center">
                    <IconComponent className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <CardTitle>{plan.name}</CardTitle>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold">
                        ${getPrice(plan)}
                        <span className="text-lg font-normal text-muted-foreground">
                          /{billingCycle === "yearly" ? "year" : "month"}
                        </span>
                      </p>
                      {billingCycle === "yearly" && <p className="text-sm text-green-600">Save {getSavings(plan)}%</p>}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Check className="h-4 w-4 text-green-500" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      className="w-full cursor-pointer"
                      variant={plan.current ? "secondary" : "default"}
                      disabled={plan.current}
                      onClick={() => redirect('/dashboard/technology-subscriptions')}
                    >
                      {plan.current ? "Current Plan" : "Upgrade"}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="usage" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>API Usage Trend</CardTitle>
                <CardDescription>Monthly API call usage over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getRealUsageData().map((data, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{data.month}</span>
                      <div className="flex items-center space-x-2 flex-1 ml-4">
                        {data.isCurrent ? (
                          <Progress
                            value={BillingUsage?.usage?.hasUnlimited ? 100 : (BillingUsage?.usage?.limit ? (data.calls / BillingUsage.usage.limit) * 100 : 0)}
                            className="flex-1"
                          />
                        ) : (
                          <Progress value={(data.calls / 10000) * 100} className="flex-1" />
                        )}
                        <span className="text-sm text-muted-foreground w-16 text-end">
                          {data.calls.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                  {getRealUsageData().length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No usage data available</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Usage Breakdown</CardTitle>
                <CardDescription>Current month usage by feature</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getUsageBreakdown().map((usage, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">{usage.name}</span>
                        {usage.isUnlimited && (
                          <Badge variant="secondary" className="text-xs">Unlimited</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">{usage.calls.toLocaleString()} calls</span>
                        {!usage.isUnlimited && usage.limit && (
                          <span className="text-xs text-muted-foreground">
                            / {usage.limit.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  {getUsageBreakdown().length > 0 && (
                    <>
                      <Separator />
                      <div className="flex justify-between items-center font-medium">
                        <span>Total</span>
                        <span>{getUsageBreakdown().reduce((sum, usage) => sum + usage.calls, 0).toLocaleString()} calls</span>
                      </div>
                    </>
                  )}
                  {getUsageBreakdown().length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <p>No feature usage data available</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice History</CardTitle>
              <CardDescription>View and download your past invoices</CardDescription>
            </CardHeader>
            <CardContent>
              {finalInvoicesLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="text-muted-foreground mt-2">Loading invoices...</p>
                </div>
              ) : invoices.length > 0 ? (
                <div className="space-y-4">
                  {invoices.map((invoice, key) => (
                    <div key={key} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <span className="text-primary font-bold text-lg">
                            {invoice.id.split('-')[0]}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-lg">{invoice.id}</p>
                          <p className="text-sm text-muted-foreground max-w-md">{invoice.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Generated on {formatDate(invoice.date)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-end">
                          <p className="text-2xl font-bold text-primary">
                            ${invoice.amount.toFixed(2)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(invoice.date)}
                          </p>
                        </div>
                        <Badge variant={getStatusColor(invoice.status)} className="capitalize">
                          {invoice.status}
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadInvoice(invoice)}
                          className="hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">No invoices yet</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    You haven't generated any invoices yet. Invoices will appear here after your first payment.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => window.location.href = '/dashboard/technology-subscriptions'}
                  >
                    View Plans
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
