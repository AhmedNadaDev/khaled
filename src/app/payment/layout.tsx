import type React from "react"
import { ActiveTeamProvider } from "@/hooks/use-active-team"
import { auth } from "@/server/auth"
import { redirect } from "next/navigation"

export default async function PaymentLayout({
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

  return (
    <ActiveTeamProvider>
      {children}
    </ActiveTeamProvider>
  )
}
