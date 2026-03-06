
"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Bell, User } from "lucide-react"
import { ModeToggle } from "./mode-toggle"
import { LogoutToggle } from "./logout-toggle"
import { TeamSelector } from "./team-selector"
import { api } from "@/trpc/react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { useGlobalRole } from "@/hooks/use-permissions"

export function Header() {
  const { data: unreadCount, isLoading } = api.notification.getUnreadCount.useQuery();
  const { role } = useGlobalRole();

  return (
    <header className="h-16 border-b backdrop-blur-sm flex items-center justify-between px-6 bg-white dark:bg-gray-900">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="rounded-lg p-2 transition-colors cursor-pointer" />
        <div>
          <h2 className="font-semibold">
            Welcome back!
          </h2>
          <p className="text-sm">
              Monitor your AI beauty technologies
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Team Selector - hanya untuk BRAND_MANAGER */}
        {role === "BRAND_MANAGER" && (
          <TeamSelector />
        )}
        
        <ModeToggle />
        
        {/* Sembunyikan notifikasi untuk role ADMIN */}
        {role !== "ADMIN" && (
          <Link href="/dashboard/notifications">
            <Button variant="ghost" size="sm" className="relative hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Bell className="h-4 w-4" />
              {!isLoading && unreadCount && unreadCount.unreadCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs animate-pulse text-white"
                >
                  {unreadCount.unreadCount > 99 ? '99+' : unreadCount.unreadCount}
                </Badge>
              )}
            </Button>
          </Link>
        )}
        <LogoutToggle />
      </div>
    </header>
  )
}
