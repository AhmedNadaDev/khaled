import type React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Header } from "@/components/header";
import { AdminSidebar } from "@/components/AdminSidebar";
import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import { db } from "@/server/db";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { Toaster } from "sonner";

async function sendOtpToUser(user) {
  // Hapus OTP lama
  await db.twoFactorToken.deleteMany({ where: { userId: user.id } });
  // Generate OTP 6 digit
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expires = new Date(Date.now() + 5 * 60 * 1000); // 5 menit
  await db.twoFactorToken.create({ data: { userId: user.id, otp, expires } });
  // Kirim email OTP
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'no-reply@yourdomain.com',
    to: user.email,
    subject: 'Your OTP Code',
    html: `<p>Hello ${user.name},</p><p>Your OTP code is: <b>${otp}</b></p><p>This code will expire in 5 minutes.</p><p>If you did not request this, please ignore this email.</p>`
  });
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  console.log("SESSION DI ADMIN LAYOUT:", session);

  if (!session?.user) {
    redirect("/auth");
  }

  if (session.user.role != "ADMIN") {
    return redirect("/");
  }

  // Cek enforce2FA untuk admin
  const config = await db.securityConfiguration.findFirst({ orderBy: { createdAt: "desc" } });
  if (config?.enforce2FA) {
    const otpToken = await db.twoFactorToken.findFirst({
      where: { userId: session.user.id, expires: { gt: new Date() } },
    });
    if (otpToken) {
      return redirect("/otp-user");
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AdminSidebar />
        <div className="ml-0 flex flex-1 flex-col transition-all duration-200 ease-linear md:ml-64 md:peer-data-[state=collapsed]:ml-14">
          <Header />
          <main className="flex-1 overflow-auto bg-gray-50 p-6 dark:bg-gray-900">
            {children}
          </main>
        </div>
      </div>
      <Toaster />
    </SidebarProvider>
  );
}
