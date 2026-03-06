"use client"

import { useState } from "react"
import {
  BarChart3,
  Users,
  Activity,
  FileText,
  Settings,
  CreditCard,
  Bell,
  HelpCircle,
  TrendingUp,
  Search,
  Download,
  Eye,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Input } from "@/components/ui/input"
import { UnreadNotification } from "@/components/unread-notification"
import { useSession } from "next-auth/react"
import { api } from "@/trpc/react"
import { useSidebarPermissions } from "@/hooks/use-sidebar-permissions"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

const navigationItems = [
  { title: "Dashboard", url: "/dashboard", icon: BarChart3, requiresSubscription: false, permissionKey: "canViewDashboard" },
  { title: "Analytics", url: "/dashboard/analytics", icon: TrendingUp, requiresSubscription: true, permissionKey: "canViewAnalytics" },
  { title: "Customer Insights", url: "/dashboard/customers", icon: Users, requiresSubscription: true, permissionKey: "canViewCustomerInsights" },
  { title: "Product Performance", url: "/dashboard/products", icon: Activity, requiresSubscription: true, permissionKey: "canViewProductPerformance" },
  { title: "Reports", url: "/dashboard/reports", icon: FileText, requiresSubscription: false, permissionKey: "canViewReports" },
  { title: "Technology Subscriptions", url: "/dashboard/technology-subscriptions", icon: Zap, requiresSubscription: false, permissionKey: "canViewTechnologySubscriptions" },
  { title: "SDK Download Center", url: "/dashboard/sdk-download", icon: Download, requiresSubscription: false, permissionKey: "canViewSDKDownload" },
  { title: "Preview Demo", url: "/dashboard/preview-demo", icon: Eye, requiresSubscription: false, permissionKey: "canViewPreviewDemo" },
  { title: "Integration Wizard", url: "/dashboard/integration-wizard", icon: Settings, requiresSubscription: false, permissionKey: "canViewIntegrationWizard" },
  { title: "Billing", url: "/dashboard/billing", icon: CreditCard, requiresSubscription: false, permissionKey: "canViewBilling" },
  { title: "Notifications", url: "/dashboard/notifications", icon: Bell, requiresSubscription: false, permissionKey: "canViewNotifications" },
  { title: "Support", url: "/dashboard/support", icon: HelpCircle, requiresSubscription: false, permissionKey: "canViewSupport" },
  { title: "Teams", url: "/dashboard/teams", icon: Users, requiresSubscription: false, permissionKey: "canManageTeams" },
  { title: "Activity Log", url: "/dashboard/activity-log", icon: FileText, requiresSubscription: false, permissionKey: "canViewActivityLog" },
  { title: "Settings", url: "/dashboard/settings", icon: Settings, requiresSubscription: false, permissionKey: "canViewSettings" },
]

export function AppSidebar() {
  const { state } = useSidebar()
  const pathname = usePathname()
  const [searchTerm, setSearchTerm] = useState("")
  const isCollapsed = state === "collapsed"
  const { data: session } = useSession()
  
  // Get sidebar permissions
  const sidebarPermissions = useSidebarPermissions();
  
  // Check subscription status
  const { data: subscriptionData } = api.subscription.getMySubscription.useQuery(
    undefined, 
    { 
      enabled: !!session?.user,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        console.log("No active subscription found");
      }
    }
  );

  const hasActiveSubscription = !!subscriptionData;

  // Debug sidebar permissions
  console.log('🔍 Sidebar Permissions Object:', sidebarPermissions);
  console.log('🔍 Using Database Permissions:', sidebarPermissions.dbPermissions?.length > 0);
  console.log('🔍 DB Permissions Count:', sidebarPermissions.dbPermissions?.length || 0);
  console.log('🔍 canViewSettings result:', sidebarPermissions.canViewSettings?.());
  console.log('🔍 canManageTeams result:', sidebarPermissions.canManageTeams?.());
  console.log('🔍 canViewBilling result:', sidebarPermissions.canViewBilling?.());
  console.log('🔍 canViewActivityLog result:', sidebarPermissions.canViewActivityLog?.());
  console.log('🔍 Active Team from sidebar:', sidebarPermissions.activeTeam);
  console.log('🔍 Active Team role:', sidebarPermissions.activeTeam?.role);

  // Filter navigation items based on subscription status, permissions, and search term
  const filteredItems = navigationItems
    .filter((item) => {
      // If item requires subscription, only show if user has active subscription
      if (item.requiresSubscription && !hasActiveSubscription) {
        console.log(`❌ ${item.title}: No subscription`);
        return false;
      }
      
      // Check permission for this item
      if (item.permissionKey) {
        const permissionFunction = sidebarPermissions[item.permissionKey as keyof typeof sidebarPermissions];
        if (typeof permissionFunction === 'function') {
          const hasPermission = permissionFunction();
          console.log(`🔍 ${item.title} (${item.permissionKey}): ${hasPermission ? '✅' : '❌'}`);
          if (!hasPermission) {
            console.log(`🚫 HIDING ${item.title} - No permission`);
            return false;
          }
        } else {
          console.log(`⚠️ ${item.title}: Permission function not found for ${item.permissionKey}`);
        }
      }
      
      console.log(`✅ SHOWING ${item.title}`);
      return true;
    })
    .filter((item) => item.title.toLowerCase().includes(searchTerm.toLowerCase()));

  const isActive = (path: string) => {
    if (path === "/dashboard") return pathname === "/dashboard"
    return pathname == path
  }

  return (
    <Sidebar className={isCollapsed ? "w-14" : "w-64"} collapsible="icon">
      <SidebarContent className="bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            {!isCollapsed && (
              <div>
                <h1 className="font-bold text-lg text-blue-600 dark:text-blue-400">Novagates</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">AI Beauty Dashboard</p>
              </div>
            )}
          </div>
        </div>

        {!isCollapsed && (
          <div className="p-4 border-b border-gray-200 dark:border-gray-800">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search..."
                className="pl-10 h-8 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        )}

        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-600 dark:text-gray-300 font-medium">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {filteredItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.url}
                      className={`${
                        isActive(item.url)
                          ? "bg-blue-500 text-white font-medium shadow-md"
                          : "hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-gray-800 dark:hover:text-blue-400"
                      } transition-colors duration-200`}
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      {!isCollapsed && (
                        <div className="flex items-center justify-between w-full">
                          <span>{item.title}</span>
                          {item.title === "Support" && <UnreadNotification />}
                        </div>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
