"use client";

import { useEffect, useState } from "react";

import AnimatedLogo from "@/components/AnimatedLogo";
import ForgotPasswordForm from "./forgot-password-form";
import LoginForm from "./login-form";
import NovaGatesNavbar from "@/components/nav/navbar";
import SignUpForm from "./sign-up-form/sign-up-form";
import { useSearchParams } from "next/navigation";

type AuthMode = "login" | "register" | "forgot" | "otp" | "password";

export default function AuthPageClient({
  dict,
  locale,
}: {
  dict: any;
  locale: string;
}) {
  const t: any = dict?.auth ?? {};
  const tt = (path: any, fallback: string) => path ?? fallback;

  const searchParams = useSearchParams();
  const initialMode = (searchParams?.get("mode") as AuthMode) || "login";

  const [registerBgMode, setRegisterBgMode] = useState<
    "signup" | "verify" | "otp" | "payment"
  >("signup");

  const [authMode, setAuthMode] = useState<AuthMode>(initialMode);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const mode = searchParams?.get("mode") as AuthMode;
    if (mode && (mode === "login" || mode === "register")) {
      setAuthMode(mode);
    }
  }, [searchParams]);

  const backgroundWord = () => {
    if (authMode === "register") {
      switch (registerBgMode) {
        case "verify":
          return "Verify";
        case "otp":
          return "OTP";
        case "payment":
          return "Payment";
        default:
          return tt(t.backgroundWord?.register, "Sign Up");
      }
    }

    switch (authMode) {
      case "login":
        return tt(t.backgroundWord?.login, "Login");
      case "forgot":
        return tt(t.backgroundWord?.forgot, "Forgot");
      case "otp":
        return "OTP";
      case "password":
        return "Password";
      default:
        return "Login";
    }
  };

  return (
    <div className="bg-nova-dark relative min-h-screen overflow-hidden">
      {/* Background SVG - Exact as original */}
      <div className="absolute top-0 left-1/2 h-[405px] w-[1064px] -translate-x-1/2 transform blur-3xl">
        <svg
          width="1264"
          height="505"
          viewBox="0 0 1264 505"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="opacity-10"
        >
          <g filter="url(#filter0_f_bg)">
            <path
              d="M366.125 0L918.385 0L1164 405H100L366.125 0Z"
              fill="#0074FF"
              fillOpacity="0.1"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_bg"
              x="0"
              y="-100"
              width="1264"
              height="605"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="50"
                result="effect1_foregroundBlur"
              />
            </filter>
          </defs>
        </svg>
      </div>

      <NovaGatesNavbar dict={dict} locale={locale} />

      <div className="relative z-10 flex min-h-[calc(100vh-120px)] items-center justify-center p-4 sm:p-6">
        {/* Background Word */}
        <div className="pointer-events-none absolute inset-0 hidden justify-center sm:flex">
          <h1 className="font-oxanium -z-10 bg-gradient-to-r from-gray-800/40 via-blue-900/40 to-gray-800/40 bg-clip-text text-[180px] leading-none font-bold text-transparent lg:text-[220px]">
            {backgroundWord()}
          </h1>
        </div>

        <div
          className={`min-w-full transition-all duration-500 ease-in-out ${authMode === "register" ? "md:min-w-[732px]" : "md:min-w-[551px]"}`}
        >
          <div className="relative overflow-hidden rounded-none border-0 p-4 sm:rounded-2xl sm:border sm:border-white/20 sm:p-8">
            <div className="mb-6 flex justify-center sm:mb-8">
              <AnimatedLogo className="max-h-[87px] max-w-[91px]" />
            </div>

            <div className="relative z-10">
              {errorMsg && (
                <div className="animate-fade-in w-full rounded-xl border border-[#DC0101] bg-[#523535] px-[51px] py-[20px] text-center text-sm text-[#DC0101]">
                  {errorMsg}
                </div>
              )}
              {successMsg && (
                <div className="animate-fade-in w-full rounded-lg border border-[#4AFF35] bg-[#385235] px-[51px] py-[20px] text-center text-sm text-[#4AFF35]">
                  {successMsg}
                </div>
              )}

              {authMode === "login" && (
                <LoginForm
                  t={t}
                  tt={tt}
                  setAuthMode={setAuthMode}
                  setErrorMsg={setErrorMsg}
                />
              )}
              {authMode === "register" && (
                <SignUpForm
                  t={t}
                  tt={tt}
                  setAuthMode={setAuthMode}
                  setErrorMsg={setErrorMsg}
                  locale={locale}
                  setRegisterBgMode={setRegisterBgMode}
                />
              )}

              {(authMode === "forgot" ||
                authMode === "otp" ||
                authMode === "password") && (
                <ForgotPasswordForm
                  t={t}
                  tt={tt}
                  setAuthMode={setAuthMode}
                  setErrorMsg={setErrorMsg}
                  setSuccessMsg={setSuccessMsg}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
