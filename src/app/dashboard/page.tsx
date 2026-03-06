'use client'
import { useEffect, useState } from "react";
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, ShoppingCart, CheckCircle, TrendingUp } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { api } from "@/trpc/react";
import { useSession } from "next-auth/react";

import { DashboardCharts } from "@/components/dashboard-charts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Users, BarChart3, AlertTriangle, Info } from "lucide-react";
import { useActiveTeam } from "@/hooks/use-active-team";
import { useTeamDataRefresh } from "@/hooks/use-team-data-refresh";
import dynamic from "next/dynamic";
import { logger } from "@/lib/logger";

export default function DashboardPage() {
  const { data: session } = useSession();
  const { activeTeam } = useActiveTeam(); // Get active team from context
  useTeamDataRefresh(); // Setup team data refresh
  const userQuery = api.auth.getMyProfile.useQuery(undefined, { enabled: !!session?.user });

  // Check subscription first before running other queries
  const { data: subscriptionData, isLoading: subscriptionLoading } = api.subscription.getMySubscription.useQuery(
    undefined,
    {
      enabled: !!session?.user,
      retry: false, // Don't retry if subscription not found
      staleTime: 5 * 60 * 1000, // Data considered fresh for 5 minutes
      cacheTime: 10 * 60 * 1000, // Cache for 10 minutes
      refetchOnWindowFocus: false, // Don't refetch when window gains focus
      refetchOnMount: false, // Don't refetch when component mounts again
      onError: (error) => {
        // Silently handle subscription not found
      }
    }
  );

  // Only run dashboard queries if user has active subscription
  const hasActiveSubscription = !!subscriptionData;

  // Use team-based queries if activeTeam is available, otherwise fallback to user-based
  const { data: teamDashboardStats, isLoading: teamStatsLoading, error: teamStatsError } = api.dashboard.getTeamDashboardStats.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      staleTime: 2 * 60 * 1000, // Data considered fresh for 2 minutes
      cacheTime: 5 * 60 * 1000, // Cache for 5 minutes
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        logger.warn("Team dashboard stats error", { error: error.message, teamId: activeTeam?.id }, "Dashboard");
      }
    }
  );

  const { data: teamChartData, isLoading: teamChartLoading, error: teamChartError } = api.dashboard.getTeamChartData.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: !!session?.user && hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      staleTime: 2 * 60 * 1000, // Data considered fresh for 2 minutes
      cacheTime: 5 * 60 * 1000, // Cache for 5 minutes
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        logger.warn("Team chart data error", { error: error.message, teamId: activeTeam?.id }, "Dashboard");
      }
    }
  );

  // Fallback to user-based queries if no active team
  const { data: userDashboardStats, isLoading: userStatsLoading, error: userStatsError } = api.dashboard.getMyDashboardStats.useQuery(
    undefined,
    {
      enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id,
      retry: false,
      staleTime: 2 * 60 * 1000, // Data considered fresh for 2 minutes
      cacheTime: 5 * 60 * 1000, // Cache for 5 minutes
      refetchOnWindowFocus: false,
      refetchOnMount: false
    }
  );

  const { data: userChartData, isLoading: userChartLoading, error: userChartError } = api.dashboard.getChartData.useQuery(
    undefined,
    {
      enabled: !!session?.user && hasActiveSubscription && !activeTeam?.id,
      retry: false,
      staleTime: 2 * 60 * 1000, // Data considered fresh for 2 minutes
      cacheTime: 5 * 60 * 1000, // Cache for 5 minutes
      refetchOnWindowFocus: false,
      refetchOnMount: false
    }
  );

  // Use team data if available, otherwise use user data
  const dashboardStats = activeTeam?.id ? teamDashboardStats : userDashboardStats;
  const chartData = activeTeam?.id ? teamChartData : userChartData;
  const statsLoading = activeTeam?.id ? teamStatsLoading : userStatsLoading;
  const chartLoading = activeTeam?.id ? teamChartLoading : userChartLoading;
  const statsError = activeTeam?.id ? teamStatsError : userStatsError;

  const [showSetPassword, setShowSetPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const updatePassword = api.auth.updatePassword?.useMutation?.();

  useEffect(() => {
    if (userQuery.data && userQuery.data.hasPassword === false) {
      setShowSetPassword(true);
    }
  }, [userQuery.data]);

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!password || !confirmPassword) {
      setErrorMsg("Password dan konfirmasi password wajib diisi.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password minimal 6 karakter.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Password dan konfirmasi password tidak sama.");
      return;
    }
    setLoading(true);
    try {
      await updatePassword.mutateAsync({ password });
      setSuccessMsg("Password berhasil diatur!");
      setShowSetPassword(false);
    } catch (err: any) {
      setErrorMsg(err.message || "Gagal mengatur password.");
    }
    setLoading(false);
  };

  // Loading state - check subscription first
  if (subscriptionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Checking subscription...</h2>
        </div>
      </div>
    );
  }

  // Loading state - when team is changing
  if (statsLoading && activeTeam) {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">Brand Dashboard</h1>
              <p className="text-blue-100">Loading data for {activeTeam.name}...</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-blue-200">Viewing data for: <strong>{activeTeam.name}</strong></span>
              </div>
            </div>
            <div className="text-end">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  // Check for team subscription errors
  const hasTeamSubscriptionError = activeTeam?.id && (
    teamStatsError?.message?.includes("No active subscription found for this team") ||
    teamChartError?.message?.includes("No active subscription found for this team")
  );

  // No subscription state - show early without running other queries
  if (!hasActiveSubscription || hasTeamSubscriptionError) {
    return (
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Welcome back! Here's what's happening with your AI beauty technologies
            {activeTeam?.id && (
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                Team: {activeTeam.name}
              </span>
            )}
          </p>
        </div>

        {/* No Active Subscription Card - Full Width Rectangle */}
        <div className="w-full bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/40 rounded-xl flex items-center justify-center shadow-inner">
                <svg className="w-8 h-8 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {activeTeam?.id ? `No Active Subscription for ${activeTeam.name}` : "No Active Subscription"}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                  {activeTeam?.id
                    ? `The team "${activeTeam.name}" doesn't have an active subscription. Subscribe to a plan to access dashboard features and unlock all AI beauty technologies.`
                    : "Subscribe to a plan to access dashboard features and unlock all AI beauty technologies."
                  }
                </p>
              </div>
            </div>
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

  // Dashboard loading state - only show if user has subscription
  if (statsLoading) {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
          <h1 className="text-3xl font-bold mb-2">Brand Dashboard</h1>
          <p className="text-blue-100">Loading your AI beauty technologies performance...</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  // Dashboard error state - only show if user has subscription
  if (statsError) {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white shadow-lg">
          <h1 className="text-3xl font-bold mb-2">Error Loading Dashboard</h1>
          <p className="text-red-100">{statsError.message}</p>
          <div className="mt-6">
            <Button
              onClick={() => window.location.reload()}
              className="bg-white text-red-600 hover:bg-red-50 px-6 py-2 rounded-lg font-medium"
            >
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const { subscription, usage, featureGroups, metrics } = dashboardStats;

  // Format usage for display
  const formatUsage = (usage: number) => {
    if (usage >= 1000000) return `${(usage / 1000000).toFixed(1)}M`;
    if (usage >= 1000) return `${(usage / 1000).toFixed(1)}K`;
    return usage.toString();
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Get subscription status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-500';
      case 'EXPIRED': return 'bg-red-500';
      case 'CANCELLED': return 'bg-gray-500';
      default: return 'bg-yellow-500';
    }
  };

  return (
    <>
      <Dialog open={showSetPassword}>
        <DialogContent className="max-w-md pointer-events-auto" hideCloseButton>
          <DialogHeader>
            <DialogTitle>Set Password</DialogTitle>
            <DialogDescription>Silakan atur password baru Anda untuk keamanan akun.</DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={handleSetPassword}>
            <div className="space-y-2">
              <Label htmlFor="password">Password Baru</Label>
              <Input
                id="password"
                type="password"
                placeholder="Masukkan password baru"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Konfirmasi Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Ulangi password baru"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Menyimpan..." : "Set Password"}
            </Button>
            {errorMsg && (
              <div className="text-red-500 text-sm text-center mb-2">{errorMsg}</div>
            )}
            {successMsg && (
              <div className="text-green-600 text-sm text-center mb-2">{successMsg}</div>
            )}
          </form>
        </DialogContent>
      </Dialog>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
          <div className="flex justify-between items-start">
            <div>
          <h1 className="text-3xl font-bold mb-2">Brand Dashboard</h1>
          <p className="text-blue-100">Monitor your AI beauty technologies performance and customer engagement</p>
          {activeTeam && (
            <div className="mt-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-blue-200">Viewing data for: <strong>{activeTeam.name}</strong></span>
            </div>
          )}
            </div>
            <div className="text-end">
              <Badge className={`${getStatusColor(subscription.status)} text-white`}>
                {subscription.status}
              </Badge>
              <p className="text-sm text-blue-200 mt-1">
                Plan: {subscription.plan.name}
              </p>
              <p className="text-xs text-blue-300">
                Expires: {new Date(subscription.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Brand Performance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total API Calls"
            value={formatUsage(usage.total)}
            icon={Zap}
            color="blue"
          />
          <StatCard
            title="Active Features"
            value={`${metrics.activeFeatures}/${metrics.totalFeatures}`}
            icon={CheckCircle}
            color="green"
          />
          <StatCard
            title="Usage Rate"
            value={usage.hasUnlimited ? "Unlimited" : `${usage.percentage}%`}
            icon={TrendingUp}
            color="purple"
          />
          <StatCard
            title="Total Revenue"
            value={formatCurrency(metrics.totalRevenue)}
            icon={ShoppingCart}
            color="orange"
          />
        </div>

        {/* Usage Progress */}
        {!usage.hasUnlimited && (
          <Card>
            <CardHeader>
                          <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Usage Progress
            </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Overall Usage</span>
                  <span className="text-sm text-gray-600">
                    {formatUsage(usage.total)} / {formatUsage(usage.limit || 0)}
                  </span>
                </div>
                <Progress value={usage.percentage} className="h-2" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featureGroups.map((group) => (
                    <div key={group.key} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">{group.name}</span>
                        <Badge variant={group.isEnabled ? "default" : "secondary"}>
                          {group.isEnabled ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-600">
                          {formatUsage(group.usage)} / {group.isUnlimited ? "∞" : formatUsage(group.limit || 0)}
                        </span>
                        <span className="text-xs font-medium">{group.percentage}%</span>
                      </div>
                      <Progress value={group.percentage} className="h-1" />
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Charts Section */}
        {chartData && (
          <DashboardCharts
            pieChartData={chartData.pieChart}
            lineChartData={chartData.lineChart}
            barChartData={chartData.barChart}
          />
        )}



      </div>
    </>
  )
}
