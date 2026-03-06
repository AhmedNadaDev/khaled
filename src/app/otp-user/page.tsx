"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/trpc/react";
import { useSession } from "next-auth/react";

export default function OtpUserPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const error = searchParams.get("error");
  const [timer, setTimer] = useState(30);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const sendOtpMutation = api.auth.sendOtp.useMutation();
  const resendMutation = api.auth.resendOtp.useMutation();
  const verifyOtpMutation = api.auth.verifyOtp.useMutation();

  // Redirect ke dashboard jika login via Google
  useEffect(() => {
    if (typeof window !== "undefined") {
      const provider = localStorage.getItem("lastLoginProvider");
      if (provider === "google") {
        router.replace("/dashboard");
      }
    }
  }, [router]);

  // Kirim OTP otomatis saat halaman load
  useEffect(() => {
    sendOtpMutation.mutate();
  }, []);

  useEffect(() => {
    if (timer > 0 && !resendSuccess) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer, resendSuccess]);

  useEffect(() => {
    if (resendSuccess) {
      const timeout = setTimeout(() => {
        setResendSuccess(false);
        setTimer(30);
      }, 30000);
      return () => clearTimeout(timeout);
    }
  }, [resendSuccess]);

  const handleResend = async (e: React.MouseEvent) => {
    e.preventDefault();
    setResendSuccess(false);
    try {
      await resendMutation.mutateAsync();
      setResendSuccess(true);
    } catch (e) {
      // Optional: tampilkan error
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError("");
    try {
      await verifyOtpMutation.mutateAsync({ otp });
      // Redirect sesuai role
      if (session?.user?.role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setOtpError(err?.message || "Invalid OTP");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 dark:from-gray-900 dark:to-gray-800">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
            <span className="text-xl font-bold text-white">T</span>
          </div>
          <CardTitle className="text-2xl font-bold">Enter OTP</CardTitle>
          <CardDescription>
            {error === "invalid-otp"
              ? "OTP is invalid or has expired. Please resend the OTP."
              : "Please enter the OTP sent to your email to continue."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center">
          <form className="w-full flex flex-col gap-4" onSubmit={handleVerify}>
            <Input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              maxLength={6}
              required
            />
            {otpError && <div className="text-red-500 text-sm text-center">{otpError}</div>}
            <Button className="w-full" type="submit" disabled={verifyOtpMutation.isPending}>
              {verifyOtpMutation.isPending ? "Verifying..." : "Verify OTP"}
            </Button>
          </form>
          {resendSuccess ? (
            <a className="w-full block text-center py-2 rounded bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed select-none">OTP Sent!</a>
          ) : timer > 0 ? (
            <div className="text-sm text-gray-500 text-center">
              You can resend the OTP in <span className="font-semibold">{timer}s</span>.
            </div>
          ) : (
            <a href="#" className="w-full block text-center py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition" onClick={handleResend} style={{ textDecoration: 'none' }}>
              {resendMutation.isPending ? "Sending..." : "Resend OTP"}
            </a>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 