import type React from "react";
import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import { db } from "@/server/db";
import { Toaster } from "sonner";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    return (
      <>
        {children}
        <Toaster />
      </>
    )
  }

  if (session.user.role == "ADMIN") {
    // Cek enforce2FA dan OTP untuk admin
    const config = await db.securityConfiguration.findFirst({ orderBy: { createdAt: "desc" } });
    if (config?.enforce2FA) {
        return redirect("/otp-user");
    }
    return redirect("/admin");
  }
  // Cek provider login
  // Fallback lama (jika provider tidak terdeteksi)
  if (session.user.role == "BRAND_MANAGER") {
    if (session.provider === "google") {
      return redirect("/dashboard");
    }
    if (session.provider === "credentials") {
      // Cek twoFactorEnabled user
      const user = await db.user.findUnique({ where: { id: session.user.id } });
      if (user?.twoFactorEnabled) {
        return redirect("/otp-user");
      }
      return redirect("/dashboard");
    }
  }
}
