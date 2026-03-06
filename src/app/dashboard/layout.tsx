import type React from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Header } from "@/components/header"
import { ActiveTeamProvider } from "@/hooks/use-active-team"
import { DebugPermissions } from "@/components/debug-permissions"
import { auth } from "@/server/auth"
import { redirect } from "next/navigation"
import { db } from "@/server/db";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
    const session = await auth();

  if (!session?.user) {
    redirect("/auth");
  }

  if (session.user.role != "BRAND_MANAGER") {
    return redirect("/");
  }

  // Proteksi OTP: jika login credentials dan masih ada OTP aktif, redirect ke /otp-user
  if (session.provider === "credentials") {
    const otpToken = await db.twoFactorToken.findFirst({
      where: { userId: session.user.id, expires: { gt: new Date() } },
    });
    if (otpToken) {
      return redirect("/otp-user");
    }
  }

  return (
    <ActiveTeamProvider>
      <SidebarProvider>
        <div className="min-h-screen flex w-full">
          <AppSidebar />
          <div className="flex-1 flex flex-col ml-0 md:ml-64 transition-all duration-200 ease-linear md:peer-data-[state=collapsed]:ml-14">
            <Header />
            <main className="flex-1 p-6 overflow-auto bg-gray-50 dark:bg-gray-900">
              {children}
            </main>
          </div>
        </div>
        <DebugPermissions />
      </SidebarProvider>
    </ActiveTeamProvider>
  )
}