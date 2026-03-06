"use client";

import type React from "react";
import { getProviders, getSession, signIn, signOut } from "next-auth/react";
import { useEffect, useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Mail, Eye, EyeOff, ArrowLeft, Lock, User, Building, Phone, Globe } from "lucide-react";
// import { useRouter } from "next/navigation"
import { useRouter } from "next/navigation";
import { api } from "@/trpc/react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Checkbox } from "@/components/ui/checkbox"

export default function AuthPage() {
  // const router = useRouter()
  const [providers, setProviders] = useState<Awaited<
    ReturnType<typeof getProviders>
  > | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "forgot">("login")
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [pending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const router = useRouter();
  const register = api.auth.register.useMutation();
  const forgotPassword = api.auth.forgotPassword.useMutation();

  // Tambahan state untuk form baru
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("");
  const [country, setCountry] = useState("");
  const [consultation, setConsultation] = useState(false);

  // State untuk toggle password visibility
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  // Ambil status Google SSO enabled
  const { data: googleSsoPublic } = api.sso.getGoogleSsoPublic.useQuery();
  const googleSsoEnabled = googleSsoPublic?.isEnabled;

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const res = await getProviders();
        setProviders(res);
      } catch (error) {
        // console.error("Error fetching providers:", error);
        setErrorMsg("Failed to load providers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    void fetchProviders();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isForgotPassword) {
      setLoading(true);
      setErrorMsg("");
      setSuccessMsg("");

      if (!email) {
        setErrorMsg("Email is required.");
        setLoading(false);
        return;
      }

      try {
        await forgotPassword.mutateAsync({ email });
        setSuccessMsg("If an account with that email exists, a password reset link has been sent to your email.");
        setEmail("");
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to send password reset email.");
      } finally {
        setLoading(false);
      }
      return;
    }

    if (isLogin) {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });


      if (!res?.error && res?.ok) {
        const session = await getSession();

        // Cek role-nya ADMIN
        if (session?.user?.role != "ADMIN") {
          // Optional: logout jika diperlukan
          await signOut({ redirect: false });

          setErrorMsg("Invalid email or password please check again.");
          setLoading(false);
          return;
        }

        if (typeof window !== "undefined") {
          localStorage.setItem("lastLoginProvider", "credentials");
        }
        router.refresh();
      } else {
        setErrorMsg("Invalid email or password please check again.");
        setLoading(false);
      }

    } else {
      setLoading(true);
      setErrorMsg("");
      // Validasi sederhana
      if (!companyName || !contactName || !businessEmail || !phone || !industry || !country || !password) {
        setErrorMsg("All fields are required.");
        setLoading(false);
        return;
      }
      register.mutate(
        {
          email: businessEmail,
          password,
          role: "BRAND_MANAGER",
          name: contactName,
          companyName,
          phone,
          industry,
          country,
          consultation,
        },
        {
          onSuccess: async () => {
            // Setelah register, langsung login otomatis
            const res = await signIn("credentials", {
              email: businessEmail,
              password,
              redirect: false,
            });
            setLoading(false);
            setCompanyName("");
            setContactName("");
            setBusinessEmail("");
            setPhone("");
            setIndustry("");
            setCountry("");
            setPassword("");
            setConsultation(false);
            setErrorMsg("");
            if (!res?.error && res?.ok) {
              if (typeof window !== "undefined") {
                localStorage.setItem("lastLoginProvider", "credentials");
              }
              router.push("/verify-user");
            } else {
              setErrorMsg("Auto login failed after registration. Please login manually.");
            }
          },
          onError: (err) => {
            setLoading(false);
            setErrorMsg(err.message || "Registration failed. Please try again.");
          },
        },
      );
    }
    // setLoading(true)

    // // Simulate authentication
    // setTimeout(() => {
    //   setLoading(false)
    //   router.push("/dashboard")
    // }, 1000)
  };

  // const handleExampleLogin = (exampleEmail: string) => {
  //   setEmail(exampleEmail)
  //   setPassword("password123")
  // }


  const getTitle = () => {
    switch (authMode) {
      case "login":
        return "Welcome back"
      case "forgot":
        return "Reset password"
      default:
        return "Welcome"
    }
  }

  const getDescription = () => {
    switch (authMode) {
      case "login":
        return "Sign in to your Novagates account"
      case "forgot":
        return "Enter your email to receive a reset link"
      default:
        return ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm dark:bg-slate-900/80">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white">{getTitle()}</CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400">{getDescription()}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Back button for non-login modes */}
            {authMode !== "login" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAuthMode("login")}
                className="mb-4 p-0 h-auto font-normal text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to login
              </Button>
            )}

            {errorMsg && (
              <div className="text-red-500 text-sm text-center mb-2">{errorMsg}</div>
            )}
            {successMsg && (
              <div className="text-green-600 text-sm text-center mb-2">{successMsg}</div>
            )}

            {/* Login Form */}
            {authMode === "login" && (
              <form onSubmit={handleAuth} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="login-email" className="text-slate-700 dark:text-slate-300">
                    Email address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-password" className="text-slate-700 dark:text-slate-300">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="login-password"
                      type={showLoginPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-12 h-12 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            onClick={() => setShowLoginPassword(!showLoginPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:text-slate-600 focus:outline-none rounded p-1"
                          >
                            {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{showLoginPassword ? "Hide password" : "Show password"}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign in"}
                </Button>

                <div className="flex justify-center">
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setAuthMode("forgot")}
                    className="text-blue-600 hover:text-blue-700 p-0 h-auto font-normal"
                  >
                    Forgot your password?
                  </Button>
                </div>
              </form>
            )}

            {/* Forgot Password Form */}
            {authMode === "forgot" && (
              <form onSubmit={handleAuth} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="forgot-email" className="text-slate-700 dark:text-slate-300">
                    Email address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      id="forgot-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-lg"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send reset link"}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
