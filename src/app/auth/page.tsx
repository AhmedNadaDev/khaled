"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building, Check, Eye, EyeOff, Globe, Lock, Mail, Phone, User, X } from "lucide-react";
import { getProviders, getSession, signIn } from "next-auth/react";
import type React from "react";
import { useEffect, useState, useTransition } from "react";
// import { useRouter } from "next/navigation"
import NovaGatesNavbar from "@/components/nav/navbar";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/trpc/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { defaultTechLaunchDict } from "@/utils/default-dict";

export default function AuthPage() {
  // const router = useRouter()
  const [providers, setProviders] = useState<Awaited<
    ReturnType<typeof getProviders>
  > | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register" | "forgot">("login")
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
  const createBrand = api.brand.createBrand.useMutation();

  // API untuk validasi real-time
  const validateRegistrationMutation = api.auth.validateRegistration.useMutation();

  // Tambahan state untuk form baru
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState("");
  const [country, setCountry] = useState("");
  const [consultation, setConsultation] = useState(false);

  // State untuk validasi real-time
  const [emailValidation, setEmailValidation] = useState({ isAvailable: true, message: "" });
  const [companyNameValidation, setCompanyNameValidation] = useState({ isAvailable: true, message: "" });
  const [isValidatingEmail, setIsValidatingEmail] = useState(false);
  const [isValidatingCompany, setIsValidatingCompany] = useState(false);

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

  // Fungsi untuk validasi email
  const validateEmail = async (email: string) => {
    if (!email) {
      setEmailValidation({ isAvailable: true, message: "" });
      return;
    }

    setIsValidatingEmail(true);
    try {
      const result = await validateRegistrationMutation.mutateAsync({
        email: email,
        companyName: undefined
      });
      setEmailValidation(result.email);
    } catch (error: any) {
      // Handle validation errors - show clean message to user
      setEmailValidation({ 
        isAvailable: false, 
        message: "Invalid email format" 
      });
    } finally {
      setIsValidatingEmail(false);
    }
  };

  // Fungsi untuk validasi company name
  const validateCompanyName = async (name: string) => {
    if (!name) {
      setCompanyNameValidation({ isAvailable: true, message: "" });
      return;
    }

    setIsValidatingCompany(true);
    try {
      const result = await validateRegistrationMutation.mutateAsync({
        email: undefined,
        companyName: name
      });
      setCompanyNameValidation(result.companyName);
    } catch (error) {
      console.error("Company name validation error:", error);
      // Reset to available if validation fails
      setCompanyNameValidation({ isAvailable: true, message: "" });
    } finally {
      setIsValidatingCompany(false);
    }
  };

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

    if (authMode === "login") {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });


      if (!res?.error && res?.ok) {
        const session = await getSession();

        // Cek role-nya ADMIN
        // if (session?.user?.role === "ADMIN") {
        //   // Optional: logout jika diperlukan
        //   await signOut({ redirect: false });

        //   setErrorMsg("Invalid email or password please check again.");
        //   setLoading(false);
        //   return;
        // }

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
      // Validasi form
      if (!isFormValid()) {
        setErrorMsg("Please fill all required fields and ensure email and company name are available.");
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
            const session = await getSession();
            if (!res?.error && res?.ok) {
              if (typeof window !== "undefined") {
                localStorage.setItem("lastLoginProvider", "credentials");
              }
              createBrand.mutate(
                {
                  name: companyName,
                  userId: session?.user?.id || "",
                },
                {
                  onSuccess: () => {
                    // Langsung redirect tanpa delay dengan parameter untuk success message
                    // Loading state akan di-reset otomatis saat redirect
                    router.push("/payment?fromRegister=true");
                  },
                  onError: (err) => {
                    setLoading(false);
                    // Don't clear form data on error, just show the error message
                    const errorMessage = err.message || "Failed to create brand. Please try again.";
                    setErrorMsg(errorMessage);
                    toast.error("Brand Creation Failed", {
                      description: errorMessage,
                    });
                  },
                }
              );
            } else {
              setLoading(false);
              setErrorMsg("Auto login failed after registration. Please login manually.");
            }
          },
          onError: (err) => {
            setLoading(false);
            const errorMessage = err.message || "Registration failed. Please try again.";
            setErrorMsg(errorMessage);
            toast.error("Registration Failed", {
              description: errorMessage,
            });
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

  // Reset loading state when component unmounts or user navigates away
  useEffect(() => {
    return () => {
      setLoading(false);
    };
  }, []);

  // Auto-validate email and company name when they change
  useEffect(() => {
    if (businessEmail && businessEmail.trim() !== "") {
      validateEmail(businessEmail);
    }
  }, [businessEmail]);

  useEffect(() => {
    if (companyName && companyName.trim() !== "") {
      validateCompanyName(companyName);
    }
  }, [companyName]);

  // const handleExampleLogin = (exampleEmail: string) => {
  //   setEmail(exampleEmail)
  //   setPassword("password123")
  // }


  const getTitle = () => {
    switch (authMode) {
      case "login":
        return "Welcome back"
      case "register":
        return "Create your account"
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
      case "register":
        return "Join Novagates AI Beauty Technology"
      case "forgot":
        return "Enter your email to receive a reset link"
      default:
        return ""
    }
  }

  // Fungsi untuk mengecek apakah form register valid
  const isFormValid = () => {
    const isValid = (
      companyName.trim() !== "" &&
      contactName.trim() !== "" &&
      businessEmail.trim() !== "" &&
      phone.trim() !== "" &&
      industry.trim() !== "" &&
      country.trim() !== "" &&
      password.trim() !== "" &&
      emailValidation.isAvailable &&
      companyNameValidation.isAvailable
    );
    
    // Debug logging
    console.log("Form Validation Debug:", {
      companyName: companyName.trim() !== "",
      contactName: contactName.trim() !== "",
      businessEmail: businessEmail.trim() !== "",
      phone: phone.trim() !== "",
      industry: industry.trim() !== "",
      country: country.trim() !== "",
      password: password.trim() !== "",
      emailValidation: emailValidation.isAvailable,
      companyNameValidation: companyNameValidation.isAvailable,
      isValid
    });
    
    return isValid;
  };

  return (
    <div className="min-h-screen bg-nova-dark relative overflow-hidden">
      {/* Background gradient blur effect */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1064px] h-[405px] blur-3xl">
        <svg width="1264" height="505" viewBox="0 0 1264 505" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-10">
          <g filter="url(#filter0_f_bg)">
            <path d="M366.125 0L918.385 0L1164 405H100L366.125 0Z" fill="#0074FF" fillOpacity="0.1" />
          </g>
          <defs>
            <filter id="filter0_f_bg" x="0" y="-100" width="1264" height="605" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur" />
            </filter>
          </defs>
        </svg>
      </div>

      <NovaGatesNavbar dict={defaultTechLaunchDict} locale="en" />

      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-120px)] p-6">
        {/* Background "Login" text */}
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <h1 className="font-oxanium text-[220px] font-bold bg-gradient-to-r from-gray-800/40 via-blue-900/40 to-gray-800/40 bg-clip-text text-transparent leading-none -z-10">
            {authMode === "login" ? "Login" : authMode === "register" ? "Sign Up" : "Forgot"}
          </h1>
        </div>
        
        {/* Main Login Container */}
        <div className={`w-full transition-all duration-500 ease-in-out ${authMode === "register" ? "max-w-2xl" : "max-w-md"}`}>
          {/* Transparent Form Container */}
          <div className="border border-white/20 rounded-2xl p-8 relative overflow-hidden">
            {/* Logo */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                {/* TechnoGate Logo */}
                <img
                  src="/images/icon-logo-novagates.webp"
                  alt="TechnoGate Logo"
                  className="w-20 h-20 object-contain"
                />
              </div>
            </div>
            
            <div className="relative z-10">
              {errorMsg && (
                <div className="text-red-400 text-sm text-center mb-4 bg-red-500/10 border border-red-500/20 rounded-lg p-3 animate-fade-in">{errorMsg}</div>
              )}
              {successMsg && (
                <div className="text-green-400 text-sm text-center mb-4 bg-green-500/10 border border-green-500/20 rounded-lg p-3 animate-fade-in">{successMsg}</div>
              )}

              {/* Login Form */}
              {authMode === "login" && (
                <div className="animate-fade-in-up">
                <form onSubmit={handleAuth} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-white text-sm font-medium">
                      Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="example@novagates.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-white text-sm font-medium">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                      <Input
                        id="login-password"
                        type={showLoginPassword ? "text" : "password"}
                        placeholder="********"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 pr-12 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white/80"
                      >
                        {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="remember"
                        className="w-4 h-4 bg-white/10 border-white/20 rounded"
                      />
                      <Label htmlFor="remember" className="text-white/80 text-sm">
                        Remember me
                      </Label>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAuthMode("forgot")}
                      className="bg-gradient-to-r from-orange-600 to-teal-400 bg-clip-text text-transparent hover:from-orange-500 hover:to-teal-300 text-sm font-medium transition-all duration-300"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative overflow-hidden inline-flex rounded-full bg-gradient-to-r from-orange-600 to-teal-400 cursor-pointer w-full">
                    <div className="relative overflow-hidden inline-flex p-[2px] rounded-full bg-gradient-to-b from-nova-dark from-55% to-transparent cursor-pointer w-full">
                      <button
                        type="submit"
                        className="bg-black/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-montserrat font-bold text-base relative overflow-hidden hover:bg-black/30 transition-colors cursor-pointer w-full h-12"
                        disabled={loading}
                      >
                        {loading ? "Signing in..." : "Send"}
                        <div className="absolute bottom-0 left-4 right-4 h-3 bg-nova-gradient nova-glow"></div>
                      </button>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-white/20" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-black/20 px-3 text-white/60">OR</span>
                    </div>
                  </div>

                  {/* Google Login Only */}
                  {googleSsoEnabled && providers?.google && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        if (typeof window !== "undefined") {
                          localStorage.setItem("lastLoginProvider", "google")
                        }
                        signIn("google")
                      }}
                      className="w-full h-12 bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl"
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
                      Login with Google
                    </Button>
                  )}

                  {/* Sign Up Link */}
                  <div className="text-center">
                    <span className="text-white/60 text-sm">Don't have an account? </span>
                    <button
                      type="button"
                      onClick={() => setAuthMode("register")}
                      className="bg-gradient-to-r from-orange-600 to-teal-400 bg-clip-text text-transparent hover:from-orange-500 hover:to-teal-300 font-medium transition-all duration-300"
                    >
                      Sign up
                    </button>
                  </div>
                </form>
                </div>
              )}

              {/* Registration Form */}
              {authMode === "register" && (
                <div className="animate-fade-in-up">
                <form onSubmit={handleAuth} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Left Column - Personal Information */}
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="register-contact" className="text-white text-sm font-medium">
                          Contact Person Name
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                          <Input
                            id="register-contact"
                            type="text"
                            placeholder="Enter contact person name"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-phone" className="text-white text-sm font-medium">
                          Phone Number
                        </Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                          <Input
                            id="register-phone"
                            type="tel"
                            placeholder="Enter phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-business-email" className="text-white text-sm font-medium">
                          Business Email
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                          <Input
                            id="register-business-email"
                            type="email"
                            placeholder="Enter business email"
                            value={businessEmail}
                            onChange={(e) => {
                              setBusinessEmail(e.target.value);
                              validateEmail(e.target.value);
                            }}
                            className={`pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20 ${businessEmail && !emailValidation.isAvailable
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                              : businessEmail && emailValidation.isAvailable
                                ? 'border-green-500 focus:border-green-500 focus:ring-green-500'
                                : ''
                              }`}
                            required
                          />
                          {isValidatingEmail && businessEmail && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                            </div>
                          )}
                          {!isValidatingEmail && businessEmail && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              {emailValidation.isAvailable ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <X className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                          )}
                        </div>
                        {businessEmail && !emailValidation.isAvailable && (
                          <p className="text-red-400 text-xs mt-1 hidden">{emailValidation.message}</p>
                        )}
                        {businessEmail && emailValidation.isAvailable && !isValidatingEmail && (
                          <p className="text-green-400 text-xs mt-1 hidden">✓ Email is available</p>
                        )}
                      </div>
                    </div>

                    {/* Right Column - Company Information */}
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="register-company" className="text-white text-sm font-medium">
                          Company Name
                        </Label>
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                          <Input
                            id="register-company"
                            type="text"
                            placeholder="Enter your company name"
                            value={companyName}
                            onChange={(e) => {
                              setCompanyName(e.target.value);
                              validateCompanyName(e.target.value);
                            }}
                            className={`pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20 ${companyName && !companyNameValidation.isAvailable
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                              : companyName && companyNameValidation.isAvailable
                                ? 'border-green-500 focus:border-green-500 focus:ring-green-500'
                                : ''
                              }`}
                            required
                          />
                          {isValidatingCompany && companyName && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                            </div>
                          )}
                          {!isValidatingCompany && companyName && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              {companyNameValidation.isAvailable ? (
                                <Check className="h-4 w-4 text-green-500" />
                              ) : (
                                <X className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                          )}
                        </div>
                        {companyName && !companyNameValidation.isAvailable && (
                          <p className="text-red-400 text-xs mt-1 hidden">{companyNameValidation.message}</p>
                        )}
                        {companyName && companyNameValidation.isAvailable && !isValidatingCompany && (
                          <p className="text-green-400 text-xs mt-1 hidden">✓ Company name is available</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-industry" className="text-white text-sm font-medium">
                          Industry Type
                        </Label>
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                          <Input
                            id="register-industry"
                            type="text"
                            placeholder="Enter industry type"
                            value={industry}
                            onChange={(e) => setIndustry(e.target.value)}
                            className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="register-country" className="text-white text-sm font-medium">
                          Country/Region
                        </Label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                          <Select value={country} onValueChange={setCountry} required>
                            <SelectTrigger className="pl-10 h-12 bg-white/10 border-white/20 text-white focus:border-white/40 focus:ring-white/20">
                              <SelectValue placeholder="Select your country" />
                            </SelectTrigger>
                            <SelectContent className="max-h-60 bg-nova-dark border-white/20">
                                <SelectItem value="Afghanistan">Afghanistan</SelectItem>
                                <SelectItem value="Albania">Albania</SelectItem>
                          <SelectItem value="Algeria">Algeria</SelectItem>
                          <SelectItem value="Andorra">Andorra</SelectItem>
                          <SelectItem value="Angola">Angola</SelectItem>
                          <SelectItem value="Antigua and Barbuda">Antigua and Barbuda</SelectItem>
                          <SelectItem value="Argentina">Argentina</SelectItem>
                          <SelectItem value="Armenia">Armenia</SelectItem>
                          <SelectItem value="Australia">Australia</SelectItem>
                          <SelectItem value="Austria">Austria</SelectItem>
                          <SelectItem value="Azerbaijan">Azerbaijan</SelectItem>
                          <SelectItem value="Bahamas">Bahamas</SelectItem>
                          <SelectItem value="Bahrain">Bahrain</SelectItem>
                          <SelectItem value="Bangladesh">Bangladesh</SelectItem>
                          <SelectItem value="Barbados">Barbados</SelectItem>
                          <SelectItem value="Belarus">Belarus</SelectItem>
                          <SelectItem value="Belgium">Belgium</SelectItem>
                          <SelectItem value="Belize">Belize</SelectItem>
                          <SelectItem value="Benin">Benin</SelectItem>
                          <SelectItem value="Bhutan">Bhutan</SelectItem>
                          <SelectItem value="Bolivia">Bolivia</SelectItem>
                          <SelectItem value="Bosnia and Herzegovina">Bosnia and Herzegovina</SelectItem>
                          <SelectItem value="Botswana">Botswana</SelectItem>
                          <SelectItem value="Brazil">Brazil</SelectItem>
                          <SelectItem value="Brunei">Brunei</SelectItem>
                          <SelectItem value="Bulgaria">Bulgaria</SelectItem>
                          <SelectItem value="Burkina Faso">Burkina Faso</SelectItem>
                          <SelectItem value="Burundi">Burundi</SelectItem>
                          <SelectItem value="Cambodia">Cambodia</SelectItem>
                          <SelectItem value="Cameroon">Cameroon</SelectItem>
                          <SelectItem value="Canada">Canada</SelectItem>
                          <SelectItem value="Cape Verde">Cape Verde</SelectItem>
                          <SelectItem value="Central African Republic">Central African Republic</SelectItem>
                          <SelectItem value="Chad">Chad</SelectItem>
                          <SelectItem value="Chile">Chile</SelectItem>
                          <SelectItem value="China">China</SelectItem>
                          <SelectItem value="Colombia">Colombia</SelectItem>
                          <SelectItem value="Comoros">Comoros</SelectItem>
                          <SelectItem value="Congo">Congo</SelectItem>
                          <SelectItem value="Costa Rica">Costa Rica</SelectItem>
                          <SelectItem value="Croatia">Croatia</SelectItem>
                          <SelectItem value="Cuba">Cuba</SelectItem>
                          <SelectItem value="Cyprus">Cyprus</SelectItem>
                          <SelectItem value="Czech Republic">Czech Republic</SelectItem>
                          <SelectItem value="Democratic Republic of the Congo">Democratic Republic of the Congo</SelectItem>
                          <SelectItem value="Denmark">Denmark</SelectItem>
                          <SelectItem value="Djibouti">Djibouti</SelectItem>
                          <SelectItem value="Dominica">Dominica</SelectItem>
                          <SelectItem value="Dominican Republic">Dominican Republic</SelectItem>
                          <SelectItem value="East Timor">East Timor</SelectItem>
                          <SelectItem value="Ecuador">Ecuador</SelectItem>
                          <SelectItem value="Egypt">Egypt</SelectItem>
                          <SelectItem value="El Salvador">El Salvador</SelectItem>
                          <SelectItem value="Equatorial Guinea">Equatorial Guinea</SelectItem>
                          <SelectItem value="Eritrea">Eritrea</SelectItem>
                          <SelectItem value="Estonia">Estonia</SelectItem>
                          <SelectItem value="Eswatini">Eswatini</SelectItem>
                          <SelectItem value="Ethiopia">Ethiopia</SelectItem>
                          <SelectItem value="Fiji">Fiji</SelectItem>
                          <SelectItem value="Finland">Finland</SelectItem>
                          <SelectItem value="France">France</SelectItem>
                          <SelectItem value="Gabon">Gabon</SelectItem>
                          <SelectItem value="Gambia">Gambia</SelectItem>
                          <SelectItem value="Georgia">Georgia</SelectItem>
                          <SelectItem value="Germany">Germany</SelectItem>
                          <SelectItem value="Ghana">Ghana</SelectItem>
                          <SelectItem value="Greece">Greece</SelectItem>
                          <SelectItem value="Grenada">Grenada</SelectItem>
                          <SelectItem value="Guatemala">Guatemala</SelectItem>
                          <SelectItem value="Guinea">Guinea</SelectItem>
                          <SelectItem value="Guinea-Bissau">Guinea-Bissau</SelectItem>
                          <SelectItem value="Guyana">Guyana</SelectItem>
                          <SelectItem value="Haiti">Haiti</SelectItem>
                          <SelectItem value="Honduras">Honduras</SelectItem>
                          <SelectItem value="Hungary">Hungary</SelectItem>
                          <SelectItem value="Iceland">Iceland</SelectItem>
                          <SelectItem value="India">India</SelectItem>
                          <SelectItem value="Indonesia">Indonesia</SelectItem>
                          <SelectItem value="Iran">Iran</SelectItem>
                          <SelectItem value="Iraq">Iraq</SelectItem>
                          <SelectItem value="Ireland">Ireland</SelectItem>
                          <SelectItem value="Israel">Israel</SelectItem>
                          <SelectItem value="Italy">Italy</SelectItem>
                          <SelectItem value="Ivory Coast">Ivory Coast</SelectItem>
                          <SelectItem value="Jamaica">Jamaica</SelectItem>
                          <SelectItem value="Japan">Japan</SelectItem>
                          <SelectItem value="Jordan">Jordan</SelectItem>
                          <SelectItem value="Kazakhstan">Kazakhstan</SelectItem>
                          <SelectItem value="Kenya">Kenya</SelectItem>
                          <SelectItem value="Kiribati">Kiribati</SelectItem>
                          <SelectItem value="Kuwait">Kuwait</SelectItem>
                          <SelectItem value="Kyrgyzstan">Kyrgyzstan</SelectItem>
                          <SelectItem value="Laos">Laos</SelectItem>
                          <SelectItem value="Latvia">Latvia</SelectItem>
                          <SelectItem value="Lebanon">Lebanon</SelectItem>
                          <SelectItem value="Lesotho">Lesotho</SelectItem>
                          <SelectItem value="Liberia">Liberia</SelectItem>
                          <SelectItem value="Libya">Libya</SelectItem>
                          <SelectItem value="Liechtenstein">Liechtenstein</SelectItem>
                          <SelectItem value="Lithuania">Lithuania</SelectItem>
                          <SelectItem value="Luxembourg">Luxembourg</SelectItem>
                          <SelectItem value="Madagascar">Madagascar</SelectItem>
                          <SelectItem value="Malawi">Malawi</SelectItem>
                          <SelectItem value="Malaysia">Malaysia</SelectItem>
                          <SelectItem value="Maldives">Maldives</SelectItem>
                          <SelectItem value="Mali">Mali</SelectItem>
                          <SelectItem value="Malta">Malta</SelectItem>
                          <SelectItem value="Marshall Islands">Marshall Islands</SelectItem>
                          <SelectItem value="Mauritania">Mauritania</SelectItem>
                          <SelectItem value="Mauritius">Mauritius</SelectItem>
                          <SelectItem value="Mexico">Mexico</SelectItem>
                          <SelectItem value="Micronesia">Micronesia</SelectItem>
                          <SelectItem value="Moldova">Moldova</SelectItem>
                          <SelectItem value="Monaco">Monaco</SelectItem>
                          <SelectItem value="Mongolia">Mongolia</SelectItem>
                          <SelectItem value="Montenegro">Montenegro</SelectItem>
                          <SelectItem value="Morocco">Morocco</SelectItem>
                          <SelectItem value="Mozambique">Mozambique</SelectItem>
                          <SelectItem value="Myanmar">Myanmar</SelectItem>
                          <SelectItem value="Namibia">Namibia</SelectItem>
                          <SelectItem value="Nauru">Nauru</SelectItem>
                          <SelectItem value="Nepal">Nepal</SelectItem>
                          <SelectItem value="Netherlands">Netherlands</SelectItem>
                          <SelectItem value="New Zealand">New Zealand</SelectItem>
                          <SelectItem value="Nicaragua">Nicaragua</SelectItem>
                          <SelectItem value="Niger">Niger</SelectItem>
                          <SelectItem value="Nigeria">Nigeria</SelectItem>
                          <SelectItem value="North Korea">North Korea</SelectItem>
                          <SelectItem value="North Macedonia">North Macedonia</SelectItem>
                          <SelectItem value="Norway">Norway</SelectItem>
                          <SelectItem value="Oman">Oman</SelectItem>
                          <SelectItem value="Pakistan">Pakistan</SelectItem>
                          <SelectItem value="Palau">Palau</SelectItem>
                          <SelectItem value="Palestine">Palestine</SelectItem>
                          <SelectItem value="Panama">Panama</SelectItem>
                          <SelectItem value="Papua New Guinea">Papua New Guinea</SelectItem>
                          <SelectItem value="Paraguay">Paraguay</SelectItem>
                          <SelectItem value="Peru">Peru</SelectItem>
                          <SelectItem value="Philippines">Philippines</SelectItem>
                          <SelectItem value="Poland">Poland</SelectItem>
                          <SelectItem value="Portugal">Portugal</SelectItem>
                          <SelectItem value="Qatar">Qatar</SelectItem>
                          <SelectItem value="Romania">Romania</SelectItem>
                          <SelectItem value="Russia">Russia</SelectItem>
                          <SelectItem value="Rwanda">Rwanda</SelectItem>
                          <SelectItem value="Saint Kitts and Nevis">Saint Kitts and Nevis</SelectItem>
                          <SelectItem value="Saint Lucia">Saint Lucia</SelectItem>
                          <SelectItem value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</SelectItem>
                          <SelectItem value="Samoa">Samoa</SelectItem>
                          <SelectItem value="San Marino">San Marino</SelectItem>
                          <SelectItem value="Sao Tome and Principe">Sao Tome and Principe</SelectItem>
                          <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
                          <SelectItem value="Senegal">Senegal</SelectItem>
                          <SelectItem value="Serbia">Serbia</SelectItem>
                          <SelectItem value="Seychelles">Seychelles</SelectItem>
                          <SelectItem value="Sierra Leone">Sierra Leone</SelectItem>
                          <SelectItem value="Singapore">Singapore</SelectItem>
                          <SelectItem value="Slovakia">Slovakia</SelectItem>
                          <SelectItem value="Slovenia">Slovenia</SelectItem>
                          <SelectItem value="Solomon Islands">Solomon Islands</SelectItem>
                          <SelectItem value="Somalia">Somalia</SelectItem>
                          <SelectItem value="South Africa">South Africa</SelectItem>
                          <SelectItem value="South Korea">South Korea</SelectItem>
                          <SelectItem value="South Sudan">South Sudan</SelectItem>
                          <SelectItem value="Spain">Spain</SelectItem>
                          <SelectItem value="Sri Lanka">Sri Lanka</SelectItem>
                          <SelectItem value="Sudan">Sudan</SelectItem>
                          <SelectItem value="Suriname">Suriname</SelectItem>
                          <SelectItem value="Sweden">Sweden</SelectItem>
                          <SelectItem value="Switzerland">Switzerland</SelectItem>
                          <SelectItem value="Syria">Syria</SelectItem>
                          <SelectItem value="Taiwan">Taiwan</SelectItem>
                          <SelectItem value="Tajikistan">Tajikistan</SelectItem>
                          <SelectItem value="Tanzania">Tanzania</SelectItem>
                          <SelectItem value="Thailand">Thailand</SelectItem>
                          <SelectItem value="Togo">Togo</SelectItem>
                          <SelectItem value="Tonga">Tonga</SelectItem>
                          <SelectItem value="Trinidad and Tobago">Trinidad and Tobago</SelectItem>
                          <SelectItem value="Tunisia">Tunisia</SelectItem>
                          <SelectItem value="Turkey">Turkey</SelectItem>
                          <SelectItem value="Turkmenistan">Turkmenistan</SelectItem>
                          <SelectItem value="Tuvalu">Tuvalu</SelectItem>
                          <SelectItem value="Uganda">Uganda</SelectItem>
                          <SelectItem value="Ukraine">Ukraine</SelectItem>
                          <SelectItem value="United Arab Emirates">United Arab Emirates</SelectItem>
                          <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                          <SelectItem value="United States">United States</SelectItem>
                          <SelectItem value="Uruguay">Uruguay</SelectItem>
                          <SelectItem value="Uzbekistan">Uzbekistan</SelectItem>
                          <SelectItem value="Vanuatu">Vanuatu</SelectItem>
                          <SelectItem value="Vatican City">Vatican City</SelectItem>
                          <SelectItem value="Venezuela">Venezuela</SelectItem>
                          <SelectItem value="Vietnam">Vietnam</SelectItem>
                          <SelectItem value="Yemen">Yemen</SelectItem>
                          <SelectItem value="Zambia">Zambia</SelectItem>
                          <SelectItem value="Zimbabwe">Zimbabwe</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Password Field - Full Width */}
                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="text-white text-sm font-medium">
                      Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                      <Input
                        id="register-password"
                        type={showRegisterPassword ? "text" : "password"}
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 pr-12 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white/80"
                      >
                        {showRegisterPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="register-consultation"
                      checked={consultation}
                      onCheckedChange={(checked) => setConsultation(checked as boolean)}
                      className="bg-white/10 border-white/20"
                    />
                    <Label htmlFor="register-consultation" className="text-sm text-white/80">
                      I'm interested in receiving a consultation/demo
                    </Label>
                  </div>

                  <div className="relative overflow-hidden inline-flex rounded-full bg-gradient-to-r from-orange-600 to-teal-400 cursor-pointer w-full">
                    <div className="relative overflow-hidden inline-flex p-[2px] rounded-full bg-gradient-to-b from-nova-dark from-55% to-transparent cursor-pointer w-full">
                      <button
                        type="submit"
                        className="bg-black/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-montserrat font-bold text-base relative overflow-hidden hover:bg-black/30 transition-colors cursor-pointer w-full h-12 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={loading || !isFormValid() || isValidatingEmail || isValidatingCompany}
                        onClick={() => {
                          console.log("Button Click Debug:", {
                            loading,
                            isFormValid: isFormValid(),
                            isValidatingEmail,
                            isValidatingCompany,
                            emailValidation,
                            companyNameValidation
                          });
                        }}
                      >
                        {loading ? "Creating account..." : "Create account"}
                        <div className="absolute bottom-0 left-4 right-4 h-3 bg-nova-gradient nova-glow"></div>
                      </button>
                    </div>
                  </div>

                  {/* Back to Login */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setAuthMode("login")}
                      className="bg-gradient-to-r from-orange-600 to-teal-400 bg-clip-text text-transparent hover:from-orange-500 hover:to-teal-300 text-sm transition-all duration-300"
                    >
                      ← Back to login
                    </button>
                  </div>
                </form>
                </div>
              )}

                            {/* Forgot Password Form */}
              {authMode === "forgot" && (
                <div className="animate-fade-in-up">
                <form onSubmit={handleAuth} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="forgot-email" className="text-white text-sm font-medium">
                      Email address
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60" />
                      <Input
                        id="forgot-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:ring-white/20"
                        required
                      />
                    </div>
                  </div>

                  <div className="relative overflow-hidden inline-flex rounded-full bg-gradient-to-r from-orange-600 to-teal-400 cursor-pointer w-full">
                    <div className="relative overflow-hidden inline-flex p-[2px] rounded-full bg-gradient-to-b from-nova-dark from-55% to-transparent cursor-pointer w-full">
                      <button
                        type="submit"
                        className="bg-black/20 backdrop-blur-sm text-white px-8 py-3 rounded-full font-montserrat font-bold text-base relative overflow-hidden hover:bg-black/30 transition-colors cursor-pointer w-full h-12"
                        disabled={loading}
                      >
                        {loading ? "Sending..." : "Send reset link"}
                        <div className="absolute bottom-0 left-4 right-4 h-3 bg-nova-gradient nova-glow"></div>
                      </button>
                    </div>
                  </div>

                  {/* Back to Login */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setAuthMode("login")}
                      className="bg-gradient-to-r from-orange-600 to-teal-400 bg-clip-text text-transparent hover:from-orange-500 hover:to-teal-300 text-sm transition-all duration-300"
                    >
                      ← Back to login
                    </button>
                  </div>
                </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
