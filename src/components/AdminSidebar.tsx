'use client'

import {
  BarChart3,
  FileText,
  Settings,
  CreditCard,
  HelpCircle,
  Layers,
  TrendingUp,
  Search,
  Building2,
  Key,
  Shield,
} from "lucide-react";
import { Input } from "@/components/ui/input";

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
import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { useGlobalRole, useAdminPermissions } from "@/hooks/use-permissions";

const adminNavigationItems = [
  { title: "Admin Dashboard", url: "/admin", icon: BarChart3, permission: "DASHBOARD_VIEW" },
  { title: "Brand Management", url: "/admin/brands", icon: Building2, permission: "BRAND_MANAGEMENT" },
  { title: "User Analytics", url: "/admin/analytics", icon: TrendingUp, permission: "USER_ANALYTICS" },
  { title: "Technology Control", url: "/admin/technology", icon: Layers, permission: "TECHNOLOGY_CONTROL" },
  { title: "Technology Management", url: "/admin/managementtech", icon: Layers, permission: "TECHNOLOGY_MANAGEMENT" },
  { title: "Plan Management", url: "/admin/billing", icon: CreditCard, permission: "BILLING_REVENUE" },
  { title: "Revenue Management", url: "/admin/revenue", icon: TrendingUp, permission: "BILLING_REVENUE" },
  { title: "API Management", url: "/admin/api", icon: Key, permission: "API_MANAGEMENT" },
  { title: "System Logs", url: "/admin/logs", icon: FileText, permission: "SYSTEM_LOGS" },
  { title: "Security Center", url: "/admin/security", icon: Shield, permission: "SECURITY_CENTER" },
  { title: "Platform Settings", url: "/admin/settings", icon: Settings, permission: "PLATFORM_SETTINGS" },
  { title: "Support Center", url: "/admin/support", icon: HelpCircle, permission: "SUPPORT_CENTER" },
  { title: "Management User", url: "/admin/users", icon: Layers, permission: "USER_MANAGEMENT" },
]

export function AdminSidebar() {
  const { state } = useSidebar()
  const pathname = usePathname()
  const [searchTerm, setSearchTerm] = useState("")
  const isCollapsed = state === "collapsed"
  const { role } = useGlobalRole()
  const { hasPermission } = useAdminPermissions()

  // Filter navigation items based on admin role and permissions
  const filteredItems = adminNavigationItems.filter((item) => {
    // Only show admin pages to ADMIN users
    if (role !== "ADMIN") return false;
    
    // Check if user has permission for this specific item
    return hasPermission(item.permission);
  }).filter((item) => item.title.toLowerCase().includes(searchTerm.toLowerCase()))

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
                <h1 className="font-bold text-lg text-blue-600 dark:text-blue-400">
                  Novagates
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  AI Beauty Dashboard
                </p>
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
          <SidebarGroupLabel className="text-gray-600 dark:text-gray-300 font-medium">
            Navigation
          </SidebarGroupLabel>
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
                      {!isCollapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
