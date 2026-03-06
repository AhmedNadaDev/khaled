"use client";

import { useEffect } from "react";
import { useActiveTeam } from "./use-active-team";
import { api } from "@/trpc/react";

export function useTeamDataRefresh() {
  const { activeTeam, onTeamChange } = useActiveTeam();
  
  // Get query clients for refreshing data
  const utils = api.useUtils();

  useEffect(() => {
    // Set up callback to refresh data when team changes
    const handleTeamChange = (team: any) => {
      // Invalidate and refetch all dashboard-related queries
      utils.dashboard.getTeamDashboardStats.invalidate();
      utils.dashboard.getTeamChartData.invalidate();
      utils.dashboard.getMyDashboardStats.invalidate();
      utils.dashboard.getChartData.invalidate();
      
      // Also refresh other team-dependent data
      utils.products.getMyProducts.invalidate();
      utils.products.getProductStats.invalidate();
      utils.customers.getCustomerStats.invalidate();
      utils.customers.getAllCustomers.invalidate();
      utils.analytics.getUsageAnalytics.invalidate();
      utils.analytics.getConversionAnalytics.invalidate();
      utils.analytics.getUserBehaviorAnalytics.invalidate();
    };

    // Register the callback
    if (onTeamChange) {
      onTeamChange(handleTeamChange);
    }

    // Cleanup
    return () => {
      if (onTeamChange) {
        onTeamChange(undefined);
      }
    };
  }, [onTeamChange, utils]);

  return {
    activeTeam,
    refreshTeamData: () => {
      utils.dashboard.getTeamDashboardStats.invalidate();
      utils.dashboard.getTeamChartData.invalidate();
      utils.dashboard.getMyDashboardStats.invalidate();
      utils.dashboard.getChartData.invalidate();
    }
  };
}
