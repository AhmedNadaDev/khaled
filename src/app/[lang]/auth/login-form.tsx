"use client";

import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { getProviders, signIn } from "next-auth/react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import GradientButton from "@/components/button/gradient-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/trpc/react";

export default function LoginForm({ t, tt, setAuthMode, setErrorMsg }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState<any>(null);

  const { data: googleSsoPublic } = api.sso.getGoogleSsoPublic.useQuery();

  useEffect(() => {
    getProviders().then(setProviders);
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (res?.ok) {
      localStorage.setItem("lastLoginProvider", "credentials");
      window.location.reload();
    } else {
      setErrorMsg(
        tt(
          t.messages?.invalidCredentials,
          "Invalid email or password please check again.",
        ),
      );
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up">
      <p className="font-oxanium my-6 text-center text-2xl font-semibold capitalize md:text-3xl">
        login to Your Account
      </p>
      <form onSubmit={handleAuth} className="space-y-6">
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm">
          <Label
            htmlFor="login-email"
            className="mb-3 block text-sm font-medium text-white"
          >
            {tt(t.labels?.email, "Email")}
          </Label>
          <div className="relative">
            <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/60" />
            <Input
              id="login-email"
              type="email"
              placeholder={tt(t.placeholders?.email, "example@novagates.com")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-lg border-white/20 bg-white/10 py-2 pr-3 pl-10 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
              required
            />
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm">
          <Label
            htmlFor="login-password"
            className="mb-3 block text-sm font-medium text-white"
          >
            {tt(t.labels?.password, "Password")}
          </Label>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/60" />
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder={tt(t.placeholders?.password, "********")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-lg border-white/20 bg-white/10 py-2 pr-12 pl-10 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-white/60 hover:text-white/80"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="remember"
              className="h-4 w-4 rounded border-white/20 bg-white/10"
            />
            <Label htmlFor="remember" className="text-sm text-white/80">
              {tt(t.labels?.rememberMe, "Remember me")}
            </Label>
          </div>
          {/* Exact original Gradient link */}
          <button
            type="button"
            onClick={() => setAuthMode("forgot")}
            className="cursor-pointer bg-[linear-gradient(90deg,#4AFF35_0%,#32FE6F_23.01%,#18FEAD_50.02%,#08FED5_70.03%,#02FEE4_80.04%)] bg-clip-text text-sm font-semibold text-transparent transition-all duration-300 hover:bg-[linear-gradient(90deg,#f97316,#5eead4)]"
          >
            {tt(t.buttons?.forgotPassword, "Forgot password?")}
          </button>
        </div>

        <GradientButton
          fullWidth
          type="submit"
          variant="gradient2"
          disabled={loading}
        >
          {loading
            ? tt(t.states?.signingIn, "Signing in...")
            : tt(t.buttons?.send, "Send")}
        </GradientButton>

        {googleSsoPublic?.isEnabled && providers?.google && (
          <Button
            type="button"
            variant="outline"
            onClick={() => signIn("google")}
            className="h-12 w-full rounded-xl border-white/20 bg-white/10 text-white hover:bg-white/20"
          >
            <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M21.805 10.023h-9.765v3.955h5.627c-.243 1.243-1.486 3.655-5.627 3.655-3.386 0-6.145-2.8-6.145-6.25s2.759-6.25 6.145-6.25c1.927 0 3.222.82 3.965 1.527l2.71-2.633c-1.71-1.59-3.91-2.57-6.675-2.57-5.522 0-10 4.477-10 10s4.478 10 10 10c5.75 0 9.542-4.03 9.542-9.72 0-.65-.07-1.14-.155-1.614z"
              />
              <path
                fill="#34A853"
                d="M3.545 7.548l3.285 2.41c.895-1.7 2.59-2.91 4.67-2.91 1.35 0 2.56.46 3.51 1.36l2.63-2.56c-1.71-1.59-3.91-2.57-6.675-2.57-3.36 0-6.22 2.19-7.385 5.27z"
              />
              <path
                fill="#FBBC05"
                d="M12 22c2.7 0 4.96-.89 6.61-2.41l-3.06-2.51c-.82.56-1.87.89-3.55.89-2.73 0-5.04-1.84-5.87-4.32l-3.13 2.42c1.52 3.02 4.7 5.03 8 5.03z"
              />
              <path
                fill="#EA4335"
                d="M21.805 10.023h-9.765v3.955h5.627c-.243 1.243-1.486 3.655-5.627 3.655-3.386 0-6.145-2.8-6.145-6.25s2.759-6.25 6.145-6.25c1.927 0 3.222.82 3.965 1.527l2.71-2.633c-1.71-1.59-3.91-2.57-6.675-2.57-5.522 0-10 4.477-10 10s4.478 10 10 10c5.75 0 9.542-4.03 9.542-9.72 0-.65-.07-1.14-.155-1.614z"
                opacity=".1"
              />
            </svg>
            {tt(t.buttons?.loginWithGoogle, "Login with Google")}
          </Button>
        )}
      </form>
    </div>
  );
}
