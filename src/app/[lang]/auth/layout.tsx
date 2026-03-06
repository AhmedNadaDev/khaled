import type React from "react";
import { Toaster } from "sonner";
import { redirect } from "next/navigation";

// import { auth } from "@/server/auth";

// import { db } from "@/server/db";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Commented out to bypass env variable requirements
  // const session = await auth();
  const session = null; // Forced null for UI testing

  console.log("SESSION DI AUTH LAYOUT (BYPASSED):", session);

  if (!session?.user) {
    return (
      <>
        {children}
        <Toaster />
      </>
    );
  }

  // Commented out to bypass DB/Environment variable checks
  /*
  if (session.user.role == "ADMIN") {
    const config = await db.securityConfiguration.findFirst({ orderBy: { createdAt: "desc" } });
    if (config?.enforce2FA) {
        return redirect("/otp-user");
    }
    return redirect("/admin");
  }
  if (session.user.role == "BRAND_MANAGER") {
    if (session.provider === "google") {
      return redirect("/dashboard");
    }
    if (session.provider === "credentials") {
      const user = await db.user.findUnique({ where: { id: session.user.id } });
      if (user?.twoFactorEnabled) {
        return redirect("/otp-user");
      }
      return redirect("/dashboard");
    }
  }
  */

  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
