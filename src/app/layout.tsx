import "./globals.css";

import { Montserrat, Oxanium } from "next/font/google";

import { AuthProvider } from "./_components/providers/session-provider";
import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import type React from "react";
import { TRPCReactProvider } from "@/trpc/react";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/ui/toast";
import { ToastViewportClient } from "@/components/ToastViewportClient";
import { Toaster } from "sonner";
import { UserValidationWrapper } from "@/components/UserValidationWrapper";
import { cookies } from "next/headers";

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
  display: "swap", // Fallback to system font while loading
});

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap", // Shows fallback font immediately
});

export const metadata: Metadata = {
  title: "Novagates Beauty Insights Hub",
  description: "AI-powered beauty technology dashboard for brands",
  generator: "v0.dev",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Get locale from cookie or default to 'en'
  const cookieStore = await cookies();
  const locale = cookieStore.get("NEXT_LOCALE")?.value || "en";
  const lang = ["en", "ar"].includes(locale) ? locale : "en";
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <body className={montserrat.className} suppressHydrationWarning>
        <TRPCReactProvider>
          <AuthProvider>
            <UserValidationWrapper>
              <ToastProvider>
                <NextTopLoader showSpinner={false} />
                <ThemeProvider
                  attribute="class"
                  defaultTheme="system"
                  enableSystem
                  disableTransitionOnChange
                >
                  {children}
                  {/* Render Toast agar toast notification muncul */}
                  <ToastViewportClient />
                  <Toaster />
                </ThemeProvider>
              </ToastProvider>
            </UserValidationWrapper>
          </AuthProvider>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
