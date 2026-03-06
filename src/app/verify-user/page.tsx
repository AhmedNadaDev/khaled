"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/trpc/react";

export default function VerifyUserPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const [timer, setTimer] = useState(30);
  const [resendSuccess, setResendSuccess] = useState(false);
  const resendMutation = api.auth.resendVerificationEmail.useMutation();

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

  const handleResend = async () => {
    setResendSuccess(false);
    try {
      await resendMutation.mutateAsync();
      setResendSuccess(true);
    } catch (e) {
      // Optional: tampilkan error
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 dark:from-gray-900 dark:to-gray-800">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600">
            <span className="text-xl font-bold text-white">T</span>
          </div>
          <CardTitle className="text-2xl font-bold">Verify Your Account</CardTitle>
          <CardDescription>
            {error === "invalid-token"
              ? "Verification token is invalid or has expired. Please resend the verification email."
              : "Please check your email to verify your account, or wait for admin approval."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center">
          <p className="text-gray-700 dark:text-gray-200 text-center">
            For your security, your account must be verified before you can use our services. If you haven't received a verification email, please check your spam folder or contact admin.
          </p>
          {resendSuccess ? (
            <Button className="w-full" disabled>
              Verification Email Sent!
            </Button>
          ) : timer > 0 ? (
            <div className="text-sm text-gray-500 text-center">
              You can resend the verification email in <span className="font-semibold">{timer}s</span>.
            </div>
          ) : (
            <Button className="w-full" onClick={handleResend} disabled={resendMutation.isPending}>
              {resendMutation.isPending ? "Sending..." : "Resend Verification Email"}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 