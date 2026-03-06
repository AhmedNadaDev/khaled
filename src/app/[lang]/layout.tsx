import { ThemeProvider } from "@/components/theme-provider";
import { ToastViewportClient } from "@/components/ToastViewportClient";
import { ToastProvider } from "@/components/ui/toast";
import { UserValidationWrapper } from "@/components/UserValidationWrapper";
import type { Locale } from "@/i18n-config";
import { TRPCReactProvider } from "@/trpc/react";
import type { Metadata } from "next";
import { Montserrat, Oxanium } from "next/font/google";
import type React from "react";
import { Toaster } from "sonner";
import { AuthProvider } from "../_components/providers/session-provider";
import "../globals.css";

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
});

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Novagates Beauty Insights Hub",
  description: "AI-powered beauty technology dashboard for brands",
  generator: "v0.dev",
};

// ✅ Layout untuk [lang] route - tidak mengembalikan <html> karena sudah ada di root layout
export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: Locale }>;
}>) {
  const { lang: paramLang } = await params;
  const lang: Locale = ["en", "ar"].includes(paramLang) ? paramLang : "en";
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div lang={lang} dir={dir}>
      {children}
    </div>
  );
}
